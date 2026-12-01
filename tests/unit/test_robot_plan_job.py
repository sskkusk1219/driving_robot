# ruff: noqa: E501
"""計画だけを作るジョブ（--plan-only）・計画ファイルの読み込み（--plan-in）・引数の検査（段4）。

計画の作成（約 30 秒）は偽物に差し替えて速くする。ハードは触らない。
"""

from __future__ import annotations

import argparse
import asyncio
from pathlib import Path
from types import SimpleNamespace

import pytest

from src.robot import events, plan_job, run
from src.robot.core.config import ConfigError


def _args(tmp_path: Path, **over) -> argparse.Namespace:
    base = dict(vehicle="car_a", mode="WLTP", plan_out=tmp_path / "p.pkl", vehicles_dir=tmp_path, common=tmp_path / "c.yaml")
    base.update(over)
    return argparse.Namespace(**base)


@pytest.fixture
def fake_planning(monkeypatch: pytest.MonkeyPatch):
    cfg = SimpleNamespace(modes=SimpleNamespace(composed_modes=[]))
    monkeypatch.setattr(plan_job.config_store, "load_vehicle_config", lambda *a, **k: (cfg, "merged"))

    async def load_mode(_cfg, name):
        return SimpleNamespace(name=name)

    monkeypatch.setattr(plan_job, "load_mode", load_mode)
    monkeypatch.setattr(plan_job, "prepare_mode_drive_from", lambda _cfg, mode: {"plan_for": mode.name})
    monkeypatch.setattr("src.robot.core.mode_drive.resolve_database_url", lambda _cfg: "postgresql://x/y")

    async def fetch(_url):
        return [("id-1", "WLTP")]

    return fetch


def _run_plan(args, fetch) -> tuple[int, list[dict]]:
    sink_lines: list[dict] = []

    class Sink(events.EventSink):
        def emit(self, type_, **fields):  # noqa: ANN001, ANN201
            sink_lines.append({"type": type_, **fields})

    events.set_sink(Sink())
    try:
        code = asyncio.run(plan_job.run_plan_only(args, pick_mode_name_fn=run.pick_mode_name, fetch_rows_fn=fetch))
    finally:
        events.set_sink(events.EventSink())
    return code, sink_lines


def test_plan_only_writes_loadable_file_and_events(tmp_path: Path, fake_planning) -> None:
    args = _args(tmp_path, mode="id-1")  # ID でも名前に解決される
    code, evs = _run_plan(args, fake_planning)
    assert code == 0 and args.plan_out.exists() and not args.plan_out.with_name("p.pkl.tmp").exists()
    phases = [e.get("phase") for e in evs if e["type"] == "state"]
    assert phases[0] == "planning" and "planned" in phases and phases[-1] == "done"
    setup, created = plan_job.read_plan_file(args.plan_out, vehicle="car_a", mode="WLTP")
    assert setup == {"plan_for": "WLTP"} and created


def test_plan_only_unknown_mode_exits_2_without_file(tmp_path: Path, fake_planning) -> None:
    args = _args(tmp_path, mode="NOPE")
    code, _ = _run_plan(args, fake_planning)
    assert code == 2 and not args.plan_out.exists()


def test_plan_only_unexpected_error_exits_5(tmp_path: Path, fake_planning, monkeypatch: pytest.MonkeyPatch) -> None:
    def boom(_cfg, _mode):
        raise RuntimeError("壊れた")

    monkeypatch.setattr(plan_job, "prepare_mode_drive_from", boom)
    args = _args(tmp_path, mode="WLTP")
    code, _ = _run_plan(args, fake_planning)
    assert code == 5 and not args.plan_out.exists()


def test_read_plan_file_rejects_mismatch(tmp_path: Path) -> None:
    out = tmp_path / "p.pkl"
    plan_job.write_plan_file(out, vehicle="car_a", mode="WLTP", setup={"x": 1})
    assert plan_job.read_plan_file(out, vehicle="car_a", mode="WLTP")[0] == {"x": 1}
    with pytest.raises(ConfigError, match="車ID"):
        plan_job.read_plan_file(out, vehicle="car_b", mode="WLTP")
    with pytest.raises(ConfigError, match="モード"):
        plan_job.read_plan_file(out, vehicle="car_a", mode="UDDS")
    with pytest.raises(ConfigError, match="読めません"):
        plan_job.read_plan_file(tmp_path / "none.pkl", vehicle="car_a", mode="WLTP")


