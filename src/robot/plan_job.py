# ruff: noqa: E501
"""計画だけを作るジョブ（``--plan-only``）と、作った計画を手順 24 へ渡す部分（``--plan-in``）。

モード走行の計画（``ModeDriveSetup``: FF モデルの読み込みと開度の列。作成に約 30 秒）は、設定とモードだけで作れて
ハードに触らない。Web の「開始」ポップアップの間にこのジョブで作ってファイルへ置き、走行のランナーは
``--plan-in`` で読むだけにする（読み込みは 0 秒）。core は直さない（手順 24 の ``prepare`` を run.py が差し替える）。

ファイルは pickle の辞書 ``{"version": 1, "vehicle": 車ID, "mode": モード名, "created": ISO 時刻, "setup": ModeDriveSetup}``。
自分のサーバーが作ったファイルだけを読む前提（pickle は信頼できる入力のみ）。
"""

from __future__ import annotations

import asyncio
import hashlib
import json
import os
import pickle
import shutil
import signal
import sys
import threading
import time
from datetime import datetime
from pathlib import Path
from typing import Any

from src.robot import config_store, events
from src.robot.core import fwd_plan
from src.robot.core import main as core_main
from src.robot.core.config import ConfigError
from src.robot.core.mode_drive import load_mode, prepare_mode_drive_from
from src.robot.core.term import banner, say

PLAN_VERSION = 1

REPO_ROOT = Path(__file__).resolve().parents[2]
ROBOT_SRC_DIR = Path(__file__).resolve().parent
PLAN_CACHE_KEEP = 20

# ---- 計画キャッシュ（同じ入力の計画を作り直さない） ----
# key = sha256(PLAN_VERSION・車ID・モード名・モードの中身・合成した設定・src/robot の .py の中身)。
# 設定が読むファイル（学習済みモデルなど）は key に入らないので、作成中に開いたファイルを audit hook で拾い、
# manifest（path・size・mtime_ns）に残す。使う時は全部が今と同じなら再利用する。

_audit_lock = threading.Lock()
_audit_recording = False
_audit_opened: set[str] = set()
_audit_installed = False


def _audit_hook(event: str, args: tuple) -> None:
    if event != "open" or not _audit_recording:
        return
    try:
        target = args[0]
        if isinstance(target, int):
            return
        _audit_opened.add(os.fsdecode(target))
    except Exception:  # noqa: BLE001, S110 - フックの中では例外を出さない
        pass


def _start_recording() -> None:
    global _audit_recording, _audit_installed  # noqa: PLW0603
    with _audit_lock:
        if not _audit_installed:
            sys.addaudithook(_audit_hook)  # 外せないので入れっぱなしにし、フラグで on/off
            _audit_installed = True
        _audit_opened.clear()
        _audit_recording = True


def _stop_recording() -> set[str]:
    global _audit_recording  # noqa: PLW0603
    with _audit_lock:
        _audit_recording = False
        got = set(_audit_opened)
        _audit_opened.clear()
    return got


def plan_cache_enabled() -> bool:
    return os.environ.get("DRIVING_ROBOT_PLAN_CACHE", "1").strip() != "0"


def plan_cache_dir(vehicles_dir: Path, vehicle: str) -> Path:
    return Path(vehicles_dir) / vehicle / ".work" / "plan_cache"


def _src_hash() -> str:
    h = hashlib.sha256()
    for p in sorted(ROBOT_SRC_DIR.rglob("*.py")):
        if "__pycache__" in p.parts:
            continue
        h.update(str(p.relative_to(ROBOT_SRC_DIR)).encode())
        h.update(b"\0")
        h.update(p.read_bytes())
        h.update(b"\0")
    return h.hexdigest()


def compute_plan_key(*, vehicle: str, mode_name: str, mode: Any, merged: Any) -> str:
    if isinstance(merged, str):
        merged_text = merged
    else:
        merged_text = json.dumps(merged, sort_keys=True, ensure_ascii=False, default=repr)
    h = hashlib.sha256()
    for part in (str(PLAN_VERSION), vehicle, mode_name, repr(mode), merged_text, _src_hash()):
        h.update(part.encode("utf-8", "surrogatepass"))
        h.update(b"\0")
    return h.hexdigest()


def _manifest_entries(opened: set[str], *, roots: list[Path], excluded: list[Path], cache_dir: Path) -> list[dict]:
    ex = {p.resolve() for p in excluded}
    entries: dict[str, dict] = {}
    for raw in opened:
        try:
            p = Path(raw).resolve()
            if not any(p.is_relative_to(r) for r in roots):
                continue
            if p in ex or p.is_relative_to(cache_dir.resolve()):
                continue
            if ".venv" in p.parts or "__pycache__" in p.parts or p.suffix == ".py":
                continue
            st = p.stat()
            if not p.is_file():
                continue
            entries[str(p)] = {"path": str(p), "size": st.st_size, "mtime_ns": st.st_mtime_ns}
        except OSError:
            continue
    return [entries[k] for k in sorted(entries)]