def test_plan_in_prepare_sets_mode_setup(tmp_path: Path, capsys: pytest.CaptureFixture[str]) -> None:
    out = tmp_path / "p.pkl"
    plan_job.write_plan_file(out, vehicle="car_a", mode="WLTP", setup={"x": 1})
    ctx = SimpleNamespace(mode_setup=None)
    asyncio.run(plan_job.make_plan_in_prepare(out, vehicle="car_a", mode="WLTP")(ctx))
    assert ctx.mode_setup == {"x": 1}
    assert "計画をファイルから読み込みました: WLTP（作成 " in capsys.readouterr().out
    with pytest.raises(ConfigError):
        asyncio.run(plan_job.make_plan_in_prepare(out, vehicle="car_a", mode="UDDS")(ctx))


def test_parser_options_and_main_checks(tmp_path: Path) -> None:
    p = run.build_parser().parse_args(
        ["--vehicle", "v", "--steps", "24", "--plan-in", "/x.pkl", "--no-pre-check", "--mode", "M"]
    )
    assert p.plan_in == Path("/x.pkl") and p.no_pre_check is True and p.plan_only is False
    for bad in (
        ["--vehicle", "v", "--plan-only", "--plan-out", "/x"],  # --mode が無い
        ["--vehicle", "v", "--plan-only", "--mode", "M"],  # --plan-out が無い
        ["--vehicle", "v", "--plan-only", "--mode", "M", "--plan-out", "/x", "--steps", "24"],
        ["--vehicle", "v"],  # どれも無い
        ["--vehicle", "v", "--steps", "24", "--plan-out", "/x"],
    ):
        with pytest.raises(SystemExit) as exc:
            run.main(bad)
        assert exc.value.code == 2


# ---- 計画キャッシュ ----


@pytest.fixture
def cache_env(tmp_path: Path, fake_planning, monkeypatch: pytest.MonkeyPatch):
    monkeypatch.delenv("DRIVING_ROBOT_PLAN_CACHE", raising=False)
    calls: list[str] = []

    def prep(_cfg, mode):
        calls.append(mode.name)
        return {"plan_for": mode.name}

    monkeypatch.setattr(plan_job, "prepare_mode_drive_from", prep)
    return calls


def _cache_files(tmp_path: Path, suffix: str) -> list[Path]:
    return sorted((tmp_path / "car_a" / ".work" / "plan_cache").glob(f"*.{suffix}"))


def test_cache_second_run_skips_prepare(tmp_path: Path, fake_planning, cache_env) -> None:
    code, _ = _run_plan(_args(tmp_path), fake_planning)
    assert code == 0 and cache_env == ["WLTP"]
    assert len(_cache_files(tmp_path, "pkl")) == 1 and len(_cache_files(tmp_path, "json")) == 1
    args2 = _args(tmp_path, plan_out=tmp_path / "q.pkl")
    code, evs = _run_plan(args2, fake_planning)
    assert code == 0 and cache_env == ["WLTP"]  # prepare は呼ばれない
    setup, _ = plan_job.read_plan_file(args2.plan_out, vehicle="car_a", mode="WLTP")
    assert setup == {"plan_for": "WLTP"}
    phases = [e.get("phase") for e in evs if e["type"] == "state"]
    assert phases == ["planning", "planned", "done"]


def test_cache_misses_when_merged_differs(tmp_path: Path, fake_planning, cache_env, monkeypatch: pytest.MonkeyPatch) -> None:
    _run_plan(_args(tmp_path), fake_planning)
    cfg = SimpleNamespace(modes=SimpleNamespace(composed_modes=[]))
    monkeypatch.setattr(plan_job.config_store, "load_vehicle_config", lambda *a, **k: (cfg, "merged2"))
    _run_plan(_args(tmp_path), fake_planning)
    assert cache_env == ["WLTP", "WLTP"] and len(_cache_files(tmp_path, "pkl")) == 2


def test_cache_misses_when_mode_points_differ(tmp_path: Path, fake_planning, cache_env, monkeypatch: pytest.MonkeyPatch) -> None:
    async def lm(points):
        return SimpleNamespace(name="WLTP", points=points)

    async def load_a(_c, _n):
        return await lm([(0, 0.0), (1, 5.0)])

    async def load_b(_c, _n):
        return await lm([(0, 0.0), (1, 6.0)])

    monkeypatch.setattr(plan_job, "load_mode", load_a)
    _run_plan(_args(tmp_path), fake_planning)
    monkeypatch.setattr(plan_job, "load_mode", load_b)
    _run_plan(_args(tmp_path), fake_planning)
    assert cache_env == ["WLTP", "WLTP"]


def test_cache_misses_when_manifest_file_changes(tmp_path: Path, fake_planning, cache_env, monkeypatch: pytest.MonkeyPatch) -> None:
    dep = tmp_path / "car_a" / "model.dat"
    dep.parent.mkdir(parents=True, exist_ok=True)
    dep.write_text("a")

    def prep(_cfg, mode):
        cache_env.append(mode.name)
        dep.read_text()
        return {"plan_for": mode.name}

    monkeypatch.setattr(plan_job, "prepare_mode_drive_from", prep)
    _run_plan(_args(tmp_path), fake_planning)
    import json as _json

    manifest = _json.loads(_cache_files(tmp_path, "json")[0].read_text())
    assert str(dep.resolve()) in [e["path"] for e in manifest["files"]]
    _run_plan(_args(tmp_path), fake_planning)
    assert cache_env == ["WLTP"]  # 変えていなければ再利用
    dep.write_text("bbb")  # size が変わる
    _run_plan(_args(tmp_path), fake_planning)
    assert cache_env == ["WLTP", "WLTP"]


def test_cache_keeps_only_20(tmp_path: Path, fake_planning, cache_env, monkeypatch: pytest.MonkeyPatch) -> None:
    for i in range(23):
        cfg = SimpleNamespace(modes=SimpleNamespace(composed_modes=[]))
        monkeypatch.setattr(plan_job.config_store, "load_vehicle_config", lambda *a, _i=i, **k: (cfg, f"m{_i}"))
        _run_plan(_args(tmp_path), fake_planning)
    assert len(cache_env) == 23
    assert len(_cache_files(tmp_path, "pkl")) == 20 and len(_cache_files(tmp_path, "json")) == 20


def test_cache_disabled_by_env(tmp_path: Path, fake_planning, cache_env, monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("DRIVING_ROBOT_PLAN_CACHE", "0")
    _run_plan(_args(tmp_path), fake_planning)
    _run_plan(_args(tmp_path), fake_planning)
    assert cache_env == ["WLTP", "WLTP"] and not _cache_files(tmp_path, "pkl")


# ---- 計画の区切り（--plan-workers。2026-12-01 段4） ----


def test_parser_plan_workers_option(tmp_path: Path) -> None:
    base = ["--vehicle", "v", "--plan-only", "--mode", "M", "--plan-out", "/x"]
    assert run.build_parser().parse_args(base).plan_workers == 1  # 既定は 1 本
    assert run.build_parser().parse_args([*base, "--plan-workers", "3"]).plan_workers == 3
    for bad in (
        [*base, "--plan-workers", "0"],  # 1 以上
        ["--vehicle", "v", "--steps", "24", "--plan-workers", "3"],  # --plan-only のときだけ
    ):
        with pytest.raises(SystemExit) as exc:
            run.main(bad)
        assert exc.value.code == 2


def test_plan_only_sets_core_plan_workers_during_prepare_and_resets(tmp_path: Path, fake_planning, monkeypatch: pytest.MonkeyPatch) -> None:
    fwd = plan_job.fwd_plan
    seen: list[int] = []

    def prepare(_cfg, mode):  # noqa: ANN001, ANN202
        seen.append(fwd.PLAN_WORKERS)
        return {"plan_for": mode.name}

    monkeypatch.setattr(plan_job, "prepare_mode_drive_from", prepare)
    monkeypatch.setenv("DRIVING_ROBOT_PLAN_CACHE", "0")  # 毎回作る（再利用で prepare を飛ばさない）
    for given, want in ((None, 1), (1, 1), (3, 3)):
        extra = {} if given is None else {"plan_workers": given}
        code, _ = _run_plan(_args(tmp_path, **extra), fake_planning)
        assert code == 0 and seen[-1] == want
        assert fwd.PLAN_WORKERS == 1  # 終わったら戻す（同じプロセスで他の計画を作るときのため）


def test_plan_key_does_not_depend_on_plan_workers(tmp_path: Path) -> None:
    """区切っても結果は同じなので、再利用のキーは --plan-workers に依らない。"""
    import inspect  # noqa: PLC0415

    assert "plan_workers" not in inspect.signature(plan_job.compute_plan_key).parameters
    a = plan_job.compute_plan_key(vehicle="v", mode_name="M", mode="m", merged="x")
    b = plan_job.compute_plan_key(vehicle="v", mode_name="M", mode="m", merged="x")
    assert a == b