def _manifest_current(manifest: dict) -> bool:
    for e in manifest.get("files", []):
        try:
            st = os.stat(e["path"])
        except OSError:
            return False
        if st.st_size != e["size"] or st.st_mtime_ns != e["mtime_ns"]:
            return False
    return True


def _try_cache_hit(cache_dir: Path, key: str, out: Path, *, vehicle: str, mode: str) -> str | None:
    """キャッシュが使えれば ``out`` へコピーして作成時刻を返す。使えなければ None。"""
    pkl = cache_dir / f"{key}.pkl"
    js = cache_dir / f"{key}.json"
    try:
        if not (pkl.is_file() and js.is_file()):
            return None
        manifest = json.loads(js.read_text(encoding="utf-8"))
        if manifest.get("key") != key or not _manifest_current(manifest):
            return None
        _setup, created = read_plan_file(pkl, vehicle=vehicle, mode=mode)
        out.parent.mkdir(parents=True, exist_ok=True)
        tmp = out.with_name(out.name + ".tmp")
        shutil.copyfile(pkl, tmp)
        tmp.replace(out)
        return created
    except Exception:  # noqa: BLE001 - 壊れていれば作り直す
        return None


def _prune_cache(cache_dir: Path, keep: int = PLAN_CACHE_KEEP) -> None:
    items = []
    for js in cache_dir.glob("*.json"):
        try:
            items.append((js.stat().st_mtime_ns, js.stem))
        except OSError:
            continue
    items.sort(reverse=True)
    for _mt, stem in items[keep:]:
        (cache_dir / f"{stem}.pkl").unlink(missing_ok=True)
        (cache_dir / f"{stem}.json").unlink(missing_ok=True)


def _store_cache(cache_dir: Path, key: str, out: Path, entries: list[dict], *, vehicle: str, mode: str) -> None:
    cache_dir.mkdir(parents=True, exist_ok=True)
    pkl = cache_dir / f"{key}.pkl"
    tmp = pkl.with_name(pkl.name + ".tmp")
    shutil.copyfile(out, tmp)
    tmp.replace(pkl)
    manifest = {
        "key": key,
        "vehicle": vehicle,
        "mode": mode,
        "created": datetime.now().isoformat(timespec="seconds"),
        "files": entries,
    }
    js = cache_dir / f"{key}.json"
    jtmp = js.with_name(js.name + ".tmp")
    jtmp.write_text(json.dumps(manifest, ensure_ascii=False, indent=1), encoding="utf-8")
    jtmp.replace(js)
    _prune_cache(cache_dir)


def write_plan_file(path: Path, *, vehicle: str, mode: str, setup: Any) -> None:
    """計画を一時ファイルへ書いてから置き換える（読む側が書きかけを見ない）。"""
    payload = {
        "version": PLAN_VERSION,
        "vehicle": vehicle,
        "mode": mode,
        "created": datetime.now().isoformat(timespec="seconds"),
        "setup": setup,
    }
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.name + ".tmp")
    with tmp.open("wb") as f:
        pickle.dump(payload, f, protocol=pickle.HIGHEST_PROTOCOL)
    tmp.replace(path)


def read_plan_file(path: Path, *, vehicle: str, mode: str) -> tuple[Any, str]:
    """計画ファイルを読む。車ID・モード名が違う・読めないなら ConfigError。(setup, 作成時刻) を返す。"""
    try:
        with path.open("rb") as f:
            payload = pickle.load(f)  # noqa: S301 - 自分が作ったファイルだけを読む
    except Exception as exc:  # noqa: BLE001
        raise ConfigError(f"計画ファイルを読めません（{path}、{type(exc).__name__}: {exc}）") from exc
    if not isinstance(payload, dict) or payload.get("version") != PLAN_VERSION:
        raise ConfigError(f"計画ファイルの形式が違います（{path}）")
    if payload.get("vehicle") != vehicle:
        raise ConfigError(f"計画ファイルの車ID {payload.get('vehicle')!r} が走る車 {vehicle!r} と違います")
    if payload.get("mode") != mode:
        raise ConfigError(f"計画ファイルのモード {payload.get('mode')!r} が走るモード {mode!r} と違います")
    return payload["setup"], str(payload.get("created", ""))


def make_plan_in_prepare(path: Path, *, vehicle: str, mode: str):
    """手順 24 の ``prepare`` の代わり: ファイルの計画を ``ctx.mode_setup`` に入れる。"""

    async def prepare(ctx: core_main.RunContext) -> None:
        setup, created = read_plan_file(path, vehicle=vehicle, mode=mode)
        ctx.mode_setup = setup
        say(f"計画をファイルから読み込みました: {mode}（作成 {created}）")

    return prepare


def _finish(code: int, error: str, t0: float) -> int:
    events.emit("state", phase="done", exit_code=code)
    events.emit(
        "result",
        exit_code=code,
        meaning=events.exit_meaning(code),
        error=error or None,
        elapsed_s=round(time.monotonic() - t0, 3),
    )
    return code


async def run_plan_only(args: Any, *, pick_mode_name_fn: Any, fetch_rows_fn: Any) -> int:
    """``--plan-only``: 設定とモードを読み、計画を作って ``--plan-out`` へ書く。ハードには接続しない。"""
    t0 = time.monotonic()
    out: Path = args.plan_out
    tmp = out.with_name(out.name + ".tmp")
    loop = asyncio.get_running_loop()

    def _on_signal(sig_name: str) -> None:
        # 計画は重い計算（スレッド）の途中なので、書きかけを消してすぐ終える
        for p in (tmp, out):
            p.unlink(missing_ok=True)
        say(f"中断しました（{sig_name}）。計画ファイルは消しました")
        code = 130 if sig_name == "SIGINT" else 143
        _finish(code, "", t0)
        sys.stdout.flush()
        os._exit(code)

    for sig in (signal.SIGINT, signal.SIGTERM):
        loop.add_signal_handler(sig, _on_signal, sig.name)

    banner(f"計画の作成（車 {args.vehicle} / モード {args.mode}）")
    events.emit("state", phase="planning", mode=args.mode)
    try:
        cfg, merged = config_store.load_vehicle_config(
            args.vehicle, vehicles_dir=args.vehicles_dir, common_path=args.common
        )
        from src.robot.core.mode_drive import resolve_database_url  # noqa: PLC0415

        composed = [str(c.get("name")) for c in cfg.modes.composed_modes]
        rows = [] if args.mode in composed else await fetch_rows_fn(resolve_database_url(cfg))
        name = pick_mode_name_fn(args.mode, rows, composed)
        say(f"走行モード: {name!r}")
        mode = await load_mode(cfg, name)
        cache_dir = plan_cache_dir(args.vehicles_dir, args.vehicle)
        key: str | None = None
        if plan_cache_enabled():
            try:
                key = compute_plan_key(vehicle=args.vehicle, mode_name=name, mode=mode, merged=merged)
                created = _try_cache_hit(cache_dir, key, out, vehicle=args.vehicle, mode=name)
            except Exception as exc:  # noqa: BLE001
                say(f"計画キャッシュの確認に失敗しました（無視して作ります）: {type(exc).__name__}: {exc}")
                key, created = None, None
            if created is not None:
                say(f"前回と同じ入力の計画を再利用しました（作成 {created}）")
                events.emit("state", phase="planned", mode=name, path=str(out))
                return _finish(0, "", t0)
        if key is not None:
            _start_recording()
        workers = max(int(getattr(args, "plan_workers", 1) or 1), 1)
        # core のモジュール変数へ代入するだけ（core は直さない）。1 ＝ 今までどおり 1 本で作る
        fwd_plan.PLAN_WORKERS = workers
        try:
            setup = await asyncio.to_thread(prepare_mode_drive_from, cfg, mode)
        finally:
            opened = _stop_recording() if key is not None else set()
            fwd_plan.PLAN_WORKERS = 1
        if workers > 1 and fwd_plan.LAST_SPLIT:
            info = fwd_plan.LAST_SPLIT
            say(
                f"計画を {info.get('segments', 1)} 区間に区切って作りました（並列 {workers}）"
                if info.get("segments", 1) > 1
                else f"計画は 1 本で作りました（{info.get('reason', '')}）"
            )
        write_plan_file(out, vehicle=args.vehicle, mode=name, setup=setup)
        if key is not None:
            try:
                roots = [REPO_ROOT.resolve(), Path(args.vehicles_dir).resolve()]
                entries = _manifest_entries(opened, roots=roots, excluded=[out, tmp], cache_dir=cache_dir)
                _store_cache(cache_dir, key, out, entries, vehicle=args.vehicle, mode=name)
            except Exception as exc:  # noqa: BLE001
                say(f"警告: 計画キャッシュを書けませんでした（計画は成功）: {type(exc).__name__}: {exc}")
    except ConfigError as exc:
        tmp.unlink(missing_ok=True)
        say(f"設定エラー: {exc}")
        return _finish(2, str(exc), t0)
    except Exception as exc:  # noqa: BLE001
        tmp.unlink(missing_ok=True)
        err = f"{type(exc).__name__}: {exc}"
        say(f"計画の作成に失敗しました: {err}")
        return _finish(5, err, t0)
    say(f"計画を書きました: {out}（{time.monotonic() - t0:.1f} s）")
    events.emit("state", phase="planned", mode=name, path=str(out))
    return _finish(0, "", t0)
