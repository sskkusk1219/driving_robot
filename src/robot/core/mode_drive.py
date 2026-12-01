# 移植元: tests/research/mode_drive.py（scripts/port_research.py が 2026-12-01 に写した。tests の commit 6ef20b9+未コミットの変更あり）。手で直さない  # noqa: E501
"""手順 3: 走行モード管理の WLTP を FF だけで走り、車速追従を記録する（手順 5/7/9 で PID を足す）。

    基準車速 → FF（手順 2 のモデル）──┐
                                      ＋ → effort → 調停（PedalArbiter）→ アクセル/ブレーキ → 車両
      PID（手順 5 以降。手順 3 は 0）──┘                                                      │
       ↑                                                                                      │
       └──────────────────────────── 車速（CAN） ───────────────────────────────────────────────┘

引用元（アルゴリズムを移植。ループ自体は本番クラスを実行しない — 遵守事項「/src を実行しない」）:
    src/domain/control/drive_loop.py   … 1 サイクルの順序（基準車速の線形補間 → 先読み/過去の
                                          基準車速 → CAN 車速 → FF → 調停 → 変化した軸だけ位置指令
                                          → 電流 → 過電流・逸脱判定 → 100ms ごとのログ）、
                                          軸指令の smooth_over_s
    src/domain/control/feedforward.py  … FeedforwardController.predict_effort（手順 2 のモデルの
                                          推論。model_training と同じくドメインの関数として呼ぶ）。
                                          レジーム合成だけ tests/research/ff_candidate.py の
                                          CandidateFeedforward（C1）で差し替えている
    tests/research/pattern_loop.py     … 減速G ガバナー（0.4s の傾きで判定・頭打ち → 2% ずつ下げる）
    src/infra/mode_repository.py       … driving_modes.reference_speed の読み方

本番の自動走行との違い（第1段階として極端に単純にしたところ）:
    - プラン・トリム・フェーズ権限・ゲインスケジューリング・最小実効ブレーキ・FB 用ローパスは
      持たない。
    - 調停は pedal_arbiter.PedalArbiter（本番の移植）。機能は arbiter.enable_* で 1 つずつ有効化する
      （ヒステリシス・不感帯補償・レートリミット・微小変化の保持・再踏込ディレイ・解放レート、
      研究専用の加速度帯の保持・向きのヒステリシス）。
      すべて false なら effort の符号でアクセル/ブレーキに振り分け、開度上限でクランプするだけ
      （split_effort と同一）。
    - 一時停止・WebSocket・DB ログは持たない。ログは SessionLog（CSV/PNG）に 0.1s 刻みで残す。
    - 周期は固定の asyncio ループ。1 周期以上遅れたら次の周期から数え直し、回数をレポートに出す。
    - 減速G ガバナー（安全網）を持つ。本番の自動走行には無いので、作動した時間をレポートに出す。
"""

from __future__ import annotations

import asyncio
import bisect
import contextlib
import json
import math
import os
import signal
import sys
import threading
import time
from collections import deque
from collections.abc import Awaitable, Callable, Iterator
from dataclasses import dataclass, field
from typing import TYPE_CHECKING, Any

import numpy as np

from src.robot.core import local_gain
from src.robot.core.axis_monitor import AxisMonitor
from src.robot.core.axis_safety import AxisSafetyNet
from src.robot.core.c10_integral import C10Integral
from src.robot.core.config import ConfigError, ResearchConfig
from src.robot.core.creep_floor import CreepFloor, StopArrivals, creep_floor_opening_pct
from src.robot.core.dob import PEDAL_ACCEL, PEDAL_BRAKE, PedalDisturbanceObserver
from src.robot.core.drive_log import (
    SECTION_DECEL_TO_STOP,
    SECTION_MODE_DRIVE,
    DriveSample,
    SessionLog,
)
from src.robot.core.ff_candidate import (
    CANDIDATE_CLASSES,
    CandidateFeedforward,
    CoastAssistFeedforward,
    CreepFloorFeedforward,
    DeviationForwardFeedforward,
    DisturbanceObserverFeedforward,
    ForwardMapFeedforward,
    PredictorFeedforward,
    StopEndFeedforward,
    make_candidate,
)
from src.robot.core.ff_params import research_ff_params
from src.robot.core.hardware import ActuatorProtocol, DriveError, ResearchHardware
from src.robot.core.hold_scene import (
    HoldInterval,
    HoldScenePI,
    banded_accel,
    hold_lead_in_intervals,
    hold_opening_points,
    hold_scene_intervals,
    in_hold_interval,
    interp_hold_opening,
    keep_ff_pct,
    keep_top_kmh,
    launch_band_intervals,
    lead_in_ff_at,
    min_scene_length_s,
    predicted_deviation,
    predicted_deviation_current_g,
    slope_threshold_kmhs,
)
from src.robot.core.launch_band_step import (
    DEV_BAND_KMH,
    LAUNCH_OBS_MOVE_KMH,
    LBS_CODE_HELD,
    LBS_CODE_NONE,
    LBS_CODE_RAISED,
    LBS_CODE_WAIT,
    BandReturnObserver,
    LaunchBreakawayObserver,
    band_ff_time,
    extend_band_ext,
    extend_launch_band,
    late_release_rows,
    launch_band_forecast,
    launch_band_obs_inputs,
    launch_band_raise_wanted,
    launch_band_seq_rows,
    launch_band_step,
    launch_band_step_setup,
    plan_gap_rows,
    stretch_launch_bands,
)
from src.robot.core.launch_hold import LaunchMoveHold, launch_hold_gain
from src.robot.core.pattern_drive import _overcurrent_limit_ma, _release_pedals
from src.robot.core.pattern_loop import fit_slope
from src.robot.core.pedal_arbiter import (
    PedalArbiter,
    enabled_arbiter_features,
    plan_accel_kmhs,
)
from src.robot.core.pedal_select import window_slope_kmhs
from src.robot.core.play_floor import PlayFloor, apply_floor
from src.robot.core.research_types import (
    G_TO_KMHS,
    VEHICLE_STOP_SPEED_KMH,
    DriveLogData,
    DrivingMode,
    SpeedPoint,
)
from src.robot.core.speed_predictor import (
    PredictorStats,
    SpeedFilterPredictor,
    accel_error_var_from_meta,
)
from src.robot.core.stop_decel import PHASE_APPROACH, PHASE_STOP_HOLD, decelerate_to_stop
from src.robot.core.stop_end import StopEndP, StopEndStats, StopLeadStats, cap_stop_end_tau
from src.robot.core.term import drive_status_line, say
from src.robot.core.vehicle import (
    build_vehicle_profile,
    feedforward_params,
    opening_to_pulse,
    pulse_to_opening,
)

if TYPE_CHECKING:
    from src.robot.core.fwd_plan import LaunchBandSpec

# 本番 drive_loop と同じ: 1 周期のうち軸の移動にかける割合と、書き込み直後の読み取りまでの待ち
AXIS_SMOOTH_DUTY = 0.8
AXIS_PRE_READ_DELAY_S = 0.002
# 減速G ガバナー（pattern_loop.PatternLoopConfig と同じ値）
GOVERNOR_WINDOW_S = 0.4  # 減速度を出す車速の傾きの窓 [s]
GOVERNOR_LIMIT_FRAC = 0.98  # vehicle.max_decel_g のこの割合で作動


# CSV の phase 列（その周期に動かしたペダル）
PHASE_ACCEL = "ACCEL"
PHASE_BRAKE = "BRAKE"
PHASE_BRAKE_GOVERNED = "BRAKE_GOV"  # 減速G ガバナーでブレーキを頭打ちにした周期
PHASE_COAST = "COAST"


# ─────────────────────────────────────────────────────────────────────
# 準備（走行前チェックより前に行う。失敗しても HW には触らない）
# ─────────────────────────────────────────────────────────────────────


@dataclass
class ModeDriveSetup:
    mode: DrivingMode
    ff: CandidateFeedforward | ForwardMapFeedforward
    # 2026-10-19 段3: 開度の列を作ったときの「目標の基準」（ぼかした基準。σ=0 なら元の基準）。
    # 走行中の目標側（C10 の P など）が同じものを使えるよう持ち回る。表の候補以外は None
    target_ref: Any = None


async def load_mode(cfg: ResearchConfig, name: str) -> DrivingMode:
    """走行モードを名前で読む。modes.composed_modes にある名前なら、DB の元のモードを読んで
    区間を切り出してつないだ合成モードを返す（2026-10-19 段3b。DB は変えない）。無ければ DB から。
    """
    composed = next((c for c in cfg.modes.composed_modes if c.get("name") == name), None)
    if composed is None:
        return await _load_mode_from_db(cfg, name)
    source = await _load_mode_from_db(cfg, str(composed["source"]))
    return compose_mode(source, composed["windows_s"], name)


def resolve_database_url(cfg: ResearchConfig) -> str:
    """走行モード・スケジュールを読む DB の URL。環境変数 DATABASE_URL を設定より優先する。"""
    return os.environ.get("DATABASE_URL") or cfg.hardware.database_url


async def _load_mode_from_db(cfg: ResearchConfig, name: str) -> DrivingMode:
    """走行モード管理（PostgreSQL の driving_modes）からモードを名前で読む。"""
    import asyncpg  # noqa: PLC0415 - DB を使わないテスト・手順で import を要求しない

    database_url = resolve_database_url(cfg)
    try:
        conn = await asyncpg.connect(database_url)
    except Exception as exc:
        raise ConfigError(
            f"走行モードの DB に接続できません（{database_url}、"
            f"{type(exc).__name__}: {exc}）"
        ) from exc
    try:
        row = await conn.fetchrow(
            "SELECT id, name, description, reference_speed, total_duration, max_speed, "
            "created_at, is_system FROM driving_modes WHERE name = $1",
            name,
        )
    finally:
        await conn.close()
    if row is None:
        raise ConfigError(f"走行モード {name!r} が driving_modes にありません（modes セクション）")
    points = [
        SpeedPoint(time_s=float(p["time_s"]), speed_kmh=float(p["speed_kmh"]))
        for p in json.loads(row["reference_speed"])
    ]
    if len(points) < 2:
        raise ConfigError(f"走行モード {name!r} の基準車速が 2 点未満です")
    return DrivingMode(
        id=str(row["id"]),
        name=row["name"],
        description=row["description"],
        reference_speed=points,
        total_duration=float(row["total_duration"]),
        max_speed=float(row["max_speed"]),
        created_at=row["created_at"],
        is_system=bool(row["is_system"]),
    )


def compose_mode(
    source: DrivingMode,
    windows_s: list[list[float]],
    name: str,
    *,
    stop_kmh: float = 0.5,
) -> DrivingMode:
    """元のモードの基準車速を区間 [開始秒, 終了秒] ごとに切り出し、時刻をつないで 1 本にする。

    2026-10-19 段3b: モード別の表の外れの偏りを見るための短縮版（例 12_AMA → 12_AMA_short）。
    区間の端の基準は線形補間で作る。つなぎ目で車速が飛ばないよう、各区間の両端の基準が
    stop_kmh 以下（停車の途中）でなければ ConfigError にする。つなぎ目の 2 点は時刻が重なるので
    後のほうを捨てる。時刻は 0 から始め、区間の幅の合計が総時間になる。
    """
    if not windows_s:
        raise ConfigError(f"合成モード {name!r}: windows_s が空です")
    ref = ReferenceSpeed(source)
    points: list[SpeedPoint] = []
    offset = 0.0
    prev_end = -1.0
    for a, b in ((float(w[0]), float(w[1])) for w in windows_s):
        if not (0.0 <= a < b <= source.total_duration + 1e-9) or a < prev_end:
            raise ConfigError(
                f"合成モード {name!r}: 区間 [{a:g}, {b:g}] が不正です（開始 < 終了・昇順・"
                f"元のモード {source.name!r} の長さ {source.total_duration:g}s 以内）"
            )
        for edge in (a, b):
            if ref.at(edge) > stop_kmh:
                raise ConfigError(
                    f"合成モード {name!r}: 区間の端 {edge:g}s の基準が {ref.at(edge):.1f} km/h です"
                    f"（停車の途中 {stop_kmh:g} km/h 以下で切ってください）"
                )
        inner = [(p.time_s, p.speed_kmh) for p in source.reference_speed if a < p.time_s < b]
        for t, v in [(a, ref.at(a)), *inner, (b, ref.at(b))]:
            t_out = t - a + offset
            if points and t_out <= points[-1].time_s + 1e-9:
                continue  # つなぎ目の重なった点（どちらも停車）
            points.append(SpeedPoint(time_s=t_out, speed_kmh=v))
        offset += b - a
        prev_end = b
    return DrivingMode(
        id=f"composed:{name}",
        name=name,
        description=f"{source.name} から {len(windows_s)} 区間を切り出してつないだ合成モード"
                    "（研究コード側。DB は変えない）",
        reference_speed=points,
        total_duration=points[-1].time_s,
        max_speed=max(p.speed_kmh for p in points),
        created_at=source.created_at,
        is_system=False,
    )


def load_feedforward(cfg: ResearchConfig) -> CandidateFeedforward | ForwardMapFeedforward:
    """手順 2 で作った FF モデルと物理定数（config_testVehicle.yaml）を読み込む。

    C7・C8 は多項式モデルではなく順モデルの pkl（表・モデル版）を読む（物理定数・研究パラメータ・
    先読みホライズンの検査は多項式モデル用なので通さない）。開度の列は prepare_mode_drive が作る。
    """
    ff_cfg = cfg.feedforward
    if not ff_cfg.is_model_trained:
        raise ConfigError(
            f"FF モデルがありません: {ff_cfg.model_path}（手順 2 で作成してください）"
        )
    ff = make_candidate(ff_cfg.candidate)  # V1 案スイッチ（C1〜C5・C7・C8。既定 C1）
    if isinstance(ff, ForwardMapFeedforward):
        try:
            ff.load_model(ff_cfg.model_path)
        except (OSError, ValueError) as exc:
            raise ConfigError(
                f"FF モデルを読み込めません: {ff_cfg.model_path}（{exc}）"
            ) from exc
        # 2026-10-19 段2s-2: FEL（補正表 c）。有効で pkl に補正表があるときだけ f + c の表にする
        if cfg.fel.enabled:
            ff.apply_fel(cfg.fel.method)
        # 段5-6 追加 A2: 発進側の表の動き出す開度の床（既定 false ＝ 今と同じ）
        ff.apply_launch_breakaway_floor(cfg.forward_map.launch_table_breakaway_floor)
        # 2026-11-02 表の境目の段差 段1: 7.5 km/h の境目で停止側・発進側を本体へ寄せる（既定 false）
        ff.apply_side_taper(cfg.forward_map.side_table_taper)
        return ff
    ff.set_params(feedforward_params(cfg))
    ff.set_research_params(research_ff_params(cfg))
    try:
        ff.load_model(ff_cfg.model_path)
    except (OSError, ValueError) as exc:
        raise ConfigError(f"FF モデルを読み込めません: {ff_cfg.model_path}（{exc}）") from exc
    # 段3: reach_horizons_s はモデルの先読みホライズンの部分集合でなければならない
    # （predict_effort が future_speeds の添字を引くため）。走行前に落とす
    missing = [h for h in ff_cfg.reach_horizons_s if h not in ff.horizons]
    if missing:
        raise ConfigError(
            f"feedforward.reach_horizons_s の {missing} はモデルの先読みホライズン "
            f"{list(ff.horizons)} に含まれていません"
        )
    return ff


def fel_text(cfg: ResearchConfig, table: Any) -> str:
    """prepare の表示 1 行: FEL の有効無効・方法・補正のあるマス数・学習 CSV（段2s-2）"""
    info = table.meta.get("fel") or {}
    src = info.get("source_csv", "なし")
    if not cfg.fel.enabled:
        has = f"あり {src}" if info else "なし"
        return f"  FEL: 無効（fel.enabled=false。pkl の補正表: {has}）"
    if table.meta.get("fel_applied") != cfg.fel.method:
        return f"  FEL: 有効だが pkl に補正表なし（補正しない。方法 {cfg.fel.method}）"
    cells = (info.get("cells_with_correction") or {}).get(cfg.fel.method, "?")
    return f"  FEL: 有効・方法 {cfg.fel.method}・補正のあるマス {cells}・学習 CSV {src}"


def _pedal_track_meta(meta: Any) -> dict[str, float] | None:
    """表の meta の pedal_track_* 8 値（手順2 で測った値。2026-10-26 段11-3）。全部あって有限で、
    速さ・加速度の上限が正・delay と遅れが 0 以上のときだけ返す。そうでなければ None。"""
    from src.robot.core.pedal_lag import PEDAL_TRACK_META_KEYS  # noqa: PLC0415

    if not meta:
        return None
    vals: dict[str, float] = {}
    for key in PEDAL_TRACK_META_KEYS:
        raw = meta.get(f"pedal_track_{key}")
        if raw is None:
            return None
        try:
            x = float(raw)
        except (TypeError, ValueError):
            return None
        if not math.isfinite(x) or (x <= 0.0 if ("rate" in key or "accel_pct" in key) else x < 0.0):
            return None
        vals[key] = x
    return vals


def pedal_track_source(meta: Any) -> str:
    """PedalTrack の値の出どころの表示（meta＝手順2 で測った値／yaml＝古い pkl の代わり）。"""
    return "pkl の meta（手順2 で測定）" if _pedal_track_meta(meta) else "yaml（pkl に値なし）"


def _pedal_track_of(fm: Any, meta: Any = None) -> Any:
    """PedalTrack を作る。pkl の meta に pedal_track_* の 8 値が揃っていればそれ（手順2 で測った値。
    2026-10-26 段11-3）、なければ forward_map の pedal_track_* （yaml。段10-1。古い pkl 用）。"""
    # fwd_plan → ff_bias → mode_report → mode_drive の循環を避けるため、ここで読む
    from src.robot.core.fwd_plan import PedalTrack  # noqa: PLC0415

    m = _pedal_track_meta(meta)
    if m is not None:
        return PedalTrack(**m)
    return PedalTrack(
        accel_delay_s=fm.pedal_track_accel_delay_s,
        accel_max_rate_pct_s=fm.pedal_track_accel_max_rate_pct_s,
        accel_max_accel_pct_s2=fm.pedal_track_accel_max_accel_pct_s2,
        brake_delay_s=fm.pedal_track_brake_delay_s,
        brake_max_rate_pct_s=fm.pedal_track_brake_max_rate_pct_s,
        brake_max_accel_pct_s2=fm.pedal_track_brake_max_accel_pct_s2,
        accel_effect_lag_s=fm.pedal_track_accel_effect_lag_s,
        brake_effect_lag_s=fm.pedal_track_brake_effect_lag_s,
    )


def forward_map_plan_args(
    cfg: ResearchConfig, mode: DrivingMode, *, stop_end: bool, table: Any = None
) -> tuple[Any, float, dict[str, Any]]:
    """手順3 の開度の列（fwd_plan.build_plan）に渡す引数: (基準 ref_at, 長さ [s], キーワード引数)。

    2026-10-23: 手順2 のチェック D1（step2_check.check_plan）と同じ作り方にするため切り出した。
    stop_end は FF 候補が C15（StopEndFeedforward）か（True のときだけ stop_lead_enabled を掛ける）
    table（2026-10-26 段11-3）: 使う表。meta に pedal_track_* が揃っていればペダルの動き方はそれ
    （手順2 で測った値）、None・揃っていなければ yaml の値。
    """
    ff_cfg, fm = cfg.feedforward, cfg.forward_map
    # 2026-10-19 段3: 開度の列は「ぼかした基準」で作る（σ=0 なら元の基準そのもの）。停車の判定
    # （停車保持・停止側の表）だけは元の基準のまま（stop_ref_at）
    orig_ref = ReferenceSpeed(mode)
    target_ref = make_target_reference(
        mode, ff_cfg.ref_smooth_sigma_s, ff_cfg.ref_smooth_max_kmh,
        ff_cfg.ref_smooth_brake_from_kmhs, ff_cfg.ref_smooth_brake_to_kmhs,
        ff_cfg.ref_smooth_brake_side)
    kwargs: dict[str, Any] = dict(
        accel_deadband_pct=cfg.vehicle.min_accel_opening_pct,
        brake_deadband_pct=cfg.vehicle.min_brake_opening_pct,
        stop_brake_opening_pct=cfg.stop_brake_opening_pct,
        stop_horizon_s=cfg.features.h0_s,
        period_s=cfg.control.loop_interval_s,
        accel_lag_s=fm.accel_lag_s,
        brake_lag_s=fm.brake_lag_s,
        need_window_s=fm.need_window_s,
        coast_band_kmhs=fm.coast_band_kmhs,
        coast_band_release_at_zero=fm.coast_band_release_at_zero,  # 段1（2026-10-30）
        coast_fill_max_s=fm.coast_fill_max_s,  # 段2（2026-10-30）
        coast_fill_same_pedal=fm.coast_fill_same_pedal,  # 段6a（2026-11-09）
        preposition_enabled=fm.preposition_enabled,
        preposition_margin_pct=fm.preposition_margin_pct,
        preposition_lead_s=fm.preposition_lead_s,
        stop_ref_at=None if target_ref is orig_ref else orig_ref.at,
        # 2026-10-20 段4-2 停A: C15 で stop_lead_enabled のとき、停車保持へ遅れ分早く入る
        stop_lead=stop_end and fm.stop_lead_enabled,
        low_speed_side_rule=fm.low_speed_side_rule,  # 段5-2
        release_table_min_kmh=fm.release_table_min_kmh,  # 段5-3
        low_speed_release_stop_layer=fm.low_speed_release_stop_layer,  # 段4（2026-10-28）
        # 2026-10-31 段1（停止間際 A）: 停車へ向かう低速の行は戻しの表で解き直さない
        # （区間は停C と同じ creep_floor_lead_s）
        stop_approach_lead_s=fm.creep_floor_lead_s if fm.stop_approach_keep_stop_table else 0.0,
        # 2026-11-02 表の境目の段差 段1: 低速の戻しの基準（案 A）・側の替わりの跳びをならす（案 B）
        release_anchor=fm.low_speed_release_anchor,
        low_speed_switch_ramp=fm.low_speed_switch_ramp,
        switch_lead=fm.switch_lead_enabled,  # 段5-5c
        launch_midway_brake_cap=fm.launch_midway_brake_cap,  # 段5-6 追加 A1
        launch_release_ramp=fm.launch_release_ramp,  # 段7-b
        launch_release_lead_s=fm.launch_release_lead_s,
        launch_release_pre_pct=fm.launch_release_pre_pct,
        launch_short_stop_s=fm.launch_short_stop_s,
        # 2026-11-03 停車前の踏み増し（off は None ＝ 今と完全に同じ。机上と本体で同じ計画）
        stop_tail_kmh=fm.stop_tail_kmh if fm.stop_tail_ramp_enabled else None,
        # 2026-11-04 停車へ向かう所のブレーキを戻さない（off は None ＝ 今と完全に同じ）
        stop_keep_kmh=fm.stop_approach_no_release_kmh if fm.stop_approach_no_release else None,
        # 2026-11-04 段9: 減速度の条件（クリープの加速度と比べる。off は None ＝ 段5 と同じ）
        stop_keep_creep=(
            (tuple(ff_cfg.creep_accel_speeds_kmh), tuple(ff_cfg.creep_accel_kmhs))
            if (fm.stop_approach_no_release and fm.stop_approach_creep_gate) else None
        ),
        switch_gap_compensate=fm.switch_gap_compensate,  # 段7-c
        switch_gap_min_loss=fm.switch_gap_min_loss,  # 段9-b
        switch_gap_rule=fm.switch_gap_rule,  # 段10-2
        switch_gap_min_peak=fm.switch_gap_min_peak,  # 段10-3
        switch_gap_peak_window_s=fm.switch_gap_peak_window_s,  # 段10-3
        switch_gap_peak_from_corner=fm.switch_gap_peak_from_corner,  # 段11-4
        switch_gap_peak_robust=fm.switch_gap_peak_robust,  # 段12
        switch_gap_valley_robust=fm.switch_gap_valley_robust,  # 段12 谷
        switch_gap_choose=fm.switch_gap_choose,  # 段11-5
        pedal_track=_pedal_track_of(fm, None if table is None else table.meta),  # 段10-1・11-3
        accel_release_in_range_only=fm.accel_release_in_range_only,  # 段9-c
        predict_low_speed_sides=fm.predict_low_speed_sides,  # 段13
        launch_shift_choose=fm.launch_shift_choose,  # 段13
        launch_shift_center_lag=fm.launch_shift_center_lag,  # 2026-11-06 段4
        launch_band_shift=fm.launch_band_shift,  # 2026-11-07 段16 B-2
        launch_gap_tight=fm.launch_gap_tight,  # 2026-10-31 発進のすき間（案 A）
        predict_creep_curve=fm.predict_creep_curve,  # 段14 L1
        creep_accel_speeds_kmh=tuple(ff_cfg.creep_accel_speeds_kmh),
        creep_accel_kmhs=tuple(ff_cfg.creep_accel_kmhs),
    )
    if fm.ff_hf_div != "off":
        # 2026-11-10 PDCA-2: off のときは kwargs に入れない（今と完全に同じ）
        kwargs.update(
            ff_hf_div=fm.ff_hf_div, ff_hf_sigma_s=fm.ff_hf_sigma_s,
            ff_hf_div_coef=fm.ff_hf_div_coef, ff_hf_fast_max_pct=fm.ff_hf_fast_max_pct,
            ff_hf_cruise_kmhs=fm.c10_p_local_gain_cruise_kmhs,
            ff_hf_taper_kmhs=fm.c10_p_local_gain_taper_kmhs,
        )
    if fm.launch_brake_band:
        # 2026-10-31 発進のブレーキの帯（案 B）: off のときは kwargs に入れない（今と完全に同じ）
        band = launch_band_for(cfg, mode, table)
        kwargs["launch_band"] = None if band is None else band[0]
    return target_ref.at, mode.total_duration, kwargs


def clip_stop_tail_delta(delta_pct: float) -> float:
    """停車前の踏み増しの行の C10 の上乗せ（上乗せ後 − FF。ブレーキの行では負が深い）は、
    ブレーキを深くする向き（負）だけ残す。浅くする向き（正）は 0。"""
    return min(delta_pct, 0.0)


def p_local_gain_k(ratio: float, c: float, deviation_c: float) -> float:
    """2026-11-10 段9: P の加速度を割る量 k ＝ max(1, 倍率 × c ÷ deviation_c)。
    実際の τ（＝ 設計の τ ÷ 倍率）を c × L にする。c ＝ deviation_c なら倍率そのまま（B1）、
    c ＝ 3（deviation_c 6）なら半分（B2）。
    1 未満にはしない（今より P を強くしない）。deviation_c が 0 以下（P なし）は 1。"""
    if deviation_c <= 0.0:
        return 1.0
    return max(1.0, ratio * c / deviation_c)


def p_local_gain_k_hf(
    ratio: float, gm_db: float, deviation_c: float, lag_s: float, hz: float
) -> float:
    """2026-11-10 段10c: P の加速度を割る量 k ＝ max(1, r × 10^(G/20) ÷ (c × L × 2πf))。
    r ＝ 手順2 の保持の正弦波から測った 1 Hz 付近の倍率（|P|·2πf ÷ 表の感度）、
    G ＝ 目標のゲイン余裕 [dB]（P だけのループ）、c ＝ deviation_c、
    L ＝ アクセルの遅れ（τ ＝ c × L）、f ＝ 正弦波の周波数。
    「P だけのループの f での大きさ r ÷ (τ·2πf)」を 10^(−G/20) まで下げる量。1 未満にはしない
    （今より P を強くしない）。deviation_c・L・f が 0 以下・非有限は 1。"""
    den = deviation_c * lag_s * 2.0 * math.pi * hz
    if not (den > 0.0 and math.isfinite(den) and math.isfinite(ratio)):
        return 1.0
    return max(1.0, ratio * 10.0 ** (gm_db / 20.0) / den)


def p_local_gain_weight(
    mode: str, need_abs_kmhs: float, cruise_kmhs: float, taper_kmhs: float
) -> float:
    """2026-11-10 段9: 局所の効きで割る重み w。"all" は 1。"cruise" は
    要る加速度の大きさ ≦ cruise_kmhs で 1、taper_kmhs で 0 へ直線に戻し、それより上は 0
    （定速の境目で P の強さが段にならない）。"off" は 0。"""
    if mode == "all":
        return 1.0
    if mode != "cruise":
        return 0.0
    if need_abs_kmhs <= cruise_kmhs:
        return 1.0
    if need_abs_kmhs >= taper_kmhs:
        return 0.0
    return (taper_kmhs - need_abs_kmhs) / (taper_kmhs - cruise_kmhs)


def small_dev_band(dev_kmh: float, e_kmh: float, r: float) -> float:
    """2026-11-09 段2（c10_small_dev_band）: P に渡す偏差 f(dev)。|dev| ≤ e は r × dev、
    それより外は 符号 × (r × e ＋ (|dev| − e))（値が連続・外の傾きは今と同じ）。"""
    mag = abs(dev_kmh)
    if mag <= e_kmh:
        return r * dev_kmh
    return math.copysign(r * e_kmh + (mag - e_kmh), dev_kmh)


def p_lag_step(prev: float | None, dev: float, dt: float, tau: float) -> float:
    """2026-11-11 PDCA-8-3（c10_p_lag_s）: P に渡す偏差の 1 次の遅れ 1 歩。
    prev が None（初回）は dev をそのまま返す。dt ≦ 0 は更新せず prev を保つ。
    x ＝ prev ＋ (dev − prev) × dt ÷ (tau ＋ dt)。"""
    if prev is None:
        return dev
    if dt <= 0.0:
        return prev
    return prev + (dev - prev) * dt / (tau + dt)


def d_term_dev(td_s: float, need_kmhs: float, accel_meas_kmhs: float) -> float:
    """2026-11-09 段4（c10_d_term）: P の偏差に足す D ＝ Td ×（要る加速度 − 実測の加速度）[km/h]。
    要る加速度より実加速度が小さい（遅れていく）なら正（dev ＝ 基準 − 実車速 と同じ向き）。"""
    return td_s * (need_kmhs - accel_meas_kmhs)


def d_accel_filter_step(
    a_f_kmhs: float, prev_t: float, prev_speed_kmh: float, t: float, speed_kmh: float, tf_s: float
) -> float:
    """2026-11-10 ProblemReport_20261109 段12c（c10_d_accel_source ＝ "filter"）: D の実測の加速度。
    CAN 車速の後退差分 a_raw ＝ (speed − prev_speed) ÷ dt を 1 次のローパス（時定数 tf_s）に通す。
    a_f ＋= dt ÷ (tf ＋ dt) × (a_raw − a_f)。dt ≦ 0 は更新せず前の値を返す。"""
    dt = t - prev_t
    if dt <= 0.0:
        return a_f_kmhs
    a_raw = (speed_kmh - prev_speed_kmh) / dt
    return a_f_kmhs + dt / (tf_s + dt) * (a_raw - a_f_kmhs)


def hold_stop_keep_brake(
    prev_pct: float | None,
    new_pct: float,
    *,
    in_zone: bool,
    first: bool,
    speed_kmh: float,
    ref_kmh: float,
    release_dev_kmh: float,
) -> tuple[float, bool, bool]:
    """2026-11-04 停車へ向かう所でブレーキを戻さない（段5）の走行中の判定。ブレーキ開度は正 [%]。
    戻り値 (出す開度, 保った, 遅すぎで戻した)。区間の外・区間の最初の周期（first）・前の値なしは
    new_pct のまま。区間では new_pct が prev_pct より浅ければ prev_pct にする（保った）。
    例外: (実車速 − 基準) < −release_dev_kmh かつ 実車速 > 停車速度 なら
    new_pct のまま（戻した）。"""
    from src.robot.core.ff_model import STOP_SPEED_KMH  # noqa: PLC0415

    if not in_zone or first or prev_pct is None or new_pct >= prev_pct:
        return new_pct, False, False
    if (speed_kmh - ref_kmh) < -release_dev_kmh and speed_kmh > STOP_SPEED_KMH:
        return new_pct, False, True
    return prev_pct, True, False


# step_release_brake が返す印（ログ stop_keep_held の 3・4。1 は保った・0 は何もしない）
STEP_CODE_NONE = 0
STEP_CODE_HELD = 1
STEP_CODE_STEPPED = 3
STEP_CODE_WAIT = 4


def step_release_due(
    *,
    speed_kmh: float,
    dev_kmh: float,
    slope_kmhs: float | None,
    lag_s: float,
    release_dev_kmh: float,
    gain_kmhs_pct: float,
) -> bool:
    """段15・19: 少し戻す条件（傾きあり・傾き < 0・実車速 > 停車速度・効き > 0・
    偏差 ＋ 傾き × L < −release_dev_kmh）を満たすか。step_release_brake と下限で戻さなかった
    回数の集計が同じ判定を使う。"""
    from src.robot.core.ff_model import STOP_SPEED_KMH  # noqa: PLC0415

    return bool(
        slope_kmhs is not None and slope_kmhs < 0.0 and speed_kmh > STOP_SPEED_KMH
        and gain_kmhs_pct > 0.0 and (dev_kmh + slope_kmhs * lag_s) < -release_dev_kmh
    )


def step_release_brake(
    prev_pct: float | None,
    new_pct: float,
    *,
    in_zone: bool,
    first: bool,
    speed_kmh: float,
    dev_kmh: float,
    slope_kmhs: float | None,
    lag_s: float,
    release_dev_kmh: float,
    gain_kmhs_pct: float,
    min_pct: float,
    wait_left: int,
    wait_cycles: int,
) -> tuple[float, int, int]:
    """2026-11-05 段15（stop_approach_step_release）: 戻し禁止の区間の中で、遅すぎのときブレーキを
    少しずつ戻す走行中の判定。ブレーキ開度は正 [%]。戻り値 (出す開度, 印, 残りの待ち周期)。
    印: 0 何もしない（new_pct のまま）・1 保った（浅くしなかった）・3 少し戻した・4 待ち。
    区間の外・区間の最初の周期（first）・前の値なしは new_pct のまま（待ちも捨てる）。
    待ちの間（wait_left > 0）は前の周期の指令のまま（深くも浅くもしない）。待ちでなければ、
    実車速 > 停車速度 かつ 偏差 ＋ 傾き × L < −release_dev_kmh かつ 傾き < 0 のとき 1 回戻す:
    出す開度 ＝ 前の周期の指令 − （−傾き ÷ 効き）。min_pct より浅くしない。戻したら
    wait_cycles 周期待つ。傾きが無い（None）・上のどれかが外れるときは今の保持（新しい指令が
    前の周期より浅ければ前の周期のまま・深ければ新しい指令）。"""
    if not in_zone or first or prev_pct is None:
        return new_pct, STEP_CODE_NONE, 0
    if wait_left > 0:
        return prev_pct, STEP_CODE_WAIT, wait_left - 1
    if step_release_due(
        speed_kmh=speed_kmh, dev_kmh=dev_kmh, slope_kmhs=slope_kmhs, lag_s=lag_s,
        release_dev_kmh=release_dev_kmh, gain_kmhs_pct=gain_kmhs_pct,
    ):
        assert slope_kmhs is not None
        pct = max(prev_pct - (-slope_kmhs) / gain_kmhs_pct, min_pct)
        if pct < prev_pct:
            return pct, STEP_CODE_STEPPED, wait_cycles
    if new_pct < prev_pct:
        return prev_pct, STEP_CODE_HELD, 0
    return new_pct, STEP_CODE_NONE, 0


def step_release_setup(
    cfg: ResearchConfig, table: Any
) -> tuple[float, float, int, float] | None:
    """段15: (戻す側の効き [km/h/s per %], 遅れ L [s], 待つ周期数, 戻す下限の開度 [%])。
    off は None。
    on で pkl の meta に効き（stop_release_gain_kmhs_pct）か遅れ L か動き出す開度
    （launch_breakaway_u_pct）が無ければ ConfigError（走る前に止める）。L は yaml の
    brake_lag_s、なければ pkl の meta。待ち ＝ round((L ＋ 0.1) ÷ 周期)（ユーザー決定 2026-11-05）。
    2026-11-05 段19: 戻す下限 ＝ 動き出す開度（min ＋ |meta launch_breakaway_u_pct|、停車保持より
    深くしない）。段17 で動き出す開度より浅い所から戻すとクリープで再加速した。"""
    fm = cfg.forward_map
    if not fm.stop_approach_step_release:
        return None
    meta = getattr(table, "meta", None) or {}
    gain = meta.get("stop_release_gain_kmhs_pct")
    if gain is None or not math.isfinite(float(gain)) or float(gain) <= 0.0:
        raise ConfigError(
            "forward_map.stop_approach_step_release には pkl の meta stop_release_gain_kmhs_pct"
            "（正の戻す側の効き）が要ります。fwd_tool attach-release-gain で付けてください"
        )
    lag = fm.brake_lag_s if fm.brake_lag_s is not None else meta.get("brake_lag_s")
    if lag is None or not math.isfinite(float(lag)):
        raise ConfigError(
            "forward_map.stop_approach_step_release には brake_lag_s（yaml か pkl の meta）が"
            "要ります"
        )
    wait = max(1, round((float(lag) + 0.1) / cfg.control.loop_interval_s))
    floor_pct = creep_floor_opening_pct(
        meta, cfg.vehicle.min_brake_opening_pct, cfg.stop_brake_opening_pct
    )
    if floor_pct is None:
        raise ConfigError(
            "forward_map.stop_approach_step_release には pkl の meta launch_breakaway_u_pct"
            "（動き出す開度）が要ります"
        )
    return float(gain), float(lag), wait, float(floor_pct)


def candidate_is_stop_end(candidate: str) -> bool:
    """FF 候補の名前が StopEndFeedforward（C15）か"""
    return isinstance(make_candidate(candidate), StopEndFeedforward)


def apply_table_options(cfg: ResearchConfig, table: Any) -> Any:
    """load_model の後に mode_drive が表へ掛ける設定（FEL の補正・A2 の床）を、素の表にも掛ける。
    D1 が手順3 と同じ表で計画を作るために使う。"""
    if cfg.fel.enabled and table.has_fel(cfg.fel.method):
        table = table.with_fel(cfg.fel.method)
    if cfg.forward_map.launch_table_breakaway_floor != table.launch_breakaway_floor:
        table = table.with_launch_breakaway_floor(cfg.forward_map.launch_table_breakaway_floor)
    if cfg.forward_map.side_table_taper != table.side_taper:  # 2026-11-02 表の境目の段差 段1
        table = table.with_side_taper(cfg.forward_map.side_table_taper)
    return table


def make_launch_hold(
    cfg: ResearchConfig, ff: ForwardMapFeedforward, plan: Any
) -> tuple[LaunchMoveHold | None, str]:
    """段8-a: 発進で動き出したら離しを止めて待つ仕組み（forward_map.launch_move_hold）と、設定の
    表示文。働かないとき（off・launch_prep なし・k ≦ 0 など）は (None, 理由)。
    τ ＝ deviation_c × brake_lag_s（P と同じ。yaml の brake_lag_s、なければ pkl の meta）。"""
    fm = cfg.forward_map
    if not fm.launch_move_hold:
        return None, "なし"
    if plan.launch_prep is None:
        return None, "あり（設定）だが働かない: 計画に launch_prep が無い（ramp が off）"
    meta = ff.table.meta
    lag_b = fm.brake_lag_s if fm.brake_lag_s is not None else meta.get("brake_lag_s")
    tau = None if lag_b is None else fm.deviation_c * float(lag_b)
    ki, _k, note = launch_hold_gain(ff.table, tau_brake_s=tau)
    if ki is None:
        return None, f"あり（設定）だが働かない: {note}"
    bk = cfg.vehicle.min_brake_opening_pct + abs(float(meta["launch_breakaway_u_pct"]))
    hold = LaunchMoveHold(
        ki=ki, bk_pct=bk, brake_min_pct=cfg.vehicle.min_brake_opening_pct,
        dt_s=cfg.control.loop_interval_s,
    )
    return hold, f"あり・{note}・bk ＝ {bk:.2f}%"


def launch_band_for(
    cfg: ResearchConfig, mode: DrivingMode, table: Any
) -> tuple[LaunchBandSpec, list[HoldInterval]] | None:
    """2026-10-31 発進のブレーキの帯（案 B。forward_map.launch_brake_band）: 計画に渡す帯の入力と
    区間の一覧。off なら None。on で必要なもの（pkl の meta hold_opening・hold_pi、
    feedforward.creep_accel_*、ブレーキの遅れ）が無ければ ConfigError（hold_lead_in と同じ流儀）。

    区間 ＝ hold_scene.launch_band_intervals（上り・保持の区間と重なるものは外す。長さが
    「その区間の FF の開度から min へ戻る時間 ＋ L」未満のものも外す）。FF ＝ 上りと同じ式
    （hold_scene.lead_in_ff_at。元の基準を使う。mode_drive の保持の場面と同じ）。
    make_hold_scene と同じ関数・同じ引数で保持の区間・上りを求める（机上と本体で同じになる）。"""
    fm, ff_cfg = cfg.forward_map, cfg.feedforward
    if not fm.launch_brake_band:
        return None
    from src.robot.core.ff_model import STOP_SPEED_KMH  # noqa: PLC0415
    from src.robot.core.fwd_plan import LaunchBandSpec, return_time_of  # noqa: PLC0415

    if table is None:
        raise ConfigError("forward_map.launch_brake_band には表（pkl）が要ります")
    if not (fm.hold_pi_enabled and fm.hold_ff_enabled):
        raise ConfigError(
            "forward_map.launch_brake_band には hold_pi_enabled と hold_ff_enabled が要ります"
        )
    meta = table.meta
    info = meta.get("hold_pi")
    points = hold_opening_points(meta)
    if not info or points is None:
        # 段10-1 C: 前の pkl にも無いときは帯を使わずに走る（設定は変えない・ConfigError にしない）
        say(
            "警告: 発進のブレーキの帯は使いません（pkl の meta に hold_pi・hold_opening が"
            f"ありません。{ff_cfg.model_path}）"
        )
        return None
    try:
        plant_k, plant_t = float(info["K_kmh_per_pct"]), float(info["T_s"])
        lam_s, pi_lag_s = float(info["lambda_s"]), float(info["L_s"])
    except (KeyError, TypeError, ValueError) as exc:
        raise ConfigError(
            f"forward_map.launch_brake_band には meta['hold_pi'] の K・T・λ・L が要ります（{exc}）"
        ) from exc
    if not (
        math.isfinite(plant_k) and math.isfinite(plant_t) and plant_k > 0.0 and plant_t > 0.0
    ):
        raise ConfigError(
            "meta['hold_pi'] の K_kmh_per_pct・T_s は正の有限の数が要ります"
            f"（K {plant_k}・T {plant_t}）"
        )
    if not ff_cfg.creep_accel_speeds_kmh or len(ff_cfg.creep_accel_speeds_kmh) != len(
        ff_cfg.creep_accel_kmhs
    ):
        raise ConfigError(
            "forward_map.launch_brake_band には feedforward.creep_accel_speeds_kmh・"
            "creep_accel_kmhs（手順2 が測ったクリープの曲線）が要ります"
        )
    lag = fm.brake_lag_s if fm.brake_lag_s is not None else meta.get("brake_lag_s")
    if lag is None or not float(lag) > 0.0:
        raise ConfigError(
            "発進のブレーキの帯の L（ブレーキの遅れ）が決まりません: "
            "brake_lag_s が yaml にも pkl にもない"
        )
    lag = float(lag)
    c = plant_k / plant_t
    step_s = cfg.control.loop_interval_s
    creep = ff_cfg.creep_speed_kmh
    ref_at = ReferenceSpeed(mode).at
    duration = mode.reference_speed[-1].time_s
    slope = slope_threshold_kmhs(cfg.learning.ramp_cruise_band_g)
    intervals, _ = hold_scene_intervals(
        ref_at, duration, step_s, lag, slope_max_kmhs=slope, stop_kmh=STOP_SPEED_KMH,
        creep_kmh=creep, min_length_s=min_scene_length_s(lam_s, pi_lag_s),
    )
    lead_ins = (
        hold_lead_in_intervals(
            ref_at, intervals, step_s, stop_kmh=STOP_SPEED_KMH, creep_kmh=creep
        )
        if fm.hold_lead_in_enabled
        else []
    )
    lo, hi = cfg.vehicle.min_brake_opening_pct, cfg.stop_brake_opening_pct
    offset = fm.hold_ff_offset_pct

    def ff_at(t_s: float) -> float:
        return lead_in_ff_at(ref_at, t_s, lag, step_s, points, c, lo, hi, offset)

    ret = return_time_of(table, cfg.vehicle.min_accel_opening_pct, lo)
    bands = launch_band_intervals(
        ref_at, duration, step_s, lag, stop_kmh=STOP_SPEED_KMH, creep_kmh=creep,
        creep_speeds_kmh=ff_cfg.creep_accel_speeds_kmh, creep_accel_kmhs=ff_cfg.creep_accel_kmhs,
        ff_pct_at=ff_at, return_seconds=lambda depth_pct: ret.seconds(-depth_pct, step_s),
        exclude=[*intervals, *lead_ins],
    )
    spec = LaunchBandSpec(tuple((iv.start_s, iv.length_s) for iv in bands), ff_at)
    return spec, bands


@dataclass
class HoldSceneSetup:
    """保持の場面の設定（forward_map.hold_pi_enabled。2026-10-30 段4・7・8）。"""

    pi: HoldScenePI
    lag_s: float  # 場面の判定に使う L（ブレーキの遅れ。P の τ と同じ取り方）
    slope_max_kmhs: float  # 基準の傾きのしきい値
    stop_kmh: float  # 場面の車速の下限（含まない）
    creep_kmh: float  # 場面の車速の上限（含まない）
    intervals: list[HoldInterval]  # 走行前に求めた、残った区間（長さ ≥ min_length_s）
    min_length_s: float  # 区間の長さの下限 ＝ 2 ×（λ ＋ L）
    dropped_intervals: int  # 短くて外した区間の数
    step_s: float  # 区間を求めた刻み ＝ 走行の周期
    points: list[tuple[float, float]] | None  # 保持の開度の点（hold_ff_enabled で meta あり）
    offset_pct: float  # 保持の FF に足す量（正 ＝ ブレーキを深く）
    text: str  # 走行前の表示
    # 段11（案 A）: 保持の区間の直前の上り（hold_lead_in_enabled。off は空・None）
    lead_ins: list[HoldInterval] = field(default_factory=list)
    plant_c: float | None = None  # c ＝ K ÷ T [km/h/s per %]（meta hold_pi の K_kmh_per_pct・T_s）
    # 段13（案 B）: P の偏差の先読み（hold_accel_pred_enabled。off は False）
    accel_pred: bool = False
    tp_s: float = 0.0  # Tp ＝ L ＋ 窓 ÷ 2（meta hold_pi の L_s・decel_stop.slope_window_s）
    accel_window_s: float = 1.0  # 加速度を測る窓（decel_stop.slope_window_s）
    accel_band_kmhs: float = 0.0  # この大きさ以下の加速度は 0 とする（ramp_cruise_band_g の換算）
    # 2026-10-31 発進のブレーキの帯（案 B。launch_brake_band。off は空）: 上りと同じ FF で動かす区間
    launch_bands: list[HoldInterval] = field(default_factory=list)
    # 2026-11-03 案③（効いている開度を保つ。low_speed_keep_enabled。off は False）
    keep_enabled: bool = False
    keep_band: bool = False  # 発進のブレーキの帯（hold_scene ＝ 3）も ③ にする
    keep_window_s: float = 0.3  # 起点の実開度・加速度を平均する窓
    keep_top_kmh: float = 0.0  # V_top ＝ ③ をかける基準車速の上限（meta hold_pi の used の最大）


def make_hold_scene(
    cfg: ResearchConfig, ff: Any, mode: DrivingMode | None = None
) -> HoldSceneSetup | None:
    """保持の場面の設定を作る。hold_pi_enabled が false なら None。true で FF が表の候補でない・
    pkl に meta["hold_pi"] が無い・ブレーキの遅れが決まらないときは ConfigError
    （走行前に落とす）。場面の区間は走行前に基準全体から求める（下限 ＝ 2 ×（λ ＋ L）。
    λ・L は meta["hold_pi"] の lambda_s・L_s）。"""
    fm = cfg.forward_map
    if not fm.hold_pi_enabled:
        return None
    if mode is None:
        raise ConfigError("保持の場面の区間を求めるには走行モードが要ります")
    from src.robot.core.ff_model import STOP_SPEED_KMH  # noqa: PLC0415

    if not isinstance(ff, ForwardMapFeedforward):
        raise ConfigError("forward_map.hold_pi_enabled は表の候補（C7〜C15）だけで使えます")
    meta = ff.table.meta
    info = meta.get("hold_pi")
    if not info:
        # 段10-1 C: 手順2 が前の pkl からも引き継げなかったときは、保持の場面を使わずに走る
        say(
            "警告: 保持の場面の PI・発進のブレーキの帯は使いません（pkl の meta に hold_pi が"
            f"ありません。{cfg.feedforward.model_path}）"
        )
        return None
    lag = fm.brake_lag_s if fm.brake_lag_s is not None else meta.get("brake_lag_s")
    if lag is None or not float(lag) > 0.0:
        raise ConfigError(
            "保持の場面の L（ブレーキの遅れ）が決まりません: brake_lag_s が yaml にも pkl にもない"
        )
    try:
        kp, ki = float(info["kp_pct_per_kmh"]), float(info["ki_pct_per_kmh_s"])
    except (KeyError, TypeError, ValueError) as exc:
        raise ConfigError(f"meta['hold_pi'] に Kp・Ki がありません（{exc}）") from exc
    try:
        lam_s, pi_lag_s = float(info["lambda_s"]), float(info["L_s"])
    except (KeyError, TypeError, ValueError) as exc:
        raise ConfigError(f"meta['hold_pi'] に lambda_s・L_s がありません（{exc}）") from exc
    slope = slope_threshold_kmhs(cfg.learning.ramp_cruise_band_g)
    creep = cfg.feedforward.creep_speed_kmh
    lag = float(lag)
    step_s = cfg.control.loop_interval_s
    min_len = min_scene_length_s(lam_s, pi_lag_s)
    intervals, dropped = hold_scene_intervals(
        ReferenceSpeed(mode).at, mode.reference_speed[-1].time_s, step_s, lag,
        slope_max_kmhs=slope, stop_kmh=STOP_SPEED_KMH, creep_kmh=creep, min_length_s=min_len,
    )
    pi = HoldScenePI(
        kp=kp, ki=ki, dt_s=cfg.control.loop_interval_s,
        lo_pct=cfg.vehicle.min_brake_opening_pct, hi_pct=cfg.stop_brake_opening_pct,
        deadband_kmh=fm.hold_pi_deadband_kmh,
    )
    points = hold_opening_points(meta) if fm.hold_ff_enabled else None
    text = (
        f"PI あり・Kp {kp:.4f} %/(km/h)・Ki {ki:.4f} %/(km/h·s)・L {lag:g}s・"
        f"場面 ＝ 基準の傾き ≤ {slope:.3f} km/h/s かつ {STOP_SPEED_KMH:g} < 基準 < {creep:g} km/h・"
        f"指令は [{pi.lo_pct:g}, {pi.hi_pct:g}]%・積分の不感帯 {pi.deadband_kmh:g} km/h"
        f"\n    区間の長さの下限 {min_len:.2f}s（2 ×（λ {lam_s:g} ＋ L {pi_lag_s:g}））・"
        f"残った区間 {len(intervals)} 個・外した区間 {dropped} 個"
    )
    for iv in intervals:
        text += (f"\n    区間 開始 {iv.start_s:.2f}s・長さ {iv.length_s:.2f}s・"
                 f"車速 {iv.mean_kmh:.2f} km/h")
    if fm.hold_ff_enabled:
        if points is None:
            text += "\n    保持の FF: meta['hold_opening'] なし → 今の FF のまま"
        else:
            pts = "・".join(f"{v:g} km/h:{o:.2f}%" for v, o in points)
            text += f"\n    保持の FF: {pts}（足す量 {fm.hold_ff_offset_pct:+g}%）"
    lead_ins: list[HoldInterval] = []
    plant_c: float | None = None
    if fm.hold_lead_in_enabled:
        if not fm.hold_ff_enabled or points is None:
            raise ConfigError(
                "forward_map.hold_lead_in_enabled には hold_ff_enabled と"
                " pkl の meta hold_opening が要ります"
            )
        try:
            plant_k, plant_t = float(info["K_kmh_per_pct"]), float(info["T_s"])
        except (KeyError, TypeError, ValueError) as exc:
            raise ConfigError(
                "forward_map.hold_lead_in_enabled には meta['hold_pi'] の"
                f" K_kmh_per_pct・T_s が要ります（{exc}）"
            ) from exc
        if not (
            math.isfinite(plant_k) and math.isfinite(plant_t) and plant_k > 0.0 and plant_t > 0.0
        ):
            raise ConfigError(
                "meta['hold_pi'] の K_kmh_per_pct・T_s は正の有限の数が要ります"
                f"（K {plant_k}・T {plant_t}）"
            )
        plant_c = plant_k / plant_t
        lead_ins = hold_lead_in_intervals(
            ReferenceSpeed(mode).at, intervals, step_s, stop_kmh=STOP_SPEED_KMH, creep_kmh=creep,
        )
        total = sum(iv.length_s for iv in lead_ins)
        text += (f"\n    上り（段11）: {len(lead_ins)} 区間（合計 {total:g} s）・"
                 f"c ＝ K÷T ＝ {plant_c:.3f} km/h/s per %")
        for iv in lead_ins:
            text += (f"\n    上り 開始 {iv.start_s:.2f}s・長さ {iv.length_s:.2f}s・"
                     f"向かう先 {iv.mean_kmh:.2f} km/h")
    launch_bands: list[HoldInterval] = []
    if fm.launch_brake_band:
        band = launch_band_for(cfg, mode, ff.table)
        if band is None:  # 段10-1 C: meta が無いので帯を使わない（警告は launch_band_for が出した）
            text += "\n    発進のブレーキの帯: 使わない（pkl の meta に hold_opening なし）"
        else:
            launch_bands = band[1]
            if plant_c is None:  # 上り（hold_lead_in）が off のときも帯の FF に c が要る
                plant_c = float(info["K_kmh_per_pct"]) / float(info["T_s"])
            total_b = sum(iv.length_s for iv in launch_bands)
            text += (f"\n    発進のブレーキの帯（2026-10-31 案 B）: {len(launch_bands)} 区間"
                     f"（合計 {total_b:g} s）・hold_scene ＝ 3")
            for iv in launch_bands:
                text += (f"\n    帯 開始 {iv.start_s:.2f}s・長さ {iv.length_s:.2f}s・"
                         f"基準の平均 {iv.mean_kmh:.2f} km/h")
    # 2026-10-30 段14: λ＋L（1.09 s）では加速度の効き Kp×Tp×c ≒ 1.0 で、測りの遅れ
    # （窓の半分＋ブレーキの遅れ）に対して強すぎ、UDDS `133341` で 1.5 s 周期・
    # 合成 +0.3% `132812` で 2 s 周期の行き来が出た。Tp は加速度を測ってから効くまでの
    # 遅れ（L ＋ 窓 ÷ 2）にする
    tp_s = pi_lag_s + cfg.decel_stop.slope_window_s / 2.0
    if fm.hold_accel_pred_enabled:
        text += (f"\n    P の偏差の先読み（段13）: Tp ＝ L＋窓÷2 ＝ {tp_s:g} s・"
                 f"加速度の窓 {cfg.decel_stop.slope_window_s:g} s・帯 ±{slope:.3f} km/h/s")
    keep_top = 0.0
    if fm.low_speed_keep_enabled:
        try:
            keep_top = keep_top_kmh(meta)
        except ValueError as exc:
            raise ConfigError(f"forward_map.low_speed_keep_enabled: {exc}") from exc
        if plant_c is None:  # 上り・帯が off のときも ③ に c が要る
            try:
                plant_k, plant_t = float(info["K_kmh_per_pct"]), float(info["T_s"])
            except (KeyError, TypeError, ValueError) as exc:
                raise ConfigError(
                    "forward_map.low_speed_keep_enabled には meta['hold_pi'] の"
                    f" K_kmh_per_pct・T_s が要ります（{exc}）"
                ) from exc
            if not (
                math.isfinite(plant_k) and math.isfinite(plant_t)
                and plant_k > 0.0 and plant_t > 0.0
            ):
                raise ConfigError(
                    "meta['hold_pi'] の K_kmh_per_pct・T_s は正の有限の数が要ります"
                    f"（K {plant_k}・T {plant_t}）"
                )
            plant_c = plant_k / plant_t
        text += (f"\n    低速の開度を保つ（案③）: V_top ＝ {keep_top:.2f} km/h・"
                 f"c ＝ {plant_c:.3f} km/h/s per %・L ＝ {lag:g} s・"
                 f"窓 {fm.low_speed_keep_window_s:g} s・"
                 f"基準の加速度 ≤ +{slope:.3f} km/h/s・発進の帯 "
                 f"{'あり' if fm.low_speed_keep_band else 'なし'}")
    return HoldSceneSetup(
        pi=pi, lag_s=lag, slope_max_kmhs=slope, stop_kmh=STOP_SPEED_KMH, creep_kmh=creep,
        intervals=intervals, min_length_s=min_len, dropped_intervals=dropped, step_s=step_s,
        points=points, offset_pct=fm.hold_ff_offset_pct, text=text,
        lead_ins=lead_ins, plant_c=plant_c, launch_bands=launch_bands,
        accel_pred=fm.hold_accel_pred_enabled, tp_s=tp_s,
        accel_window_s=cfg.decel_stop.slope_window_s, accel_band_kmhs=slope,
        keep_enabled=fm.low_speed_keep_enabled, keep_band=fm.low_speed_keep_band,
        keep_window_s=fm.low_speed_keep_window_s, keep_top_kmh=keep_top,
    )


def band_cap_of(cfg: ResearchConfig, ff: Any) -> tuple[float | None, float, str]:
    """段6 P1: (cap [%]・帯の車速の上限 [km/h]・設定の表示文)。cap は pkl meta の launch_u_step_pct
    （手順2 が動き出す開度を探した刻み）。off・meta に刻みが無いときの cap は None（働かない）。"""
    meta = getattr(getattr(ff, "table", None), "meta", None) or {}
    top = float(meta.get("stop_max_speed_kmh") or 7.5)
    if not cfg.forward_map.fb_breakaway_band_cap:
        return None, top, "なし"
    step = meta.get("launch_u_step_pct")
    if step is None or float(step) <= 0.0:
        return None, top, "あり（設定）だが働かない: pkl の meta に launch_u_step_pct が無い"
    return float(step), top, f"あり・|P| ≦ {float(step):g}%（車速 {top:g} km/h 未満）"


def _prepare_forward_map_plan(
    cfg: ResearchConfig, mode: DrivingMode, ff: ForwardMapFeedforward
) -> Any:
    """C7・C8: 基準車速から開度の列を作り、中身を表示する（走行前チェックより前。HW 不使用）。"""
    ff_cfg, fm = cfg.feedforward, cfg.forward_map
    ref_at, duration_s, plan_kwargs = forward_map_plan_args(
        cfg, mode, stop_end=isinstance(ff, StopEndFeedforward), table=ff.table
    )
    plan = ff.build_plan(ref_at, duration_s, **plan_kwargs)
    target_ref = make_target_reference(
        mode, ff_cfg.ref_smooth_sigma_s, ff_cfg.ref_smooth_max_kmh,
        ff_cfg.ref_smooth_brake_from_kmhs, ff_cfg.ref_smooth_brake_to_kmhs,
        ff_cfg.ref_smooth_brake_side)
    meta = ff.table.meta
    # 使った遅れ（None なら fwd_plan と同じく pkl の meta の値）
    lag_a = fm.accel_lag_s if fm.accel_lag_s is not None else meta.get("accel_lag_s")
    lag_b = fm.brake_lag_s if fm.brake_lag_s is not None else meta.get("brake_lag_s")
    say(f"FF 候補: {ff.candidate}（順モデルの表）　表: {ff_cfg.model_path}")
    say("  " + ref_smooth_text(
        ff_cfg.ref_smooth_sigma_s, ff_cfg.ref_smooth_max_kmh,
        ff_cfg.ref_smooth_brake_from_kmhs, ff_cfg.ref_smooth_brake_to_kmhs,
        ff_cfg.ref_smooth_brake_side))
    say(fel_text(cfg, ff.table))
    say(f"  遅れ アクセル {lag_a}s / ブレーキ {lag_b}s・惰行の帯 ±{fm.coast_band_kmhs:g} km/h/s・"
        f"窓 {fm.need_window_s:g}s")
    say(f"  低速の表の引き方（段5-2）: 設定 {fm.low_speed_side_rule}・計画に使った規則 "
        f"{plan.side_rule}（pedal・dir でも表が発進側・停止側の両方を持たなければ legacy）")
    say("  発進の途中は FB もブレーキを深くしない（段6 C）: "
        f"{'あり' if fm.launch_midway_fb_no_deeper else 'なし'}")
    say(f"  ペダルの動き方（段10-1・11-3）: {pedal_track_source(meta)}・"
        f"{plan_kwargs['pedal_track']}")
    say(f"  切り替えの先読み（段5-5c）: {'あり' if fm.switch_lead_enabled else 'なし'}")
    say(f"  発進のブレーキを基準の動き出しに合わせて離す（段7-b）: "
        f"{'あり' if fm.launch_release_ramp else 'なし'}")
    if fm.stop_tail_ramp_enabled:
        tail = plan.stop_tail_stats
        bk_tail = cfg.vehicle.min_brake_opening_pct + abs(
            float(meta.get("launch_breakaway_u_pct") or 0.0)
        )
        say(f"  停車前の踏み増し（2026-11-03）: しきい値 {fm.stop_tail_kmh:g} km/h・"
            f"L ＝ ブレーキの遅れ {lag_b:.3f}s・停車の長さの境目 {fm.launch_short_stop_s:g}s・"
            f"停車保持 {cfg.stop_brake_opening_pct:.2f}%・動き出す開度 bk ＝ min ＋ "
            f"|meta launch_breakaway_u_pct| ＝ {bk_tail:.3f}%・"
            f"{'統計なし' if tail is None else tail.summary()}")
    else:
        say("  停車前の踏み増し（2026-11-03）: なし")
    if fm.stop_approach_no_release:
        keep = plan.stop_keep_stats
        say(f"  停車へ向かう所のブレーキを戻さない（2026-11-04）: L 先の基準 ≤ "
            f"{fm.stop_approach_no_release_kmh:g} km/h・遅すぎで戻す境目 "
            f"−{fm.stop_approach_release_dev_kmh:g} km/h・"
            f"{'統計なし' if keep is None else keep.summary()}・"
            f"クリープと比べる: {'あり' if fm.stop_approach_creep_gate else 'なし'}"
            + (f"・外した行数 {keep.gated_out_rows}"
               if keep is not None and fm.stop_approach_creep_gate else ""))
        step = step_release_setup(cfg, ff.table)  # on で meta に効きが無ければ ConfigError
        if step is None:
            say("  遅すぎのとき少しずつ戻す（2026-11-05）: なし")
        else:
            say(f"  遅すぎのとき少しずつ戻す（2026-11-05）: 戻す側の効き {step[0]:.2f} km/h/s/%・"
                f"L {step[1]:.3f}s・待つ {step[2]} 周期・"
                f"戻す下限（動き出す開度）{step[3]:.2f}%・"
                f"戻す境目 −{fm.stop_approach_release_dev_kmh:g} km/h（L 先の見込み）・"
                "傾きは 0.2 s の差分")
    else:
        say("  停車へ向かう所のブレーキを戻さない（2026-11-04）: なし")
    lbs = launch_band_step_setup(cfg, ff.table) if isinstance(ff, ForwardMapFeedforward) else None
    if lbs is None:
        say("  発進の帯の FB（2026-11-06）: なし")
    else:
        say(f"  発進の帯の FB（2026-11-06。FF からの上乗せ）: 効き {lbs[0]:.2f} km/h/s/%・"
            f"上限 {lbs[3]:.3f}%・待ち {lbs[2]} 周期・境目 ±{DEV_BAND_KMH:g}")
    if fm.launch_breakaway_observed:
        say("  発進ごとにその場で動き出す開度を測って保つ（2026-11-07 段16 型 A）: あり・"
            f"動いたとみなす車速 > {LAUNCH_OBS_MOVE_KMH:g} km/h（基準が停車速度以下のまま）・"
            "測れた発進は帯の踏み増しの上限だけ u_obs（2026-11-08 段20。深くはしない）。"
            "測れなければ pkl の上限")
    else:
        say("  発進ごとにその場で動き出す開度を測って保つ（2026-11-07 段16 型 A）: なし")
    if fm.launch_band_late_release:
        say("  帯の終わりの離しをアクセルまでの空きの分だけ遅くする（2026-11-08 段20 B-1）: "
            f"あり・戻る周期 R は走行中に測る（実開度 ≦ min ＋ {INTERLOCK_TOL_PCT:g}%）・"
            "伸ばす周期 s ＝ max(G − (R_max ＋ 1), 0)・最初の帯の発進は s ＝ 0")
    else:
        say("  帯の終わりの離しをアクセルまでの空きの分だけ遅くする（2026-11-08 段20 B-1）: なし")
    if isinstance(ff, ForwardMapFeedforward):
        say(f"  動き出したら離しを止めて待つ（段8-a）: {make_launch_hold(cfg, ff, plan)[1]}")
    say("  P・惰行の補助の表から A2 を外す（段8-b）: "
        f"{'あり' if fm.fb_no_breakaway_floor else 'なし'}")
    say("  基準 0 の行は FB もブレーキを深くしない（段3 P3）: "
        f"{'あり' if fm.fb_no_deeper_at_ref_zero else 'なし'}")
    hold_setup = make_hold_scene(cfg, ff, mode)  # hold_pi_enabled で meta が無ければ ConfigError
    say(f"  保持の場面の PI（2026-10-30 段4）: {'なし' if hold_setup is None else hold_setup.text}")
    say(f"  動き出す開度の帯の P を刻みに抑える（段6 P1）: {band_cap_of(cfg, ff)[2]}")
    say("  停C の区間のブレーキ指令を浅くしない（段7 P2）: "
        f"{'あり' if fm.stop_end_brake_monotone else 'なし'}")
    say(f"  すき間で失う分の補償（段7-c）: {'あり' if fm.switch_gap_compensate else 'なし'}")
    say("  すき間を前後の損の合計が最小で取る（段9-b）: "
        f"{'あり' if fm.switch_gap_min_loss else 'なし'}")
    say("  すき間をペダルの実際の位置で置く（案 R。段10-2）: "
        f"{'あり' if fm.switch_gap_rule else 'なし'}")
    say("  すき間を予測した最大偏差の最小で取る（案 C。段10-3）: "
        f"{f'あり（窓 {fm.switch_gap_peak_window_s} 秒）' if fm.switch_gap_min_peak else 'なし'}")
    say("  R の山の戻し始めを基準の頂点の手前から探す（段11-4）: "
        f"{'あり' if fm.switch_gap_peak_from_corner else 'なし（固定 2 秒）'}")
    say("  R の山の採点で戻す前の水準のずれを数えず遅れのぶれを見込む（段12）: "
        f"{'あり' if fm.switch_gap_peak_robust else 'なし'}")
    say("  R の谷の上乗せを変わり目の直前から数え遅れのぶれを見込んで選ぶ（段12 谷）: "
        f"{'あり' if fm.switch_gap_valley_robust else 'なし'}")
    say("  R の山・谷ごとに「R のまま」と「後ろで取る」を予測の偏差で選ぶ（段11-5）: "
        f"{f'あり（窓 {fm.switch_gap_peak_window_s} 秒）' if fm.switch_gap_choose else 'なし'}")
    say("  すき間の処理の予測で低速の行を発進側・停止側の表で引く（段13）: "
        f"{'あり' if fm.predict_low_speed_sides else 'なし'}")
    say("  予測で両ペダル min・低速の行をクリープの曲線で引く（段14 L1）: "
        f"{'あり' if fm.predict_creep_curve else 'なし'}")
    ls = getattr(plan, "launch_shift", None)
    say("  発進の並びを予測した偏差が最小になるよう後ろへずらす（段13）: "
        f"{'あり' if fm.launch_shift_choose else 'なし'}"
        + (f"（発進のずらし: {ls.summary()}）" if ls is not None else ""))
    say("  発進のずらしの δ の選び方（2026-11-06 段4）: "
        f"{'中の遅れだけ' if fm.launch_shift_center_lag else '遅れ ±1 行の最悪'}")
    if fm.launch_band_shift:
        bs = ls.band_summary() if ls is not None else ""
        say("  帯の発進のずらし（2026-11-07 段16 B-2）: あり・"
            f"{bs or '帯の発進なし'}（帯の終わりから後ろを δ 行ずらし、予測は車速 ＝ 基準から）")
    else:
        say("  帯の発進のずらし（2026-11-07 段16 B-2）: なし")
    say(
        "  アクセルの戻しの層を学習の範囲の中だけで使う（段9-c）: "
        f"{'あり' if fm.accel_release_in_range_only else 'なし'}"
    )
    say(f"  戻しの表を使う基準車速の下限（段5-3）: {fm.release_table_min_kmh:g} km/h"
        "（0 ＝ 全部の車速で使う）")
    say("  表の境目の段差（2026-11-02 段1）: "
        f"side_table_taper ＝ {'あり' if fm.side_table_taper else 'なし'}・"
        f"low_speed_release_anchor ＝ {fm.low_speed_release_anchor}・"
        f"low_speed_switch_ramp ＝ {'あり' if fm.low_speed_switch_ramp else 'なし'}")
    if isinstance(ff, DeviationForwardFeedforward):
        # 2026-10-17 段2p: τ ＝ c × 上の遅れ（yaml の上書き、なければ pkl の meta）。
        # どちらにも無いペダルは None で、fwd_plan の既定値には落とさない（上乗せしない）
        ff.set_deviation(
            c=fm.deviation_c, row=fm.deviation_row,
            lag_accel_s=None if lag_a is None else float(lag_a),
            lag_brake_s=None if lag_b is None else float(lag_b),
        )
        say(f"  C10（偏差の上乗せ）: {c10_settings_text(ff, fm)}")
        say(f"  C10 の遊びの下限（2026-11-08 段1）: {play_floor_text(fm)}")
        say(f"  反対のペダルへ移る（2026-11-30 段3）: {cross_pedal_text(fm)}")
        say(
            "  C10 の表の端の先を比例で深く踏む（2026-12-01 6f）: "
            f"{'あり' if fm.c10_extrapolate_table_edge else 'なし'}"
        )
    if isinstance(ff, DisturbanceObserverFeedforward):
        # 2026-10-18 段2q: Tq ＝ dob_tq_coef × 上の遅れ（C10 の τ と同じ元）。
        # どちらにも無いペダルは None で、そのペダルは DOB を使わない
        ff.set_dob(
            tq_coef=fm.dob_tq_coef,
            lag_accel_s=None if lag_a is None else float(lag_a),
            lag_brake_s=None if lag_b is None else float(lag_b),
            fast_enabled=fm.dob_fast_enabled, fast_tq_coef=fm.dob_fast_tq_coef,
            fast_need_kmhs=fm.dob_fast_need_kmhs,
        )
        say(f"  C11（DOB）: {dob_settings_text(ff)}")
        say(f"  低速の DOB・停C の τ（段6-2）: {dob_low_speed_text(fm)}")
        say(f"  C10 の偏差の積分 I（段6d）: {c10_integral_text(fm)}")
        say(f"  C10 の P（20261109 段2・4）: {c10_small_dev_text(fm)}")
        _lag_a = (
            ff.tau_accel_s / ff.deviation_c
            if ff.tau_accel_s is not None and ff.deviation_c > 0.0 else None
        )
        say("  C10 の P の局所の効き（20261109 段9・段10c）: "
            f"{c10_p_local_gain_text(fm, ff.table.meta, _lag_a, ff.deviation_c)}")
        say(f"  C10 の P の遅れ（PDCA-8-3）: {c10_p_lag_text(fm)}")
        say(f"  FF のアクセルの速い成分を割る（PDCA-2）: {ff_hf_div_text(fm, ff.table.meta)}")
    if isinstance(ff, CoastAssistFeedforward):
        # 2026-10-18 段2r: 惰行の補助。保持時間 ＝ 係数 × (遅れ ＋ 効き始めまでの戻り時間)
        ff.set_coast(
            on_kmh=fm.coast_on_kmh, off_kmh=fm.coast_off_kmh, hold_coef=fm.coast_hold_coef
        )
        say(f"  C12（惰行の補助）: {coast_settings_of(ff, cfg)}")
        say(f"  C12 の作り変え handover（2026-11-08 段2・3）: {coast_handover_text(fm)}")
    if isinstance(ff, PredictorFeedforward):
        # 2026-10-19 段2u: 遅れの予測器 ＋ 車速のフィルタ。Q は pkl の meta、R は最初の停車保持で
        # 決まる（走り出してから）ので、ここでは yaml の値だけ表示する
        ff.set_predictor(
            enabled=fm.predictor_enabled, q=fm.speed_filter_q, r=fm.speed_filter_r,
            r_floor=fm.speed_filter_r_floor, accel_sigma=fm.speed_filter_accel_sigma,
        )
        say(f"  C13（予測器・車速のフィルタ）: {predictor_config_text(ff)}")
    if isinstance(ff, CreepFloorFeedforward):
        # 2026-10-19 段3a: 停車の最後のブレーキの下限。値は pkl の meta（手順2 の測定）から
        ff.set_creep_floor(lead_s=fm.creep_floor_lead_s)
        cf_text = make_creep_floor(ff, cfg, mode).settings_text()
        say(f"  C14（停車の最後のブレーキの下限）: {cf_text}")
    if isinstance(ff, StopEndFeedforward):
        # 2026-10-20 段4-2: 停A（停車保持を早める）・停C（停車まぎわの P）。値は pkl の meta から
        ff.set_stop_end(
            lead_enabled=fm.stop_lead_enabled, p_enabled=fm.stop_end_p_enabled,
            lead_s=fm.creep_floor_lead_s,
        )
        lead_rows = 0 if plan.stop_lead is None else int(plan.stop_lead.sum())
        say(f"  C15 停A（停車保持をブレーキの遅れ {float(lag_b or 0.0):.3f}s 早める）: "
            f"{'有効' if fm.stop_lead_enabled else '無効'}・早めた行 {lead_rows} 行"
            f"（{lead_rows * plan.period_s:.1f}s）")
        se_text = make_stop_end(ff, cfg, mode).settings_text()
        say(f"  C15 停C（停車まぎわの P）: "
            f"{'有効' if fm.stop_end_p_enabled else '無効'}・{se_text}")
        if fm.stop_end_accel_pred_enabled:
            tp_pred = stop_end_pred_tp_s(cfg, ff)
            say("  C15 停C の P の偏差の先読み（段3）: "
                + ("Tp が決まらず先読みなし" if tp_pred is None else
                   f"先読み Tp ＝ L＋窓÷2 ＝ {tp_pred:g} s・加速度の窓 "
                   f"{cfg.decel_stop.slope_window_s:g} s"))
    sec = plan.pedal_seconds()
    say(f"  範囲外を引いた秒数 {plan.out_of_range_s():.1f}s・穴埋めを引いた秒数 "
        f"{plan.filled_s():.1f}s")
    say("  " + "・".join(f"{name} {s:.1f}s" for name, s in sec.items())
        + f"・ペダル切替 {plan.pedal_switches()} 回")
    if plan.preposition is not None:
        say(f"  先置き（効き始め−{fm.preposition_margin_pct:g}% を踏み出しの"
            f"{fm.preposition_lead_s:g}s 前から）: {plan.preposition.summary()}")
    else:
        say("  先置き: なし（forward_map.preposition_enabled: false）")
    if plan.return_gap is not None:
        say(f"  切り替えのすき間（戻る時間 T 以上に）: {plan.return_gap.summary()}")
        if plan.return_gap.defaults_used:
            say("  注: pkl に戻る時間の測定値が無いので仮値（遅れ 0.15s・50%/s）で待つ。"
                "手順2 の再学習（--retrain）で測定値が入る")
    mismatches = []
    # 2026-10-08 段2l-6: pkl の meta のキー名は accel_deadband_pct・brake_deadband_pct のまま、
    # 値は u の原点（vehicle.min_*_opening_pct）
    for label, key, cfg_val in (
        ("アクセル", "accel_deadband_pct", cfg.vehicle.min_accel_opening_pct),
        ("ブレーキ", "brake_deadband_pct", cfg.vehicle.min_brake_opening_pct),
    ):
        table_val = meta.get(key)
        if table_val is not None and abs(float(table_val) - cfg_val) > 0.01:
            mismatches.append(f"{label} pkl {float(table_val):.2f} / 設定 {cfg_val:.2f}")
    if mismatches:
        # 2026-10-08 段2l-7: 表は u（開度 − min）で持ち、走行時に設定の min ＋ u へ戻すので、
        # min が違っても警告ではなくお知らせにする（取り付け直し後も手順2 をやり直さない運用）
        say(f"  お知らせ: u の原点（min）が表を作ったときと違います（{'、'.join(mismatches)}）。"
            "表は u（開度 − min）で持つので、そのまま使います。"
            "動きの比率が変わる付け直しをした場合は手順2 をやり直してください")
    say(f"  待機位置（min） アクセル {cfg.vehicle.min_accel_opening_pct:.2f}% / "
        f"ブレーキ {cfg.vehicle.min_brake_opening_pct:.2f}%・"
        f"停車保持 {cfg.stop_brake_opening_pct:.2f}%（min ＋ {ff_cfg.stop_brake_offset_pct:.2f}%）")
    return target_ref


async def prepare_mode_drive(cfg: ResearchConfig, mode_name: str) -> ModeDriveSetup:
    say(f"走行モードを読み込みます: {mode_name!r}（{resolve_database_url(cfg)}）")
    mode = await load_mode(cfg, mode_name)
    return prepare_mode_drive_from(cfg, mode)


def prepare_mode_drive_from(cfg: ResearchConfig, mode: DrivingMode) -> ModeDriveSetup:
    """DB を引かずに、渡された DrivingMode で走行の準備（FF モデルの読み込みと開度の列）をする。

    2026-10-19 段2s-2b: FEL の学習用パターン（fel_pattern.py が作る DrivingMode）を同じ流れで
    走るために `prepare_mode_drive` から切り出した。
    """
    say(f"  {len(mode.reference_speed)} 点・{mode.total_duration:.0f}s・"
        f"最高 {mode.max_speed:.1f} km/h")
    if mode.max_speed > cfg.vehicle.max_speed_kmh:
        raise ConfigError(
            f"モードの最高速 {mode.max_speed:.1f} km/h が vehicle.max_speed_kmh "
            f"{cfg.vehicle.max_speed_kmh:.1f} を超えています"
        )
    ff = load_feedforward(cfg)
    ff_cfg = cfg.feedforward
    ft = cfg.features
    if ff_cfg.ref_smooth_sigma_s > 0.0 and not isinstance(ff, ForwardMapFeedforward):
        say(f"  注: feedforward.ref_smooth_sigma_s={ff_cfg.ref_smooth_sigma_s:g} は表の候補"
            "（C7〜C15）だけに効きます。この候補では基準をぼかしません")
    if isinstance(ff, ForwardMapFeedforward):
        target_ref = _prepare_forward_map_plan(cfg, mode, ff)
        return ModeDriveSetup(mode=mode, ff=ff, target_ref=target_ref)
    if ff.is_pedal_separated:
        # 手順6: アクセル・ブレーキが別々のホライズンを選んだ pkl（horizon_search）
        say(f"FF 候補: {ff.candidate}　モデル: {ff_cfg.model_path}")
        say(f"  先読み アクセル {list(ff.accel_spec.lookahead_horizons_s)}s / "
            f"ブレーキ {list(ff.brake_spec.lookahead_horizons_s)}s・"
            f"停車保持/ブレーキ下限 {ff.stop_horizon_s:g}s 先")
        say(f"  過去 アクセル {list(ff.accel_spec.past_horizons_s)}s / "
            f"ブレーキ {list(ff.brake_spec.past_horizons_s)}s")
        # horizon_search が選ぶのは先読み・過去だけなので、それ以外（レジーム・停車保持の
        # ホライズン・past_as_delta・v0_sq・交互作用項）だけ設定と食い違いが無いか見る
        mismatches = []
        if ff.spec.regime_horizon_s != ft.h1_s:
            mismatches.append(
                f"h1_s（レジーム）: pkl {ff.spec.regime_horizon_s:g} / 設定 {ft.h1_s:g}"
            )
        if ff.stop_horizon_s != ft.h0_s:
            mismatches.append(f"h0_s（停車保持）: pkl {ff.stop_horizon_s:g} / 設定 {ft.h0_s:g}")
        if ff.spec.past_as_delta != ft.past_as_delta:
            mismatches.append("past_as_delta")
        if ff.spec.include_v0_sq != ft.use_v0_sq:
            mismatches.append("use_v0_sq")
        if ff.spec.include_dv_regime_x_v0 != ft.use_dv1_x_v0:
            mismatches.append("use_dv1_x_v0")
        if mismatches:
            say(f"  ⚠ 設定 features と pkl が食い違っています（{'、'.join(mismatches)}）。"
                "設定を変えたなら手順2（学習）をやり直してください（走行は pkl のまま続けます）")
    else:
        say(f"FF 候補: {ff.candidate}　モデル: {ff_cfg.model_path}"
            f"（先読み {list(ff.horizons)}s・過去 {list(ff.past_horizons)}s）")
        say(f"  特徴量（pkl）: {ff.spec.feature_names()}")
        if ff.spec != ft.to_feature_spec():
            say("  ⚠ 設定 features の特徴量と pkl の特徴量が違います。設定を変えたなら"
                "手順2（学習）をやり直してください（走行は pkl の特徴量で続けます）")
    say(f"  待機位置（min） アクセル {cfg.vehicle.min_accel_opening_pct:.2f}% / "
        f"ブレーキ {cfg.vehicle.min_brake_opening_pct:.2f}%・"
        f"停車保持 {cfg.stop_brake_opening_pct:.2f}%（min ＋ {ff_cfg.stop_brake_offset_pct:.2f}%）")
    return ModeDriveSetup(mode=mode, ff=ff)


# ─────────────────────────────────────────────────────────────────────
# 部品
# ─────────────────────────────────────────────────────────────────────


class ReferenceSpeed:
    """基準車速の線形補間（本番 DriveLoop._ref_speed_at と同じ。範囲外は端点値）。"""

    def __init__(self, mode: DrivingMode) -> None:
        self._times = [p.time_s for p in mode.reference_speed]
        self._speeds = [p.speed_kmh for p in mode.reference_speed]

    def at(self, t_s: float) -> float:
        times, speeds = self._times, self._speeds
        if not times:
            return 0.0
        if t_s <= times[0]:
            return speeds[0]
        if t_s >= times[-1]:
            return speeds[-1]
        i = bisect.bisect_right(times, t_s) - 1
        dt = times[i + 1] - times[i]
        if dt <= 0.0:
            return speeds[i + 1]
        return speeds[i] + (t_s - times[i]) / dt * (speeds[i + 1] - speeds[i])

    def at_many(self, t_s: np.ndarray) -> np.ndarray:
        """時刻の配列 t_s の基準車速（各要素は `at` と == で同じ。端・dt<=0 の扱いも同じ）。
        2026-12-01 段3: 計画の作成で 1 点ずつ引いていたのをまとめる。"""
        t = np.asarray(t_s, dtype=float)
        if not self._times:
            return np.zeros(t.shape)
        ts = np.asarray(self._times, dtype=float)
        sp = np.asarray(self._speeds, dtype=float)
        out = np.empty(t.shape)
        lo = t <= ts[0]
        hi = ~lo & (t >= ts[-1])
        mid = ~(lo | hi)
        out[lo] = sp[0]
        out[hi] = sp[-1]
        tm = t[mid]
        i = np.searchsorted(ts, tm, side="right") - 1
        dt = ts[i + 1] - ts[i]
        ok = dt > 0.0
        interp = sp[i] + (tm - ts[i]) / np.where(ok, dt, 1.0) * (sp[i + 1] - sp[i])
        out[mid] = np.where(ok, interp, sp[i + 1])
        return out


def ref_smooth_text(
    sigma_s: float, max_kmh: float = 0.0, brake_from_kmhs: float = 0.0, brake_to_kmhs: float = 0.0,
    brake_side: str = "both",
) -> str:
    """基準のぼかし（feedforward.ref_smooth_sigma_s）の 1 行表示（走行前の表示・レポート 5 章）。"""
    if sigma_s <= 0.0:
        return "基準のぼかし: なし（σ=0。目標も元の基準）"
    cap = f"・元の基準とのずれは ±{max_kmh:g} km/h まで" if max_kmh > 0.0 else ""
    if brake_from_kmhs > 0.0:
        part = "基準より上に出る分だけ" if brake_side == "upper" else ""
        cap += f"・減速 {brake_from_kmhs:g}〜{brake_to_kmhs:g} km/h/s より強い所は{part}ぼかさない"
    return (f"基準のぼかし: σ={sigma_s:g}s のガウス{cap}（開度の列・C10 の P・DOB の表の行・"
            "C12 の惰行の補助・C13 の予測の偏差の目標だけ。KPI・偏差の記録・停車の判定・"
            "ガバナー・安全網・調停は元の基準）")


class SmoothedReference:
    """基準車速をガウス（標準偏差 σ 秒）で畳み込んだ「目標の基準」（2026-10-19 段3・G6）。

    左右対称なので遅れを足さない。走行前に 0.01s 刻みで全体を作り、`at` は線形補間で引く。
    停車の扱い: 元の基準が 0 の区間（停車）では、ぼかした基準も元の基準（0）に戻す。そうしないと
    停車の手前で基準が 0 より大きいまま長く残り、停車の始まり・終わりがずれて見える。
    戻した端では、ぼかした値との間に最大 約 0.4σ × 傾き の段差が出る（σ 0.5s・傾き 1.5 km/h/s
    で 0.3 km/h 程度。停車の中は停車保持の行なので目標としては使わない）。
    範囲外は元の基準と同じく端点値。
    """

    GRID_S = 0.01  # 畳み込みの刻み [s]
    KERNEL_SPAN_SIGMA = 4.0  # カーネルの半幅 [σ]
    ZERO_KMH = 1e-6  # 元の基準がこれ以下の時刻は停車（0）として戻す

    def __init__(
        self, mode: DrivingMode, sigma_s: float, max_offset_kmh: float = 0.0,
        brake_from_kmhs: float = 0.0, brake_to_kmhs: float = 0.0, brake_side: str = "both",
    ) -> None:
        if sigma_s <= 0.0:
            raise ValueError("sigma_s は正値（0 ならぼかさない = ReferenceSpeed を使う）")
        self.sigma_s = sigma_s
        times = np.array([p.time_s for p in mode.reference_speed], dtype=float)
        speeds = np.array([p.speed_kmh for p in mode.reference_speed], dtype=float)
        half = int(math.ceil(self.KERNEL_SPAN_SIGMA * sigma_s / self.GRID_S))
        n = int(round((times[-1] - times[0]) / self.GRID_S)) + 1
        grid = times[0] + (np.arange(n + 2 * half) - half) * self.GRID_S
        orig = np.interp(grid, times, speeds)  # 範囲外は端点値（ReferenceSpeed と同じ）
        x = np.arange(-half, half + 1) * self.GRID_S
        kernel = np.exp(-0.5 * (x / sigma_s) ** 2)
        kernel /= kernel.sum()
        blurred = np.convolve(orig, kernel, mode="valid")  # 長さ n（grid[half:-half] の位置）
        inner = grid[half:half + n]
        orig_inner = orig[half:half + n]
        self._grid = inner
        if max_offset_kmh > 0.0:  # 2026-11-11 PDCA-3: 元の基準とのずれに上限（0 ＝ なし）
            blurred = orig_inner + np.clip(blurred - orig_inner, -max_offset_kmh, max_offset_kmh)
        if brake_from_kmhs > 0.0:
            # 2026-11-11 PDCA-4: 基準の減速が強い所はぼかさない。
            # 加速度は元の基準の傾きを同じ σ でぼかしたもの。
            # w = 1（ぼかす）: a ≥ −from、w = 0（元のまま）: a ≤ −to、間は直線
            accel = np.convolve(np.gradient(orig, self.GRID_S), kernel, mode="valid")
            w = np.clip((accel + brake_to_kmhs) / (brake_to_kmhs - brake_from_kmhs), 0.0, 1.0)
            offset = blurred - orig_inner
            if brake_side == "upper":  # 2026-11-11 PDCA-5: 上に出る分だけ止める（下は残す）
                blurred = orig_inner + np.where(offset > 0.0, w * offset, offset)
            else:
                blurred = orig_inner + w * offset
        self._vals = np.where(orig_inner <= self.ZERO_KMH, orig_inner, blurred)

    def at(self, t_s: float) -> float:
        return float(np.interp(t_s, self._grid, self._vals))

    def at_many(self, t_s: np.ndarray) -> np.ndarray:
        """時刻の配列の目標の基準（各要素は `at` と == で同じ）。"""
        return np.interp(np.asarray(t_s, dtype=float), self._grid, self._vals)


def make_target_reference(
    mode: DrivingMode, sigma_s: float, max_offset_kmh: float = 0.0,
    brake_from_kmhs: float = 0.0, brake_to_kmhs: float = 0.0, brake_side: str = "both",
) -> ReferenceSpeed | SmoothedReference:
    """目標側の基準。σ が 0 以下なら元の基準（ReferenceSpeed）をそのまま返す（今と完全に同じ）。

    max_offset_kmh > 0 なら、ぼかした基準と元の基準のずれをその幅に切る（0 ＝ 上限なし）。
    brake_from_kmhs > 0 なら、基準の減速が from〜to km/h/s より強い所はぼかさない。
    """
    if sigma_s <= 0.0:
        return ReferenceSpeed(mode)
    return SmoothedReference(
        mode, sigma_s, max_offset_kmh, brake_from_kmhs, brake_to_kmhs, brake_side)


class ActualSpeedHistory:
    """実測車速の履歴（V2: C5 用）。`record` で追記し、`at` で線形補間する。

    過去ホライズンぶんだけ保持すればよいので、それより古い点は捨てる。履歴が浅い
    （走行開始直後）ときは直近値でフォールバックする（実測 ≈ 基準として実害は小さい）。
    """

    def __init__(self, max_span_s: float) -> None:
        self._max_span_s = max_span_s
        self._points: deque[tuple[float, float]] = deque()

    def record(self, t: float, speed: float) -> None:
        self._points.append((t, speed))
        while len(self._points) >= 2 and t - self._points[0][0] > self._max_span_s:
            self._points.popleft()

    def at(self, t: float) -> float:
        pts = self._points
        if not pts:
            return 0.0
        if t <= pts[0][0]:
            return pts[0][1]
        if t >= pts[-1][0]:
            return pts[-1][1]
        prev = pts[0]
        for point in pts:
            t1, v1 = point
            t0, v0 = prev
            if t0 <= t <= t1:
                return v1 if t1 <= t0 else v0 + (t - t0) / (t1 - t0) * (v1 - v0)
            prev = point
        return pts[-1][1]


def standby_openings(cfg: ResearchConfig) -> tuple[float, float]:
    """使っていないペダルの待機開度 (アクセル, ブレーキ) [%]。無効なら (0, 0)。

    2026-10-08 段2l-6（ProblemReport_20261001）: 「不感帯 − standby_margin_pct」をやめ、
    ペダルに触れた位置 vehicle.min_*_opening_pct そのものにした。
    """
    if not cfg.mode_drive.pedal_standby:
        return 0.0, 0.0
    v = cfg.vehicle
    return v.min_accel_opening_pct, v.min_brake_opening_pct


def standby_label(cfg: ResearchConfig) -> str:
    """表示・レポート用の待機位置の説明。"""
    if not cfg.mode_drive.pedal_standby:
        return "なし（0%）"
    accel, brake = standby_openings(cfg)
    return f"{accel:.2f}% / {brake:.2f}%（触れた位置 min）"


def controller_text(cfg: ResearchConfig) -> str:
    """表示・レポート用の制御構成の説明（設定から作る。2026-11-03）。

    FF の候補（feedforward.candidate）が持つ FB（C10 の P・I、DOB、惰行の補助、予測器 …）を、
    走行中に実際に作られる条件（isinstance。run_mode_drive が c10_settings などを None にする
    のと同じ）で並べる。
    """
    cand = cfg.feedforward.candidate
    cls = CANDIDATE_CLASSES.get(cand)
    parts: list[str] = []
    if cls is not None:
        if issubclass(cls, DeviationForwardFeedforward):
            parts.append("C10（偏差の P・I）")
        if issubclass(cls, DisturbanceObserverFeedforward):
            parts.append("DOB")
        if issubclass(cls, CoastAssistFeedforward):
            parts.append("惰行の補助")
        if issubclass(cls, PredictorFeedforward) and cfg.forward_map.predictor_enabled:
            parts.append("予測器・車速のフィルタ")
        if issubclass(cls, CreepFloorFeedforward):
            parts.append("停車の最後のブレーキの下限")
        if issubclass(cls, StopEndFeedforward):
            parts.append("停A・停C")
    fb = " ＋ ".join(parts) if parts else "なし（FF のみ）"
    arb_features = enabled_arbiter_features(cfg.arbiter)
    arb = " + ".join(arb_features) if arb_features else "符号で振り分けのみ"
    return f"FF（{cand}）＋ FB: {fb} → 調停: {arb}"


def split_effort(effort: float, max_accel_pct: float, max_brake_pct: float) -> tuple[float, float]:
    """調停（第1段階）: effort の符号でアクセル/ブレーキに振り分け、開度上限でクランプする。"""
    if effort > 0.0:
        return min(effort, max_accel_pct), 0.0
    if effort < 0.0:
        return 0.0, min(-effort, max_brake_pct)
    return 0.0, 0.0


@dataclass
class DecelGovernor:
    """減速G ガバナー（安全網）。pattern_loop.PatternLoop._update_governor と同じ下げ方の規則。

    「減速が上限を十分下回ったら頭打ちを戻す」解除は pattern_loop に 2026-09-13 A6 で入れ、
    こちらには 2026-11-30 ProblemReport_20261130 段2 で入れた（`release_frac` が 0 より大きいとき。
    0 は解除なし ＝ 今までの「下限に張り付いて戻らない」穴 B のまま）。

    直近 GOVERNOR_WINDOW_S の車速の傾きで減速度を出し、max_decel_g × GOVERNOR_LIMIT_FRAC 以上なら
    ブレーキ開度を前周期の値で頭打ちにする。超えている間は周期ごとに reduce_step_pct ずつ下げる。
    指令がブレーキでなくなるか、頭打ちより浅くなったら解除する。
    段2: 減速が limit × release_frac を下回ったら、周期ごとに raise_step_pct ずつ頭打ちを戻し、
    指令（brake_pct）に届いたら解除する（pattern_loop._next_gov_cap の解除と同じ規則）。
    """

    max_decel_g: float
    reduce_step_pct: float
    enabled: bool = True
    release_frac: float = 0.0  # 0 ＝ 解除しない。0 < x < 1 で、減速が limit × x 未満のとき戻す
    raise_step_pct: float = 0.5  # 戻すとき 1 周期ごとに上げる量 [%]
    decel_kmhs: float = 0.0  # 直近の減速度（正が減速）
    _hist: deque[tuple[float, float]] = field(default_factory=deque)
    _cap: float | None = None
    _last_brake: float = 0.0

    @property
    def limit_kmhs(self) -> float:
        return self.max_decel_g * G_TO_KMHS * GOVERNOR_LIMIT_FRAC

    def apply(self, now: float, speed_kmh: float, brake_pct: float) -> tuple[float, bool]:
        """ブレーキ指令 [%] に頭打ちをかけ、(かけた後の開度, 頭打ち中か) を返す。"""
        hist = self._hist
        hist.append((now, speed_kmh))
        while len(hist) >= 2 and now - hist[0][0] > GOVERNOR_WINDOW_S:
            hist.popleft()
        (t0, v0), (t1, v1) = hist[0], hist[-1]
        self.decel_kmhs = (v0 - v1) / (t1 - t0) if t1 > t0 else 0.0

        if not self.enabled or brake_pct <= 0.0:
            self._cap = None
            self._last_brake = max(0.0, brake_pct)
            return brake_pct, False
        if self._cap is not None and brake_pct < self._cap:
            self._cap = None  # FF 自身が頭打ちより浅くした
        if self.decel_kmhs >= self.limit_kmhs:
            if self._cap is None:
                self._cap = self._last_brake
            else:
                self._cap = max(0.0, self._cap - self.reduce_step_pct)
        elif (
            self._cap is not None and self.release_frac > 0.0
            and self.decel_kmhs < self.limit_kmhs * self.release_frac
        ):
            # 段2: 減速が十分下がったので頭打ちを少しずつ戻し、指令に届いたら外す
            raised = self._cap + self.raise_step_pct
            self._cap = None if raised >= brake_pct else raised
        applied = brake_pct if self._cap is None else min(brake_pct, self._cap)
        self._last_brake = applied
        return applied, self._cap is not None


# ─────────────────────────────────────────────────────────────────────
# 走行
# ─────────────────────────────────────────────────────────────────────


# 実開度の安全網で「もう一方のペダルが min を超えている」とみなす幅 [%]（止まっているときの
# 読みの揺れ 4.19〜4.24% より少し大きい値。`pedal_lag.RETURN_SETTLE_TOL_PCT` と同じ）
INTERLOCK_TOL_PCT = 0.05


@dataclass
class InterlockStats:
    """実開度の安全網（pedal_interlock_enabled。2026-10-17 段2o-9）の集計。"""

    accel_events: int = 0  # アクセルを止め始めた回数（ブレーキの実開度が min を超えていた）
    accel_cycles: int = 0  # アクセルを止めた周期数
    brake_events: int = 0
    brake_cycles: int = 0
    period_s: float = 0.05

    @property
    def accel_s(self) -> float:
        return self.accel_cycles * self.period_s

    @property
    def brake_s(self) -> float:
        return self.brake_cycles * self.period_s

    def summary(self) -> str:
        return (
            f"アクセルを止めた {self.accel_events} 回・{self.accel_s:.2f}s／"
            f"ブレーキを止めた {self.brake_events} 回・{self.brake_s:.2f}s"
        )


@dataclass
class C10Stats:
    """C10（偏差の上乗せ。2026-10-17 段2p）の集計。ペダル別（行のペダル）に数える。"""

    accel_cycles: int = 0  # 上乗せで effort が変わった周期数
    brake_cycles: int = 0
    accel_abs_sum_pct: float = 0.0  # |上乗せ| の合計（平均の計算用）
    brake_abs_sum_pct: float = 0.0
    accel_max_pct: float = 0.0  # |上乗せ| の最大
    brake_max_pct: float = 0.0
    accel_clamp_events: int = 0  # 減らす向きで min に止めた回数（止め始めの数）
    accel_clamp_cycles: int = 0
    brake_clamp_events: int = 0
    brake_clamp_cycles: int = 0
    period_s: float = 0.05
    # 段4 (ア): 局所の効きの倍率（1 超）で上乗せを割った周期数と、割って減らした量の合計 [%]
    accel_gain_cycles: int = 0
    brake_gain_cycles: int = 0
    accel_gain_cut_sum_pct: float = 0.0
    brake_gain_cut_sum_pct: float = 0.0

    def add_gain(self, *, is_accel: bool, cut_pct: float) -> None:
        """倍率で割った 1 周期ぶん。cut_pct は割らなかった上乗せとの差の大きさ [%]。"""
        if is_accel:
            self.accel_gain_cycles += 1
            self.accel_gain_cut_sum_pct += abs(cut_pct)
        else:
            self.brake_gain_cycles += 1
            self.brake_gain_cut_sum_pct += abs(cut_pct)

    def add(self, *, is_accel: bool, delta_pct: float, clamped: bool, prev_clamped: bool) -> None:
        """1 周期ぶんを足す。delta_pct は上乗せ後 − 今の列（変わらなければ 0）。"""
        if is_accel:
            if delta_pct != 0.0:
                self.accel_cycles += 1
                self.accel_abs_sum_pct += abs(delta_pct)
                self.accel_max_pct = max(self.accel_max_pct, abs(delta_pct))
            if clamped:
                self.accel_clamp_cycles += 1
                self.accel_clamp_events += 0 if prev_clamped else 1
        else:
            if delta_pct != 0.0:
                self.brake_cycles += 1
                self.brake_abs_sum_pct += abs(delta_pct)
                self.brake_max_pct = max(self.brake_max_pct, abs(delta_pct))
            if clamped:
                self.brake_clamp_cycles += 1
                self.brake_clamp_events += 0 if prev_clamped else 1

    @property
    def accel_s(self) -> float:
        return self.accel_cycles * self.period_s

    @property
    def brake_s(self) -> float:
        return self.brake_cycles * self.period_s

    @property
    def accel_mean_pct(self) -> float:
        return self.accel_abs_sum_pct / self.accel_cycles if self.accel_cycles else 0.0

    @property
    def brake_mean_pct(self) -> float:
        return self.brake_abs_sum_pct / self.brake_cycles if self.brake_cycles else 0.0

    def summary(self) -> str:
        p = self.period_s
        gain = ""
        if self.accel_gain_cycles or self.brake_gain_cycles:
            gain = (
                f"／倍率で割った: アクセル {self.accel_gain_cycles} 周期・"
                f"減らした量の合計 {self.accel_gain_cut_sum_pct:.1f}%、"
                f"ブレーキ {self.brake_gain_cycles} 周期・"
                f"合計 {self.brake_gain_cut_sum_pct:.1f}%"
            )
        return (
            f"アクセル {self.accel_s:.1f}s（上乗せ量の平均 {self.accel_mean_pct:.2f}%・"
            f"最大 {self.accel_max_pct:.2f}%・min で止めた {self.accel_clamp_events} 回/"
            f"{self.accel_clamp_cycles * p:.1f}s）／"
            f"ブレーキ {self.brake_s:.1f}s（平均 {self.brake_mean_pct:.2f}%・"
            f"最大 {self.brake_max_pct:.2f}%・min で止めた {self.brake_clamp_events} 回/"
            f"{self.brake_clamp_cycles * p:.1f}s）" + gain
        )


def c10_settings_text(ff: object, fm: object | None = None) -> str:
    """C10 の設定の表示（走行前とレポートで同じ文）。C10 でなければ「なし」。"""
    if not isinstance(ff, DeviationForwardFeedforward):
        return "なし"
    case = "基準車速（案A）" if ff.deviation_row == "reference" else "実車速（案B）"

    def tau(v: float | None) -> str:
        return f"{v:.1f}s" if v is not None else "上乗せなし（遅れが測れていない）"

    text = (
        f"c={ff.deviation_c:g}・τ アクセル {tau(ff.tau_accel_s)} / ブレーキ {tau(ff.tau_brake_s)}"
        f"・表の行 {case}"
    )
    if fm is not None:
        # 段4 (ア): 局所の効きの倍率で割るか（キー）と、pkl の meta に倍率の表があるか
        meta = ff.table.meta

        def gain(pedal: str) -> str:
            on = bool(getattr(fm, f"local_gain_{pedal}", False))
            has = bool(meta.get(f"local_gain_{pedal}"))
            return f"{'on' if on else 'off'}（表{'あり' if has else 'なし'}）"

        text += f"・倍率 ブレーキ {gain('brake')} / アクセル {gain('accel')}"
    return text


@dataclass
class DobStats:
    """C11（DOB。2026-10-18 段2q）の集計。ペダル別。推定は更新した周期、上乗せ量は DOB の分が
    出た周期（押している行）で数える。"""

    accel_cycles: int = 0  # 推定を更新した周期数
    brake_cycles: int = 0
    accel_sum: float = 0.0  # 推定 d の合計（平均の計算用）
    brake_sum: float = 0.0
    accel_min: float = 0.0
    accel_max: float = 0.0
    brake_min: float = 0.0
    brake_max: float = 0.0
    accel_final: float = 0.0
    brake_final: float = 0.0
    accel_effort_cycles: int = 0  # DOB の上乗せが 0 でなかった周期数
    brake_effort_cycles: int = 0
    accel_effort_abs_sum: float = 0.0
    brake_effort_abs_sum: float = 0.0
    accel_effort_max: float = 0.0
    brake_effort_max: float = 0.0
    accel_low_cycles: int = 0  # 低速の箱（dob_split_low_speed）を更新した周期数
    brake_low_cycles: int = 0
    accel_low_final: float = 0.0
    brake_low_final: float = 0.0
    period_s: float = 0.05

    def add_estimate(self, *, is_accel: bool, d: float, low: bool = False) -> None:
        """推定を更新した周期の d [km/h/s] を足す。low ＝ 更新したのが低速の箱（本体の集計には
        混ぜず、低速の箱の周期数と最終値だけ数える）。"""
        if low:
            if is_accel:
                self.accel_low_cycles += 1
                self.accel_low_final = d
            else:
                self.brake_low_cycles += 1
                self.brake_low_final = d
            return
        if is_accel:
            self.accel_cycles += 1
            self.accel_sum += d
            self.accel_min = d if self.accel_cycles == 1 else min(self.accel_min, d)
            self.accel_max = d if self.accel_cycles == 1 else max(self.accel_max, d)
            self.accel_final = d
        else:
            self.brake_cycles += 1
            self.brake_sum += d
            self.brake_min = d if self.brake_cycles == 1 else min(self.brake_min, d)
            self.brake_max = d if self.brake_cycles == 1 else max(self.brake_max, d)
            self.brake_final = d

    def add_effort(self, *, is_accel: bool, effort_pct: float) -> None:
        """DOB の上乗せ量 [%]（P を除いた分）を足す。0 は数えない。"""
        if effort_pct == 0.0:
            return
        if is_accel:
            self.accel_effort_cycles += 1
            self.accel_effort_abs_sum += abs(effort_pct)
            self.accel_effort_max = max(self.accel_effort_max, abs(effort_pct))
        else:
            self.brake_effort_cycles += 1
            self.brake_effort_abs_sum += abs(effort_pct)
            self.brake_effort_max = max(self.brake_effort_max, abs(effort_pct))

    def _text(self, name: str, is_accel: bool) -> str:
        p = self.period_s
        n = self.accel_cycles if is_accel else self.brake_cycles
        ne = self.accel_effort_cycles if is_accel else self.brake_effort_cycles
        if is_accel:
            total, lo, hi, fin = self.accel_sum, self.accel_min, self.accel_max, self.accel_final
            esum, emax = self.accel_effort_abs_sum, self.accel_effort_max
        else:
            total, lo, hi, fin = self.brake_sum, self.brake_min, self.brake_max, self.brake_final
            esum, emax = self.brake_effort_abs_sum, self.brake_effort_max
        if n == 0:
            est = "更新なし"
        else:
            est = (
                f"推定 最終 {fin:+.3f}・平均 {total / n:+.3f}・"
                f"最小 {lo:+.3f}・最大 {hi:+.3f} km/h/s"
            )
        eff = f"上乗せ 平均 {esum / ne:.2f}%・最大 {emax:.2f}%" if ne else "上乗せなし"
        return f"{name} 更新 {n * p:.1f}s（{est}／{eff}）"

    def summary(self) -> str:
        return f"{self._text('アクセル', True)}／{self._text('ブレーキ', False)}"


DOB_FADE_START_KMH = 0.5  # 段6-2 (a): 薄める重みが 0 になる車速 [km/h]（fwd_data の停車速度と同値）


def dob_fade_weight(v_kmh: float, stop_kmh: float, top_kmh: float) -> float:
    """DOB の上乗せの重み（2026-10-23 段6-2 (a)）: clip((v − 0.5) / (境目 − 0.5), 0, 1)。
    境目が停車速度以下なら、停車速度を超えれば 1。"""
    if top_kmh <= stop_kmh:
        return 1.0 if v_kmh > stop_kmh else 0.0
    return min(1.0, max(0.0, (v_kmh - stop_kmh) / (top_kmh - stop_kmh)))


def dob_split_text(fm: Any) -> str:
    """段1（ProblemReport_20261031_DOBが逆向き）の低速の箱の設定の表示。"""
    if not fm.dob_split_low_speed:
        return "低速の箱を分ける なし"
    return (
        f"低速の箱を分ける あり（混ぜ始め {fm.dob_split_blend_lo_kmh:g}・"
        f"混ぜ終わり {fm.dob_split_blend_hi_kmh:g} km/h）"
    )


def play_floor_text(fm: Any) -> str:
    """C10 の遊びの下限（forward_map.c10_play_floor。2026-11-08 段1）の設定の表示。"""
    if not fm.c10_play_floor:
        return "なし"
    return (
        "あり（効き始め ＝ 表の |加速度(v,u) − 加速度(v,0)| が "
        f"{fm.play_floor_rise_kmhs:g} km/h/s を超える最小の |u|。"
        f"下限 ＝ min ＋ 効き始め − {fm.preposition_margin_pct:g}%。"
        "求まらなければ pkl の効き始め。ブレーキは 7.5 km/h 未満・保持の場面・発進のブレーキの帯・"
        "停車前の踏み増し・停C の行に掛けない）"
    )


def cross_pedal_text(fm: Any) -> str:
    """大きな偏差で反対のペダルへ移る規則（forward_map.cross_pedal_enabled。
    2026-11-30 ProblemReport_20261130 段3）の設定の表示。"""
    if not fm.cross_pedal_enabled:
        return "なし"
    return (
        f"あり（移る ＝ |偏差| ≥ {fm.cross_pedal_enter_dev_kmh:g} km/h かつ計画のペダルが "
        "min・下限で止まっている・戻す ＝ 先読みの偏差が移った向きで "
        f"{fm.cross_pedal_exit_dev_kmh:g} km/h 以内に入るか跨ぐ・停車保持の場面は入らない・"
        "入るには反対のペダルの先読みの偏差も同じ向きで移る幅を超えていること）"
    )


def coast_handover_text(fm: Any) -> str:
    """C12 の作り変え（forward_map.coast_assist_handover / coast_assist_pred_p）の設定の表示。"""
    if not fm.coast_assist_handover:
        return "なし"
    return (
        f"あり（入る ＝ 先読みの偏差 p ≥ {fm.coast_on_kmh:g} km/h・区間の終わりまで保つ・"
        f"離す ＝ (a) 次の反対のペダルまで戻る時間しかない (b) 下限で p が反対向きに "
        f"{fm.coast_off_kmh:g} km/h 超・I は常に貯める・下限は常に掛ける）・"
        f"P の偏差を先読み p にする {'あり' if fm.coast_assist_pred_p else 'なし'}・"
        # 2026-11-09 段6a
        "アクセルは下限なし（効かなければ min） "
        f"{'あり' if fm.coast_assist_accel_no_floor else 'なし'}・"
        f"ブレーキは下限で待つ（p_accel ≥ {fm.coast_on_kmh:g} でアクセルへ） "
        f"{'あり' if fm.coast_assist_brake_wait_floor else 'なし'}・"
        # 2026-11-09 段6e
        "アクセルは効き始めより浅ければ min（戻す幅 "
        f"{fm.coast_assist_accel_unpark_pct:g}%） "
        f"{'あり' if fm.coast_assist_accel_no_play else 'なし'}・"
        f"短い惰行の埋め {fm.coast_fill_max_s:g}s 未満"
        + ("（前後が同じペダルだけ・埋めの行の C10 は直接引く・"
           f"ブレーキは下限で待つ {'あり' if fm.coast_fill_brake_wait_floor else 'なし'}）"
           if fm.coast_fill_same_pedal else "")
    )


def c10_integral_text(fm: Any) -> str:
    """段6d（偏差の積分 I）の設定の表示（走行前）。"""
    if not (fm.c10_integral_brake or fm.c10_integral_accel):
        return "なし"
    sides = "・".join(
        n for n, on in (("ブレーキ", fm.c10_integral_brake), ("アクセル", fm.c10_integral_accel))
        if on
    )
    return (
        f"あり（{sides}・Ti ＝ {fm.c10_integral_ti_coef:g} × τ・"
        f"low_speed ＝ {fm.c10_integral_low_speed}・"
        f"coast_assist ＝ {'あり' if fm.c10_integral_coast_assist else 'なし'}）"
    )


def c10_p_local_gain_text(
    fm: Any, meta: Any, lag_s: float | None = None, dev_c: float = 6.0
) -> str:
    """2026-11-10 段9（c10_p_local_gain）の設定の表示（走行前）。表（pkl meta の
    local_gain_accel_cruise。source が hf のときは local_gain_accel_hf）が無いときは倍率 1 のまま
    （今と同じ）なので、その旨も出す。段10c: hf のときは出どころ・G・周波数・k の範囲も出す
    （lag_s ＝ アクセルの遅れ L・dev_c ＝ deviation_c から k を計算する。
    測れなければ範囲は出さない）。"""
    if fm.c10_p_local_gain == "off":
        return "なし"
    scope = "定速だけ" if fm.c10_p_local_gain == "cruise" else "加速中も"
    taper = (
        f"・定速 ＜ {fm.c10_p_local_gain_cruise_kmhs:g}〜"
        f"{fm.c10_p_local_gain_taper_kmhs:g} km/h/s でなめらかに戻す"
        if fm.c10_p_local_gain == "cruise" else ""
    )
    if fm.c10_p_local_gain_source == "hf":
        entry = meta.get("local_gain_accel_hf")
        hz = meta.get("local_gain_accel_hf_hz")
        if entry is None or hz is None:
            table = (
                "なし（pkl の meta に local_gain_accel_hf が無い → k ＝ 1 ＝ 今のまま。警告）"
            )
            return (
                f"{scope}・出どころ hf・G ＝ {fm.c10_p_local_gain_gm_db:g} dB・倍率の表 "
                f"{table}{taper}"
            )
        ratios = [float(x) for x in entry["ratio"]]
        speeds = [float(x) for x in entry["speed_rep_kmh"]]
        ks = (
            [
                p_local_gain_k_hf(r, fm.c10_p_local_gain_gm_db, dev_c, lag_s, float(hz))
                for r in ratios
            ]
            if lag_s is not None and lag_s > 0.0 else []
        )
        k_txt = (
            f"・k ＝ {min(ks):.2f}〜{max(ks):.2f}（"
            + "・".join(f"{v:g}km/h {k:.2f}" for v, k in zip(speeds, ks, strict=True)) + "）"
            if ks else "・k は遅れが測れず出せない（k ＝ 1）"
        )
        return (
            f"{scope}・出どころ hf（{float(hz):g} Hz・r {min(ratios):.2f}〜{max(ratios):.2f}"
            f"・{len(ratios)} 行）・G ＝ {fm.c10_p_local_gain_gm_db:g} dB{k_txt}{taper}"
        )
    entry = meta.get("local_gain_accel_cruise")
    if entry is None:
        table = "なし（pkl の meta に local_gain_accel_cruise が無い → 倍率 1 ＝ 今のまま。警告）"
    else:
        cells = int(sum(1 for row in entry["n"] for n in row if n > 0))
        table = f"あり（マス {cells}）"
    return f"{scope}・c ＝ {fm.c10_p_local_gain_c:g}・倍率の表 {table}{taper}"


def ff_hf_div_text(fm: Any, meta: Any) -> str:
    """2026-11-10 PDCA-2（ff_hf_div）の設定の表示。割る量 ＝ 1 ＋ β(r − 1) の範囲も出す。"""
    if fm.ff_hf_div == "off":
        return "なし"
    entry = meta.get("local_gain_accel_hf")
    if not entry or not entry.get("ratio"):
        return (
            f"{fm.ff_hf_div}・σ ＝ {fm.ff_hf_sigma_s:g} s・β ＝ {fm.ff_hf_div_coef:g}"
            f"・速い成分 ±{fm.ff_hf_fast_max_pct:g} % まで"
            "・倍率の表なし（pkl の meta に local_gain_accel_hf が無い → 割る量 1 ＝ 今のまま）"
        )
    divs = [max(1.0 + fm.ff_hf_div_coef * (float(r) - 1.0), 1.0) for r in entry["ratio"]]
    taper = (
        f"・要る加速度 ＜ {fm.c10_p_local_gain_cruise_kmhs:g}〜{fm.c10_p_local_gain_taper_kmhs:g}"
        " km/h/s でなめらかに戻す" if fm.ff_hf_div == "cruise" else ""
    )
    return (
        f"{fm.ff_hf_div}・σ ＝ {fm.ff_hf_sigma_s:g} s・β ＝ {fm.ff_hf_div_coef:g}"
        f"・速い成分 ±{fm.ff_hf_fast_max_pct:g} % まで"
        f"・割る量 {min(divs):.2f}〜{max(divs):.2f}{taper}"
    )


def c10_p_lag_text(fm: Any) -> str:
    """2026-11-11 PDCA-8-3（c10_p_lag_s）の設定の表示（走行前）。"""
    if fm.c10_p_lag_s <= 0.0:
        return "off"
    return f"τ {fm.c10_p_lag_s:g} s・{fm.c10_p_lag_min_kmh:g} km/h 以上の定速（アクセル）"


def c10_small_dev_text(fm: Any) -> str:
    """2026-11-09 段2・4（小さい偏差の帯・D）の設定の表示（走行前）。"""
    band = (
        f"あり（e ＝ {fm.c10_small_dev_e_kmh:g} km/h・r ＝ {fm.c10_small_dev_r:g}）"
        if fm.c10_small_dev_band else "なし"
    )
    if not fm.c10_d_term:
        d = "なし"
    else:
        src = (
            f"フィルタ {fm.c10_d_filter_s:g}s"
            if fm.c10_d_accel_source == "filter" else f"窓 {fm.c10_d_window_s:g}s"
        )
        d = f"あり（{src}・Td ＝ {fm.c10_d_td_coef:g} × 遅れ L）"
    return f"小さい偏差の帯 {band}・D {d}"


def dob_low_speed_text(fm: Any) -> str:
    """段6-2 の設定の表示（走行前）。"""
    return (
        f"薄める {'あり' if fm.dob_low_speed_fade else 'なし'}・"
        f"境目と表を基準車速でそろえる {'あり' if fm.dob_low_speed_align else 'なし'}・"
        f"停C の τ を普段より弱くしない {'あり' if fm.stop_end_tau_cap_normal else 'なし'}"
        + (f"・{dob_split_text(fm)}" if fm.dob_split_low_speed else "")
    )


def dob_settings_text(ff: object) -> str:
    """C11 の設定の表示（走行前とレポートで同じ文）。C11 でなければ「なし」。"""
    if not isinstance(ff, DisturbanceObserverFeedforward):
        return "なし"

    def tq(v: float | None) -> str:
        return f"{v:.1f}s" if v is not None else "DOB なし（遅れが測れていない）"

    return (
        f"Tq 係数 {ff.dob_tq_coef:g}・"
        f"Tq アクセル {tq(ff.tq_accel_s)} / ブレーキ {tq(ff.tq_brake_s)}・"
        f"強い加速・減速の間だけ速くする（段9-d）: "
        + (
            f"あり（Tq 係数 {ff.dob_fast_tq_coef:g}・要る加速度 {ff.dob_fast_need_kmhs:g} "
            "km/h/s 以上）"
            if ff.dob_fast_enabled else "なし"
        )
    )


def predictor_config_text(ff: object) -> str:
    """C13 の yaml の設定の表示（走行前）。C13 でなければ「なし」。Q・R の実値は走行後に出る。"""
    if not isinstance(ff, PredictorFeedforward):
        return "なし"
    if not ff.predictor_enabled:
        return "無効（forward_map.predictor_enabled: false。C12 と同じ指令）"
    q = "pkl の meta から" if ff.filter_q is None else f"yaml の上書き σ_a² {ff.filter_q:g}"
    r = "最初の停車保持で測る" if ff.filter_r is None else f"yaml の上書き {ff.filter_r:g}"
    return (
        f"有効・Q {q}（meta に無ければ σ_a {ff.filter_accel_sigma:g} km/h/s）"
        f"・R {r}（下限 {ff.filter_r_floor:g} (km/h)²）"
    )


def make_creep_floor(
    ff: CreepFloorFeedforward, cfg: ResearchConfig, mode: DrivingMode
) -> CreepFloor:
    """C14 の下限を作る。下限 ＝ ブレーキ min ＋ |meta の動き出す開度|（停車保持より深くしない）。
    しきい値 ＝ cfg.feedforward.creep_speed_kmh（手順2 の測定値）＋ meta の low_speed_margin_kmh
    （無ければ 0）。meta に動き出す開度が無ければ下限なし。"""
    meta = ff.table.meta
    margin = meta.get("low_speed_margin_kmh")
    margin = float(margin) if margin is not None and math.isfinite(float(margin)) else 0.0
    return CreepFloor(
        floor_pct=creep_floor_opening_pct(
            meta, cfg.vehicle.min_brake_opening_pct, cfg.stop_brake_opening_pct
        ),
        lead_s=ff.creep_floor_lead_s,
        speed_limit_kmh=cfg.feedforward.creep_speed_kmh + margin,
        arrivals=StopArrivals(
            [p.time_s for p in mode.reference_speed], [p.speed_kmh for p in mode.reference_speed]
        ),
        accel_min_pct=cfg.vehicle.min_accel_opening_pct,
        period_s=cfg.control.loop_interval_s,
    )


def stop_end_pred_tp_s(cfg: ResearchConfig, ff: Any) -> float | None:
    """2026-10-31 段3（ProblemReport_20261031_停止間際 FB）: 停C の先読みの Tp [s]
    ＝ ブレーキの遅れ（yaml の brake_lag_s、なければ pkl の meta）＋ decel_stop.slope_window_s ÷ 2。
    遅れが測れない（meta にも無い）ときは None ＝ 先読みしない。"""
    lag = cfg.forward_map.brake_lag_s
    if lag is None:
        lag = ff.table.meta.get("brake_lag_s")
    if lag is None or not math.isfinite(float(lag)):
        return None
    return float(lag) + cfg.decel_stop.slope_window_s / 2.0


def make_stop_end(ff: StopEndFeedforward, cfg: ResearchConfig, mode: DrivingMode) -> StopEndP:
    """C15 の停C を作る。区間の上の車速 ＝ meta の stop_max_speed_kmh、τ の下限 ＝ ブレーキの遅れ
    （yaml の上書き、なければ meta の brake_lag_s）、開度の範囲 ＝ ブレーキ min 〜 停車保持。
    停C を使わない設定（stop_end_p_enabled が false）や meta に値が無いときは、区間なし
    （C12 と同じ指令）。"""
    meta = ff.table.meta
    lag = cfg.forward_map.brake_lag_s
    if lag is None:
        lag = meta.get("brake_lag_s")
    top = meta.get("stop_max_speed_kmh")
    return StopEndP(
        top_kmh=float(top) if ff.stop_end_p_enabled and top is not None else None,
        lead_s=ff.stop_end_lead_s,
        brake_lag_s=None if lag is None else float(lag),
        hold_pct=cfg.stop_brake_opening_pct,
        brake_min_pct=cfg.vehicle.min_brake_opening_pct,
        arrivals=StopArrivals(
            [p.time_s for p in mode.reference_speed], [p.speed_kmh for p in mode.reference_speed]
        ),
        period_s=cfg.control.loop_interval_s,
    )


def coast_params(ff: CoastAssistFeedforward, cfg: ResearchConfig) -> dict[str, Any]:
    """C12 の CoastAssist に渡す値（保持時間・戻り時間・効き始めの開度）。
    保持時間 hold_p ＝ coast_hold_coef × (遅れ_p ＋ p の効き始めの開度が min へ戻る時間)。
    効き始めの開度は、アクセル ＝ min ＋ accel_onset_u_pct、
    ブレーキ ＝ −(min ＋ brake_onset_u_pct)。
    pkl の meta に効き始めが無ければ min を使う。遅れが測れていないペダルは補助しないので 0。"""
    # fwd_plan → ff_bias → mode_report → mode_drive の循環を避けるため、ここで読む
    from src.robot.core.fwd_plan import return_time_of  # noqa: PLC0415

    v, period = cfg.vehicle, cfg.control.loop_interval_s
    ret = return_time_of(ff.table, v.min_accel_opening_pct, v.min_brake_opening_pct)

    def onset(key: str) -> float:
        x = ff.table.meta.get(key)
        return float(x) if x is not None and math.isfinite(float(x)) else 0.0

    acc_on = v.min_accel_opening_pct + onset("accel_onset_u_pct")
    brk_on = -(v.min_brake_opening_pct + onset("brake_onset_u_pct"))

    def hold(lag: float | None, effort: float) -> float:
        if lag is None:
            return 0.0
        return ff.coast_hold_coef * (lag + ret.seconds(effort, period))

    return {
        "on_kmh": ff.coast_on_kmh, "off_kmh": ff.coast_off_kmh,
        "hold_accel_s": hold(ff.dob_lag_accel_s, acc_on),
        "hold_brake_s": hold(ff.dob_lag_brake_s, brk_on),
        "ret": ret, "period_s": period,
        "accel_onset_effort": acc_on, "brake_onset_effort": brk_on,
        "one_pedal_per_section": cfg.forward_map.coast_one_pedal_per_section,
        "release_on_cross": cfg.forward_map.coast_release_on_cross,  # 段14 K
        # 2026-11-09 段6a: handover のブレーキは (b) で min へ離さず下限で待つ
        "handover_brake_wait": cfg.forward_map.coast_assist_brake_wait_floor,
    }


def coast_settings_of(ff: object, cfg: ResearchConfig) -> str:
    """C12 の設定の表示（走行前とレポートで同じ文）。C12 でなければ「なし」。"""
    if not isinstance(ff, CoastAssistFeedforward):
        return "なし"
    from src.robot.core.coast_assist import coast_settings_text  # noqa: PLC0415

    p = coast_params(ff, cfg)
    return coast_settings_text(
        ff.coast_on_kmh, ff.coast_off_kmh, ff.coast_hold_coef, p["hold_accel_s"], p["hold_brake_s"],
        floor_onset=cfg.forward_map.coast_floor_onset,
        one_pedal_per_section=cfg.forward_map.coast_one_pedal_per_section,
        release_on_cross=cfg.forward_map.coast_release_on_cross,
    )


@dataclass
class ModeDriveResult:
    mode_name: str
    mode_duration_s: float  # 走らせる予定だった長さ（--limit-s で縮めたらその値）
    run_duration_s: float  # 実際にモードを走った長さ
    completed: bool
    abort_reason: str = ""
    cycles: int = 0
    overruns: int = 0  # 1 周期以上遅れた回数
    governor_cycles: int = 0
    # 2026-10-17 段2o-9: 実開度の安全網（pedal_interlock_enabled）が出そうとしたペダルを止めた回数
    # （止め始めの数）と周期数。None は安全網が切れていた
    interlock: InterlockStats | None = None
    # 2026-10-17 段2p: C10（偏差の上乗せ）の設定の表示と集計。C10 でなければ None
    c10_settings: str | None = None
    c10: C10Stats | None = None
    # 2026-10-18 段2q: C11（DOB）の設定の表示と集計。C11 でなければ None
    dob_settings: str | None = None
    dob: DobStats | None = None
    # 2026-10-18 段2r: C12（惰行の補助）の設定の表示と集計。C12 でなければ None
    coast_settings: str | None = None
    coast_stats: Any = None  # coast_assist.CoastStats（循環 import を避けるため型は書かない）
    # 2026-10-19 段2u: C13（予測器・車速のフィルタ）の設定（走行後の Q・R を含む）と集計。C13 で
    # ない・predictor_enabled が false なら None
    predictor_settings: str | None = None
    predictor: PredictorStats | None = None
    # 2026-10-19 段3a: C14（停車の最後のブレーキの下限）の設定と集計。C14 でなければ None
    creep_floor_settings: str | None = None
    creep_floor_stats: Any = None  # creep_floor.CreepFloorStats
    # 2026-10-20 段4-2: C15（停A・停C）の設定と集計。C15 でなければ None
    stop_end_settings: str | None = None
    stop_lead_stats: StopLeadStats | None = None
    stop_end_stats: StopEndStats | None = None
    samples: list[DriveSample] = field(default_factory=list)  # MODE_DRIVE の行（0.1s 刻み）
    # 手順 24: D の用意が間に合わずモードの時刻を止めていた秒数（段5c。止めなければ 0）
    button_hold_s: float = 0.0
    # 段11: 一時停止していた秒数の合計・回数・周期数（受信しなければ 0）。その間の行は section が
    # MODE_DRIVE_PAUSE（paused 列 1）で、KPI・レポートの対象から外れる
    paused_s: float = 0.0
    pause_count: int = 0
    pause_cycles: int = 0


def cut_deeper_brake_fb(ff_effort: float, fb_effort: float) -> float:
    """段6 C: FB の上乗せがブレーキを FF の開度より深くする向き（FF ≤ 0 で FB < 0）なら 0。
    浅くする向き（FB > 0）・アクセル側（FF > 0）はそのまま返す。"""
    return 0.0 if ff_effort <= 0.0 and fb_effort < 0.0 else fb_effort


def cut_fb_at_ref_zero(
    ff_effort: float, fb_effort: float, ref_kmh: float, stop_speed_kmh: float
) -> float:
    """段3 P3: 元の基準が停車速度以下の行で、FB の上乗せがブレーキを FF より深くする向きなら 0。
    浅くする向き・基準が動いている行・アクセル側はそのまま返す。"""
    if ref_kmh > stop_speed_kmh:
        return fb_effort
    return cut_deeper_brake_fb(ff_effort, fb_effort)


def cap_p_in_breakaway_band(
    delta_pct: float, ff_effort: float, speed_kmh: float, *, speed_top_kmh: float,
    brake_min_pct: float, hold_pct: float, cap_pct: float,
) -> float:
    """段6 P1: 低速（speed_top_kmh 未満）のブレーキの行（ff_effort < 0）で FF のブレーキ開度が
    min 以上・停車保持（hold_pct）未満のとき、P の上乗せ delta の大きさを cap_pct に抑える
    （両方向。踏み増しも離しも）。帯の外はそのまま。"""
    brake = -ff_effort
    if speed_kmh >= speed_top_kmh or ff_effort >= 0.0 or not brake_min_pct <= brake < hold_pct:
        return delta_pct
    return max(-cap_pct, min(cap_pct, delta_pct))


def stop_end_monotone_brake(effort: float, prev_effort: float | None) -> float:
    """段7 P2: 停C の区間のブレーキ指令（負）を、前の周期のブレーキ指令より浅くしない。
    前の周期が区間外・ブレーキでなければ（prev_effort が None）そのまま。"""
    if prev_effort is None or effort >= 0.0:
        return effort
    return min(effort, prev_effort)


@dataclass
class ModeButtonPlan:
    """手順 24: モード走行の中でボタンを押す予定（ProblemReport_20261112 段5c）。

    mode_drive は ch・角度を知らない（ボタン層の関数を受け取るだけ）。
    `ready_press` はモード開始（0 秒）に押し、`d_press` は開始から `d_press_at_s` 秒後（Ready の
    押下が終わってから）に押す。D を押し終えて `after_d_wait_s` 待つと「D 済み」。モードの時刻が
    `hold_at_s` に達してもまだ D 済みでなければ、D 済みになるまでモードの時刻を止める
    （ペダルは停車保持のまま）。`hold_at_s` が None なら止めない。
    """

    ready_press: Callable[[], Awaitable[None]]
    d_press: Callable[[], Awaitable[None]]
    d_press_at_s: float
    after_d_wait_s: float
    hold_at_s: float | None = None


_HOLD_SCAN_STEP_S = 0.05  # hold_at_s を求めるときの基準車速の引き間隔 [s]


def compute_hold_at_s(mode: DrivingMode, h0_s: float, interval_s: float) -> float | None:
    """基準車速が VEHICLE_STOP_SPEED_KMH を超える最初の時刻 − h0_s − 1 周期（0 未満は 0）。

    停車保持を離し始める判定（`_ff_inputs` の ref_is_stopped ＝ 最短ホライズン h0_s 先の基準が
    停車速度を超えたら離す）と同じ物差し。基準が最後まで動かなければ None（止めない）。
    """
    ref = ReferenceSpeed(mode)
    n = int(mode.total_duration / _HOLD_SCAN_STEP_S) + 1
    for i in range(n + 1):
        t = i * _HOLD_SCAN_STEP_S
        if ref.at(t) > VEHICLE_STOP_SPEED_KMH:
            return max(0.0, t - h0_s - interval_s)
    return None


# ─────────────────────────────────────────────────────────────────────
# 一時停止（2026-11-16 段11。SIGUSR1 で一時停止・SIGUSR2 で再開）
# ─────────────────────────────────────────────────────────────────────

PAUSE_SECTION_SUFFIX = "_PAUSE"  # 一時停止中の行の section は元の section ＋ これ（KPI から外れる）
PAUSE_PLAN_S = 6.0  # 保つ車速の定速モードの長さ [s]（作る時間は長さに比例。超えても最後の値のまま）
PAUSE_T0_S = 2.0  # 定速モードの中で使い始める時刻 [s]（窓・計画の先頭の端を避ける）


def pause_hold_speed(speed_kmh: float) -> float:
    """一時停止で保つ車速 [km/h]。押された時点の実車速。停車速度以下なら 0（停車保持）。"""
    return speed_kmh if speed_kmh > VEHICLE_STOP_SPEED_KMH else 0.0


def make_pause_mode(v_kmh: float, duration_s: float = PAUSE_PLAN_S) -> DrivingMode:
    """一時停止の間の基準: 車速 v_kmh の定速（v が 0 なら停車）の DrivingMode。"""
    from datetime import datetime  # noqa: PLC0415

    return DrivingMode(
        id="pause_hold", name="pause_hold", description="一時停止（押された時点の車速を保つ）",
        reference_speed=[SpeedPoint(0.0, v_kmh), SpeedPoint(duration_s, v_kmh)],
        total_duration=duration_s, max_speed=v_kmh, created_at=datetime.now(), is_system=True,
    )


class _ThreadMuteStdout:
    """stdout の薄い皮: 「捨てる」と登録したスレッドの書き込みだけ捨て、他は元の stdout へ通す。

    contextlib.redirect_stdout はプロセス全体の sys.stdout を差し替えるので、別スレッドで一時停止の
    制御を作る間に本体が出す say（警告・エラー。WebUI が読む）まで捨ててしまう。そのため別スレッドの
    表示だけを捨てる（2026-11-23）。write/flush 以外の属性は元へ委譲する。
    """

    def __init__(self, wrapped: Any) -> None:
        self._wrapped = wrapped
        self._local = threading.local()

    def write(self, text: str) -> int:
        if getattr(self._local, "depth", 0) > 0:
            return len(text)
        return self._wrapped.write(text)

    def flush(self) -> None:
        if getattr(self._local, "depth", 0) == 0:
            self._wrapped.flush()

    def __getattr__(self, name: str) -> Any:
        return getattr(self._wrapped, name)


@contextlib.contextmanager
def mute_this_thread_stdout() -> Iterator[None]:
    """このスレッドの print だけ捨てる（他のスレッドの書き込みは元の stdout へ通る）。"""
    out = sys.stdout
    if not isinstance(out, _ThreadMuteStdout):
        out = _ThreadMuteStdout(out)  # 1 回入れたら残す（入れ子・二重には重ねない）
        sys.stdout = out
    local = out._local  # noqa: SLF001
    local.depth = getattr(local, "depth", 0) + 1
    try:
        yield
    finally:
        local.depth -= 1


def default_pause_setup(cfg: ResearchConfig, v_kmh: float) -> ModeDriveSetup:
    """一時停止用の走行の準備: 定速モードで FF 候補を作り直す（開度の列は定速保持の開度になる）。

    表示（say）は大量なので捨てる。走行中の本体と同じ設定・同じ表を使うので、FB（C10・DOB）や
    安全網は本体と同じ部品がそのまま働く。
    """
    with mute_this_thread_stdout():
        return prepare_mode_drive_from(cfg, make_pause_mode(v_kmh))


# 本体と一時停止用の _ModeRun が周期ごとに受け渡す状態（ペダルの指令・実開度・安全網の途中経過）
_PAUSE_SHARED_ATTRS = (
    "_prev_now", "_last_accel_actual", "_last_brake_actual", "_accel_cmd", "_brake_cmd",
    "_accel_blocked", "_brake_blocked", "_deviation_since", "governor_cycles", "cycles",
)


class NoSpeedWatch:
    """基準車速が出てから一定時間、実車速が出なければ中止を知らせる（手順 24: D に入れたか）。

    基準車速が 0 を超えた時刻を覚え、そこから `abort_s` 秒たっても実車速が `no_speed_kmh` 以下
    のままなら理由の文字列を返す。一度でも `no_speed_kmh` を超えたら判定を止める（停車の場面で
    誤って中止しないため）。2026-11-12（ProblemReport_20261112 段5）。
    """

    def __init__(self, abort_s: float, no_speed_kmh: float) -> None:
        self.abort_s = abort_s
        self.no_speed_kmh = no_speed_kmh
        self.released = False  # 一度でも車速が出た（判定を止めた）
        self._ref_moving_since: float | None = None

    def update(self, now: float, ref_kmh: float, speed_kmh: float) -> str | None:
        """中止すべきなら理由を返す。それ以外は None。"""
        if self.released:
            return None
        if speed_kmh > self.no_speed_kmh:
            self.released = True
            return None
        if ref_kmh <= 0.0:
            return None
        if self._ref_moving_since is None:
            self._ref_moving_since = now
            return None
        if now - self._ref_moving_since >= self.abort_s:
            return (
                f"基準車速が出てから {self.abort_s:g}s たっても車速が {self.no_speed_kmh:g} km/h "
                f"以下のままです（現在 {speed_kmh:.2f} km/h）。D に入っていない可能性があります"
            )
        return None


class _ModeRun:
    """1 本のモード走行の状態。run() が 50ms 周期でモード終わりまで回す。"""

    # 2026-11-16 段11 一時停止の既定（__init__ を通らない最小の _ModeRun でも読めるように）
    _pause_req = False
    _resume_req = False
    _paused = False
    _pause_t: float | None = None  # 一時停止したときのモードの時刻（止めている間はこの値）
    _pause_run: _ModeRun | None = None  # 一時停止の間の制御（定速モードの _ModeRun）
    _pause_log_t: float | None = None  # 一時停止用の _ModeRun だけ: ログに書くモードの時刻
    _pause_real0 = 0.0
    pause_setup_factory: Callable[[float], ModeDriveSetup] | None = None
    pause_total_s = 0.0  # 一時停止していた秒数の合計
    pause_count = 0
    pause_cycles = 0
    pause_build_s = 0.0  # 一時停止用の制御を作るのにかかった秒数（直近・スレッド内で計る）
    pause_build_cycles = 0  # 作っている間に回した周期の数（直近）
    _pause_build_task: asyncio.Future[tuple[_ModeRun, float]] | None = None
    _pause_section0: str | None = None  # 作っている間だけ: 元の section（_PAUSE を付ける前）
    _pause_v_hold = 0.0
    # C13（段2u）の今の周期の値の既定。C13 以外・予測器が無効のときは動かさない（None のまま）
    _speed_est: float | None = None
    _pred_dev: float | None = None
    # C15（段4-2）の既定。C15 以外は持たない（None のまま）
    stop_end: StopEndP | None = None
    stop_lead_stats: StopLeadStats | None = None
    _stop_lead_now: bool | None = None
    _stop_end_tau_s: float | None = None
    _stop_pred_tp_s: float | None = None  # 段3: 停C の先読みの Tp（None ＝ 使わない）
    _stop_pred_dev: float | None = None
    # 2026-11-09 段2・4（帯・D）の今の周期のログ値の既定（最小の _ModeRun でも動くように）
    _sdb_p_kmh: float | None = None
    _d_term_kmh: float | None = None
    _d_accel_kmhs: float | None = None
    # 2026-11-10 段9（C10 の P の局所の効き）の今の周期のログ値の既定
    _p_local_ratio: float | None = None
    _p_gain_div: float | None = None
    # 2026-11-08 ProblemReport_20261108 段1・2 の既定（C10 だけの最小の _ModeRun でも動くように）
    _ho_on = False
    # 段6e: coast_assist_accel_no_play で min に置いている最中か／今の周期の _handover_p の結果
    _ho_accel_parked = False
    _ho_p_cache: tuple[float, float | None, float | None] | None = None
    _pf_on = False
    _pf: PlayFloor | None = None
    # 段8-a・段8-b の既定（__init__ を通らない最小の _ModeRun でも読めるように）
    launch_hold: LaunchMoveHold | None = None
    _launch_hold_pct: float | None = None
    fb_no_floor: bool = False
    # 2026-10-30 段4: 保持の場面（off のまま ＝ 今と同じ）
    hold: HoldSceneSetup | None = None
    hold_scene_cycles: int = 0
    hold_lead_in_cycles: int = 0  # 段11: うち上りの周期
    hold_launch_band_cycles: int = 0  # 2026-10-31 案 B: うち発進のブレーキの帯の周期
    # 2026-11-03 案③（low_speed_keep_enabled。off のまま ＝ 今と同じ）
    _keep_anchor: tuple[float, float] | None = None  # (u0 [%], a0 [km/h/s])
    _keep_after_stop: bool = False  # 停車保持の行の後（発進の準備）。基準が V_top を超えたら戻す
    keep_cycles: int = 0
    # 2026-11-03 停車前の踏み増し（stop_tail_ramp_enabled。off のまま ＝ 今と同じ）
    stop_tail_cycles: int = 0  # 計画の stop_tail の行の周期
    stop_tail_clipped_cycles: int = 0  # うち C10 の P の浅くする向きを 0 にした周期
    # 2026-11-04 停車へ向かう所のブレーキを戻さない（stop_approach_no_release。off ＝ 今と同じ）
    stop_keep_prev_pct: float | None = None  # 前の周期の最終のブレーキ指令（区間の外は None）
    stop_keep_zone_cycles: int = 0
    stop_keep_held_cycles: int = 0
    stop_keep_released_cycles: int = 0
    # 2026-11-05 段15 遅すぎのとき少しずつ戻す（stop_approach_step_release。off ＝ 今と同じ）
    step_release_stepped_cycles: int = 0  # 少し戻した回数
    step_release_wait_cycles: int = 0
    step_release_again: int = 0  # うち、同じ区間で待ちの後にもう一度戻した回数
    step_release_amount_sum: float = 0.0
    step_release_amount_max: float = 0.0
    step_release_floor_blocked: int = 0  # 戻す条件は満たしたが前の指令が下限以下で戻せなかった周期
    # 2026-11-30 ProblemReport_20261130 段3（cross_pedal_enabled。off のまま ＝ 今と同じ）
    _cross_on: bool = False
    _cross_dir: int = 0  # 反対のペダルへ移っている間 +1 アクセル・−1 ブレーキ・0 移っていない
    _cross_now: int | None = None  # ログ cross_active
    _cross_pred_dev: float | None = None  # ログ cross_pred_dev_kmh
    cross_events_accel: int = 0  # 移り始めた回数
    cross_events_brake: int = 0
    cross_cycles_accel: int = 0  # 移っていた周期数
    cross_cycles_brake: int = 0
    # 2026-10-27 段3 P3・段6 P1・段7 P2 の既定（false のまま ＝ 今と同じ）
    fb_ref0_no_deeper: bool = False
    fb_ref0_cut_cycles: int = 0
    fb_ref0_cut_pct_sum: float = 0.0
    band_cap_pct: float | None = None  # None ＝ 機能が off（または meta に刻みが無く働かない）
    band_cap_top_kmh: float = 7.5
    band_cap_cycles: int = 0
    band_cap_pct_sum: float = 0.0
    stop_end_monotone: bool = False
    stop_end_prev_effort: float | None = None
    stop_end_monotone_cycles: int = 0
    stop_end_monotone_pct_sum: float = 0.0

    def __init__(
        self,
        hw: ResearchHardware,
        cfg: ResearchConfig,
        setup: ModeDriveSetup,
        log: SessionLog,
        duration_s: float,
        section: str = SECTION_MODE_DRIVE,
        no_speed_abort: tuple[float, float] | None = None,
        button_plan: ModeButtonPlan | None = None,
        pause_setup_factory: Callable[[float], ModeDriveSetup] | None = None,
    ) -> None:
        self.hw = hw
        self.cfg = cfg
        self.pause_setup_factory = pause_setup_factory
        self.section = section  # CSV の section 列（FEL の学習用パターンは別の名前）
        self.ff = setup.ff
        self.mode = setup.mode
        self.ref = ReferenceSpeed(setup.mode)  # 元の基準（KPI・偏差の記録・停車の判定・安全網）
        # 目標の基準（段3。開度の列と同じもの。σ=0 なら self.ref と同じ値）
        self.ref_t = (
            setup.target_ref if setup.target_ref is not None
            else make_target_reference(
                setup.mode, cfg.feedforward.ref_smooth_sigma_s, cfg.feedforward.ref_smooth_max_kmh,
                cfg.feedforward.ref_smooth_brake_from_kmhs,
                cfg.feedforward.ref_smooth_brake_to_kmhs,
                cfg.feedforward.ref_smooth_brake_side)
        )
        self.log = log
        self.duration_s = duration_s
        self.interval_s = cfg.control.loop_interval_s
        self.overcurrent_ma = _overcurrent_limit_ma(hw)
        self.governor = DecelGovernor(
            max_decel_g=cfg.vehicle.max_decel_g,
            reduce_step_pct=cfg.mode_drive.governor_reduce_step_pct,
            enabled=cfg.mode_drive.decel_governor,
            release_frac=cfg.mode_drive.governor_release_frac,
            raise_step_pct=cfg.mode_drive.governor_raise_step_pct,
        )
        self.accel_standby, self.brake_standby = standby_openings(cfg)
        self.arbiter = PedalArbiter(
            cfg.arbiter,
            accel_deadband_pct=cfg.vehicle.min_accel_opening_pct,
            brake_deadband_pct=cfg.vehicle.min_brake_opening_pct,
            max_accel_opening=cfg.vehicle.max_accel_opening_pct,
            max_brake_opening=cfg.vehicle.max_brake_opening_pct,
            nominal_dt_s=cfg.control.loop_interval_s,
        )
        self.arbiter.reset()
        self._prev_now: float | None = None  # 調停の dt 用（前サイクルの時刻）
        # V2: C5 だけが使う実測車速の履歴（過去ホライズンの最大値ぶんだけ保持すればよい）
        self.actual_history = ActualSpeedHistory(max(self.ff.past_horizons, default=1.0) + 0.5)
        self.cycles = 0
        self.overruns = 0
        self.governor_cycles = 0
        # 実開度の安全網: 前の周期のまとめ読みの実開度（None は未取得 = 止めない）
        self.interlock: InterlockStats | None = (
            InterlockStats(period_s=self.interval_s) if cfg.mode_drive.pedal_interlock_enabled
            else None
        )
        # C10（偏差の上乗せ）: C10 のときだけ集計を持つ
        self.c10: C10Stats | None = (
            C10Stats(period_s=self.interval_s)
            if isinstance(self.ff, DeviationForwardFeedforward) else None
        )
        self._c10_prev_clamped = False
        # 段6d: C10 の偏差の積分 I（C10 で、どちらかの側が on のときだけ）
        fm_ci = cfg.forward_map
        self.c10_int: C10Integral | None = (
            C10Integral(
                brake_on=fm_ci.c10_integral_brake, accel_on=fm_ci.c10_integral_accel,
                ti_coef=fm_ci.c10_integral_ti_coef,
                low_speed=fm_ci.c10_integral_low_speed,
            )
            if self.c10 is not None and (fm_ci.c10_integral_brake or fm_ci.c10_integral_accel)
            else None
        )
        self._ci_pct: float | None = None  # 今の周期の c10_effort のうち I の分 [%]
        self._ci_kmhs: float | None = None  # 今の周期の a_I [km/h/s]
        self._ci_prev_t: float | None = None
        self._ci_dt_s = 0.0  # 今の周期の I の dt（_c10_offset が決め、_coast_assist も使う）
        self._ci_active = False  # 今の周期が I を貯める行か
        self._ci_clamped = False  # 今の周期に min で浅く切られた
        self._ci_deep = False  # 今の周期に上限で深く切られた
        # C11（DOB）: C11 のときだけ推定器と集計を持つ
        self.dob: PedalDisturbanceObserver | None = None
        self.dob_stats: DobStats | None = None
        self._dob_effort: float | None = None  # 今の周期の上乗せのうち DOB の分 [%]
        if isinstance(self.ff, DisturbanceObserverFeedforward):
            # fwd_data → ff_bias → mode_report → mode_drive の循環を避けるため、ここで読む
            from src.robot.core.fwd_data import RELEASE_WINDOW_S  # noqa: PLC0415

            self.dob = PedalDisturbanceObserver(
                self.ff.table,
                tq_accel_s=self.ff.tq_accel_s, tq_brake_s=self.ff.tq_brake_s,
                lag_accel_s=self.ff.dob_lag_accel_s, lag_brake_s=self.ff.dob_lag_brake_s,
                release_window_s=RELEASE_WINDOW_S,
                tq_fast_accel_s=self.ff.tq_fast_accel_s, tq_fast_brake_s=self.ff.tq_fast_brake_s,
                fast_need_kmhs=self.ff.dob_fast_need_kmhs,
                split_low=cfg.forward_map.dob_split_low_speed,
            )
            self.dob_stats = DobStats(period_s=self.interval_s)
        # C12（惰行の補助）: C12 のときだけ状態機械と集計を持つ
        self.coast: Any = None
        self.coast_settings: str | None = None
        self._coast_effort = 0.0  # 今の周期の惰行の補助の開度 [%]（補助しない周期は 0）
        if isinstance(self.ff, CoastAssistFeedforward):
            from src.robot.core.coast_assist import CoastAssist  # noqa: PLC0415

            plan = self.ff.plan
            self.coast = CoastAssist(
                plan.effort_pct, plan.flag, plan.t_s, **coast_params(self.ff, cfg)
            )
            self.coast_settings = coast_settings_of(self.ff, cfg)
        # C13（予測器・車速のフィルタ。2026-10-19 段2u）: C13 で predictor_enabled のときだけ
        self.pred: SpeedFilterPredictor | None = None
        self._speed_est: float | None = None  # 今の周期のフィルタの推定車速（DOB の実加速度に使う）
        self._speed_pred: float | None = None  # 今の周期の L 秒先の予測（使わない周期は None）
        # 今の周期の予測の偏差（基準の L 秒先 − 予測。使わなければ None）
        self._pred_dev: float | None = None
        self._pred_row_dev: float | None = None  # ログ用: P の上乗せに使った偏差
        self._first_hold = True  # 走行の最初の停車保持の間か（フィルタの R を測る）
        if isinstance(self.ff, PredictorFeedforward) and self.ff.predictor_enabled:
            assert self.dob is not None
            meta = self.ff.table.meta
            if self.ff.filter_q is not None:
                accel_var, note = self.ff.filter_q, f"yaml の上書き σ_a² {self.ff.filter_q:g}"
            else:
                accel_var, note = accel_error_var_from_meta(meta, self.ff.filter_accel_sigma)
            coast_lag = meta.get("coast_lag_s")
            self.pred = SpeedFilterPredictor(
                self.dob, period_s=self.interval_s, accel_var=accel_var,
                r_override=self.ff.filter_r, r_floor=self.ff.filter_r_floor,
                lag_accel_s=self.ff.dob_lag_accel_s, lag_brake_s=self.ff.dob_lag_brake_s,
                coast_lag_s=self.ff.dob_lag_accel_s if coast_lag is None else float(coast_lag),
                accel_var_note=note,
            )
        # C14（停車の最後のブレーキの下限。2026-10-19 段3a）: C14 のときだけ
        self.cfloor: CreepFloor | None = (
            make_creep_floor(self.ff, cfg, setup.mode)
            if isinstance(self.ff, CreepFloorFeedforward) else None
        )
        # C15（停A・停C。2026-10-20 段4-2）: C15 のときだけ
        self.stop_end: StopEndP | None = None
        self.stop_lead_stats: StopLeadStats | None = None
        self._stop_lead_now: bool | None = None  # 今の周期が停A の行か（C15 以外は None）
        self._stop_end_tau_s: float | None = None  # 今の周期の停C の τ（区間外は None）
        # 段3: 停C の P の偏差の先読み（C13 が有効なときは使わない）
        self._stop_pred_tp_s = None
        self._stop_pred_dev = None
        self._stop_speed_win: deque[tuple[float, float, float]] = deque()  # (t, CAN 車速, ref_t)
        # 2026-11-09 段2・4: 小さい偏差の帯と D。今の周期のログ値（掛けない行・off は None）と、
        # D の実測の加速度の窓（毎周期更新。c10_d_term が on のときだけ）
        self._sdb_p_kmh: float | None = None
        self._d_term_kmh: float | None = None
        self._d_accel_kmhs: float | None = None
        self._p_local_ratio: float | None = None  # 段9: C10 の P の局所の効き（掛けない行は None）
        self._p_gain_div: float | None = None
        self._p_lag_kmh: float | None = None  # PDCA-8-3: P の偏差の 1 次の遅れの状態
        self._d_win: deque[tuple[float, float]] = deque()  # (t, 制御に使っている車速)
        # 段12c: filter の状態（前の周期の (t, 車速)・フィルタ後の加速度。2 点そろうまで None）
        self._d_prev: tuple[float, float] | None = None
        self._d_af: float | None = None
        if cfg.forward_map.stop_end_accel_pred_enabled and self.pred is None:
            self._stop_pred_tp_s = stop_end_pred_tp_s(cfg, self.ff)
        if isinstance(self.ff, StopEndFeedforward):
            self.stop_end = make_stop_end(self.ff, cfg, setup.mode)
            self.stop_lead_stats = StopLeadStats(period_s=self.interval_s)
        # 段6 C: 発進の途中は FB もブレーキを深くしない（設定が true のときだけ働く）
        self.midway_fb_no_deeper = bool(cfg.forward_map.launch_midway_fb_no_deeper)
        self.midway_fb_cut_cycles = 0  # 抑えた周期数
        self.midway_fb_cut_pct_sum = 0.0  # 抑えた量（ブレーキの深さ [%]）の合計
        # 段3 P3: 基準 0 の行は FB もブレーキを深くしない（forward_map.fb_no_deeper_at_ref_zero）
        self.fb_ref0_no_deeper = bool(cfg.forward_map.fb_no_deeper_at_ref_zero)
        self.fb_ref0_cut_cycles = 0
        self.fb_ref0_cut_pct_sum = 0.0
        # 段6 P1: 動き出す開度の帯の P を cap に抑える（forward_map.fb_breakaway_band_cap）
        self.band_cap_pct, self.band_cap_top_kmh, _band_text = band_cap_of(cfg, self.ff)
        self.band_cap_cycles = 0
        self.band_cap_pct_sum = 0.0
        # 段7 P2: 停C の区間のブレーキ指令を浅くしない（forward_map.stop_end_brake_monotone）
        self.stop_end_monotone = bool(cfg.forward_map.stop_end_brake_monotone)
        self.stop_end_prev_effort = None
        self.stop_end_monotone_cycles = 0
        self.stop_end_monotone_pct_sum = 0.0
        # 段8-a: 基準 0 で動き出したら離しを止めて待つ（forward_map.launch_move_hold）
        self.launch_hold = None
        self._launch_hold_pct = None
        if isinstance(self.ff, ForwardMapFeedforward):
            self.launch_hold, _text = make_launch_hold(cfg, self.ff, self.ff.plan)
            if self.launch_hold is not None:
                self._launch_hold_pct = 0.0
        # 段8-b: P・惰行の補助の表の引き直しだけ A2 を外す（forward_map.fb_no_breakaway_floor）
        self.fb_no_floor = bool(cfg.forward_map.fb_no_breakaway_floor)
        # 2026-11-08 ProblemReport_20261108 段1: C10 の行の遊びの下限（c10_play_floor）。
        # 段2 の handover の行も同じ下限を使うので、どちらかが true なら下限を引く道具を持つ
        fm_pf = cfg.forward_map
        self._ho_on = bool(
            fm_pf.coast_assist_handover and self.coast is not None
            and self.c10 is not None and self.dob is not None
        )
        self._pf_on = bool(fm_pf.c10_play_floor and self.c10 is not None)
        self._pf: PlayFloor | None = None
        if (self._pf_on or self._ho_on) and isinstance(self.ff, ForwardMapFeedforward):
            self._pf = PlayFloor(
                self._fb_table(), rise_kmhs=fm_pf.play_floor_rise_kmhs,
                margin_pct=fm_pf.preposition_margin_pct,
                accel_min_pct=cfg.vehicle.min_accel_opening_pct,
                brake_min_pct=cfg.vehicle.min_brake_opening_pct, period_s=self.interval_s,
            )
        # 今の周期の下限の記録 (accel か, 下限の effort, 止めたか, 持ち上げた量)。掛けない行は None
        self._pf_row: tuple[bool, float, bool, float] | None = None
        # 段2: handover。窓（t, CAN 車速, ref_t）と、ペダルごとの Tp ＝ 遅れ ＋ 窓 ÷ 2
        self._ho_win: deque[tuple[float, float, float]] = deque()
        self._ho_tp: dict[str, float | None] = {}
        if self._ho_on:
            win_s = cfg.decel_stop.slope_window_s
            self._ho_tp = {
                PEDAL_ACCEL: (
                    None if self.ff.dob_lag_accel_s is None  # type: ignore[attr-defined]
                    else float(self.ff.dob_lag_accel_s) + win_s / 2.0  # type: ignore[attr-defined]
                ),
                PEDAL_BRAKE: (
                    None if self.ff.dob_lag_brake_s is None  # type: ignore[attr-defined]
                    else float(self.ff.dob_lag_brake_s) + win_s / 2.0  # type: ignore[attr-defined]
                ),
            }
        self._ho_at_floor = False  # 前の周期の handover の開度が下限にいたか
        # 2026-11-30 段3: 大きな偏差で反対のペダルへ移る（forward_map.cross_pedal_enabled）。
        # handover が off でも窓を進める独自の窓（t, CAN 車速, ref_t）を持つ
        self._cross_on = bool(
            cfg.forward_map.cross_pedal_enabled and self.c10 is not None
            and isinstance(self.ff, DeviationForwardFeedforward)
        )
        self._cross_win: deque[tuple[float, float, float]] = deque()
        self._cross_dir = 0
        self._cross_now = None
        self._cross_pred_dev = None
        self.cross_events_accel = self.cross_events_brake = 0
        self.cross_cycles_accel = self.cross_cycles_brake = 0
        self._ho_now: int | None = None  # ログ coast_handover
        self._ho_p_now: float | None = None  # ログ coast_pred_dev_kmh
        # 段4: 保持の場面の PI（forward_map.hold_pi_enabled）
        self.hold = make_hold_scene(cfg, self.ff, self.mode)
        self.hold_scene_cycles = 0
        self.hold_lead_in_cycles = 0
        self.hold_launch_band_cycles = 0
        self._hold_speed_win: deque[tuple[float, float]] = deque()  # 段13: (t, CAN 車速)
        self._last_accel_actual: float | None = None
        self._last_brake_actual: float | None = None
        self._keep_anchor = None
        self._keep_after_stop = False
        self.keep_cycles = 0
        self.stop_tail_cycles = 0
        self.stop_tail_clipped_cycles = 0
        self.stop_keep_prev_pct = None
        self.stop_keep_zone_cycles = 0
        self.stop_keep_held_cycles = 0
        self.stop_keep_released_cycles = 0
        # 段15: 少しずつ戻す（off は None）。効き・L・待つ周期数は pkl の meta から
        self._step_setup = step_release_setup(
            cfg, getattr(self.ff, "table", None)
        ) if isinstance(self.ff, ForwardMapFeedforward) else None
        self._step_dev_hist: deque[float] = deque(maxlen=5)  # 偏差（4 周期 ＝ 0.2 s の差分用）
        self._step_wait_left = 0
        self._step_episode_count = 0  # 今の区間で戻した回数（区間を出たら 0）
        self.step_release_stepped_cycles = 0
        self.step_release_wait_cycles = 0
        self.step_release_again = 0
        self.step_release_amount_sum = 0.0
        self.step_release_amount_max = 0.0
        self.step_release_floor_blocked = 0
        # 2026-11-06 発進の帯の FB（launch_band_step_fb。off は None）。効き・L・待ち・上限・下限
        self._lbs_setup = launch_band_step_setup(
            cfg, getattr(self.ff, "table", None)
        ) if isinstance(self.ff, ForwardMapFeedforward) else None
        self._lbs_dev_hist: deque[float] = deque(maxlen=5)  # 偏差（毎周期。0.2 s の差分用）
        # 前の周期の FF からの上乗せ（出す開度 − FF。帯の外は None ＝ 帯の最初の周期で 0）
        self._lbs_prev_out: float | None = None  # 前の周期の出す開度・FF（帯の外は None）
        self._lbs_prev_ff: float | None = None
        self._lbs_wait_left = 0
        self.lbs_code_cycles: dict[int, int] = {}
        self.lbs_raise_count = 0
        self.lbs_raise_max = 0.0
        self.lbs_cap_hits = 0
        self.lbs_hold_open_cycles = 0  # 見込み > +band で開度そのものを保った周期（段12）
        self.lbs_offset_max = 0.0  # 上乗せの最大・最小
        self.lbs_offset_min = 0.0
        # 2026-11-07 段16 型 A（launch_breakaway_observed。off は None）:
        # 発進ごとに動き出す開度を測る。
        # 対象は帯のある発進の並び（launch_prep の連なりで帯の行を含むもの。型 C は対象外）
        self._obs: LaunchBreakawayObserver | None = None
        self._obs_seq: np.ndarray | None = None
        if (
            cfg.forward_map.launch_breakaway_observed and self._lbs_setup is not None
            and isinstance(self.ff, ForwardMapFeedforward)
        ):
            self._obs = LaunchBreakawayObserver()
            self._obs_seq = launch_band_seq_rows(
                self.ff.plan.launch_prep, self.ff.plan.launch_band
            )
        # 2026-11-07 段16 B-2（launch_band_shift）: 計画が選んだ δ だけ実行中の帯の区間を伸ばす。
        # 伸ばした行の帯の FF は元の最後の周期の値のまま（_band_ext で時刻を差し替える）
        self._band_ext: list[tuple[float, float]] = []
        if (
            cfg.forward_map.launch_band_shift and self.hold is not None
            and self.hold.launch_bands and isinstance(self.ff, ForwardMapFeedforward)
        ):
            ls = self.ff.plan.launch_shift
            if ls is not None and ls.band_events:
                self.hold.launch_bands, self._band_ext = stretch_launch_bands(
                    self.hold.launch_bands, ls.band_events, self.interval_s
                )
        # 2026-11-08 段20 B-1（launch_band_late_release。off は None）: 帯の発進ごとに
        # 戻る周期数 R を測り、帯の最後の周期で、アクセルまでの空きの分だけ実行中の帯の区間を伸ばす
        self._ret_obs: BandReturnObserver | None = None
        self._b1_rows: list[tuple[float, float, int]] = []  # 伸ばした周期（最初の・最後の時刻, s）
        self._b1_pending_end: float | None = None  # 伸ばした帯の新しい最後の周期（再判定しない）
        self.b1_launches = 0  # 判定した帯の発進の数
        self.b1_extended: list[int] = []  # 伸ばした発進の s
        if (
            cfg.forward_map.launch_band_late_release and self._lbs_setup is not None
            and self.hold is not None and isinstance(self.ff, ForwardMapFeedforward)
        ):
            self._ret_obs = BandReturnObserver(
                INTERLOCK_TOL_PCT, cfg.vehicle.min_brake_opening_pct
            )
        self._keep_brake_win: deque[tuple[float, float]] = deque()  # 案③: (t, 実ブレーキ開度)
        self._keep_speed_win: deque[tuple[float, float]] = deque()  # 案③: (t, CAN 車速)
        self._accel_blocked = False
        self._brake_blocked = False
        self.cycle_ms: list[float] = []  # 全周期の処理時間（A7 の関門: 周期を超えないか）
        self.samples: list[DriveSample] = []
        self._accel_cmd: int | None = None
        self._brake_cmd: int | None = None
        self._deviation_since: float | None = None
        # 手順 24: 基準車速が出ても車速が出ないときの中止（None なら何もしない。手順 3 など）
        self._no_speed = None if no_speed_abort is None else NoSpeedWatch(*no_speed_abort)
        # 手順 24: モード中にボタンを押す予定（None なら何もしない。手順 3 など）
        self.button_plan = button_plan
        self.button_hold_s = 0.0  # モードの時刻を止めていた秒数の合計
        self._ready_task: asyncio.Task[None] | None = None
        self._d_task: asyncio.Task[None] | None = None
        self._d_finished_at: float | None = None
        self._hold_t: float | None = None  # 止めている間の、止めたときのモードの時刻
        self.max_abs_dev = 0.0
        self._next_print = 0.0
        self._segment = ""
        # アクチュエータ脱落の安全網（アラーム確認・電流ゼロ継続。axis_safety.py）
        self.safety = AxisSafetyNet(self.interval_s)

    async def run(self) -> float:
        """モード終わり（または duration_s）まで回し、走った秒数を返す。異常は DriveError。"""
        installed = self._install_pause_signals()
        try:
            if self.button_plan is not None:
                try:
                    return await self._run_loop()
                finally:
                    await self._cancel_button_tasks()
            return await self._run_loop()
        finally:
            self._pause_discard_build()  # 作っている途中なら結果を捨てる（警告なし）
            for sig in installed:
                with contextlib.suppress(Exception):
                    asyncio.get_running_loop().remove_signal_handler(sig)

    # ── 一時停止（段11） ──

    def request_pause(self) -> None:
        """一時停止を求める（SIGUSR1 のハンドラ。次の周期の頭で受け付ける）。"""
        self._pause_req, self._resume_req = True, False

    def request_resume(self) -> None:
        """再開を求める（SIGUSR2 のハンドラ）。一時停止中でなければ無視する。"""
        self._resume_req, self._pause_req = True, False

    def _install_pause_signals(self) -> list[int]:
        loop = asyncio.get_running_loop()
        installed: list[int] = []
        for sig, handler in (
            (signal.SIGUSR1, self.request_pause), (signal.SIGUSR2, self.request_resume),
        ):
            try:
                loop.add_signal_handler(sig, handler)
                installed.append(sig)
            except (NotImplementedError, RuntimeError, ValueError):
                pass  # 主スレッド以外などでは入れない（一時停止なしで走る）
        return installed

    def _pause_allowed(self) -> bool:
        """手順 24 は D を押し終えるまで一時停止を受け付けない（停車保持のまま D を待つ間）。"""
        return self.button_plan is None or self._d_finished_at is not None

    def _build_pause_run(self, v_hold: float, base_section: str | None = None) -> _ModeRun:
        """一時停止用の _ModeRun を作る（定速モード・本体と同じ設定。表示は捨てる）。

        別スレッドから呼ばれる。本体の section は作っている間 _PAUSE 付きに替わるので、
        元の section は base_section で受け取る。
        """
        factory = self.pause_setup_factory or (lambda v: default_pause_setup(self.cfg, v))
        with mute_this_thread_stdout():
            setup = factory(v_hold)
            sub = _ModeRun(
                self.hw, self.cfg, setup, self.log, PAUSE_PLAN_S,
                section=(self.section if base_section is None else base_section)
                + PAUSE_SECTION_SUFFIX,
            )
        # 本体と同じ部品・同じ記録先を使う（片足ルール・実開度の安全網・ガバナー・調停を引き継ぐ）
        sub.arbiter = self.arbiter
        sub.governor = self.governor
        sub.safety = self.safety
        sub.interlock = self.interlock
        sub.samples = self.samples
        sub.cycle_ms = self.cycle_ms
        sub._no_speed = None  # noqa: SLF001
        sub._next_print = math.inf  # noqa: SLF001 - 状態の表示は本体の say だけ
        return sub

    def _timed_build_pause_run(self, v_hold: float, base_section: str) -> tuple[_ModeRun, float]:
        """別スレッドで走る本体: 一時停止用の制御と、作るのにかかった秒数を返す。"""
        started = time.perf_counter()
        sub = self._build_pause_run(v_hold, base_section)
        return sub, time.perf_counter() - started

    def _pause_share(self, src: _ModeRun, dst: _ModeRun) -> None:
        for name in _PAUSE_SHARED_ATTRS:
            setattr(dst, name, getattr(src, name))

    @staticmethod
    def _swallow_build_result(task: asyncio.Future[object]) -> None:
        """捨てた作り込みの結果・例外を拾う（未処理例外の警告を出さない）。"""
        if not task.cancelled():
            task.exception()

    def _pause_discard_build(self) -> None:
        """作っている途中のタスクの結果を捨てる（再開・走行の終わり・例外のとき）。"""
        task = self._pause_build_task
        self._pause_build_task = None
        if task is not None:
            task.add_done_callback(self._swallow_build_result)
        if self._pause_section0 is not None:
            self.section = self._pause_section0
            self._pause_section0 = None
            self._pause_log_t = None

    async def _pause_begin(self, t: float) -> None:
        """一時停止が押された周期: モードの時刻 t をその場で止め、保つ車速の制御を別スレッドで作る。

        2026-11-16 実機 1 回目: 別スレッドで作る間に本体のモードの時刻が進み、減速する基準に
        車が追従した（作るのに 2.7 秒）。次に押された周期の中で同期で作ったら、実機で 0.41 秒
        イベントループが止まり、CAN の受信が途切れて 0.4 秒の古さの判定で非常停止になった
        （2026-11-23 ProblemReport_20261123 ①）。今は、先にモードの時刻 t を止めてから別スレッドで
        作る。作っている間は本体の制御を止めた時刻の基準のまま毎周期回し（CAN を読み続ける・
        この間の行は一時停止の行）、作り終えたら _pause_cycle で一時停止用の制御へ切り替える。
        再開はここ（基準 ≒ 保つ車速）から続く。
        """
        try:
            speed = await self.hw.can.read_speed()
        except Exception as exc:
            raise DriveError(f"CAN 車速を読めません（{type(exc).__name__}: {exc}）") from exc
        v_hold = pause_hold_speed(speed)
        self._paused = True
        self._pause_t = t
        self._pause_real0 = asyncio.get_running_loop().time()
        self.pause_count += 1
        self.pause_build_cycles = 0
        self._pause_v_hold = v_hold
        # 作っている間の行は一時停止の扱い（KPI 外）
        self._pause_section0 = self.section
        self.section = self._pause_section0 + PAUSE_SECTION_SUFFIX
        self._pause_log_t = t
        self._pause_build_task = asyncio.ensure_future(
            asyncio.to_thread(self._timed_build_pause_run, v_hold, self._pause_section0)
        )
        say(
            f"  [一時停止] 受け付けました。モードの時刻 {t:.2f}s で止めます"
            f"（車速 {speed:.2f} km/h・"
            f"基準 {self.ref.at(t):.2f} km/h）。保つ車速 {v_hold:.2f} km/h"
            + ("（停車保持）" if v_hold == 0.0 else "")
            + "・保つ制御を別スレッドで作ります"
        )

    def _pause_switch_if_built(self) -> None:
        """作り終えていれば一時停止用の制御へ切り替える（毎周期の頭）。失敗は DriveError。"""
        task = self._pause_build_task
        if task is None or not task.done():
            return
        assert self._pause_t is not None
        self._pause_build_task = None
        try:
            sub, build_s = task.result()
        except Exception as exc:
            self._pause_discard_build()
            raise DriveError(f"一時停止の制御を作れません（{type(exc).__name__}: {exc}）") from exc
        t = self._pause_t
        # 本体の section・時刻の印を元へ戻す（以後の行は sub が _PAUSE 付きで書く）
        assert self._pause_section0 is not None
        self.section = self._pause_section0
        self._pause_section0 = None
        self._pause_log_t = None
        sub._pause_log_t = t  # noqa: SLF001
        sub._segment = self.cfg.modes.segment_at(t)  # noqa: SLF001
        self.pause_build_s = build_s
        self._pause_run = sub
        self._pause_real0 = asyncio.get_running_loop().time()
        say(
            f"  [一時停止] 保つ制御に切り替えました。保つ車速 {self._pause_v_hold:.2f} km/h"
            f"・制御を作るのに {build_s:.2f} 秒"
            f"（作っている間 {self.pause_build_cycles} 周期）"
        )

    async def _pause_cycle(self, now: float) -> None:
        """一時停止中の 1 周期。作っている間は本体の _cycle（時刻は止めたまま）、
        作り終えたら定速モードの _ModeRun._cycle を回す。"""
        self._pause_switch_if_built()
        sub = self._pause_run
        if sub is None:
            assert self._pause_t is not None
            await self._cycle(self._pause_t, now)
            self.pause_build_cycles += 1
            self.pause_cycles += 1
            return
        # 定速モードの外（長い一時停止）は、開度の列も基準も最後の値のまま（定速なので同じ値）
        tau = PAUSE_T0_S + (asyncio.get_running_loop().time() - self._pause_real0)
        self._pause_share(self, sub)
        await sub._cycle(tau, now)  # noqa: SLF001
        self._pause_share(sub, self)
        self.pause_cycles += 1

    async def _pause_exit(self) -> float:
        """再開する: 一時停止用の制御を畳んで、止めたときのモードの時刻を返す。

        作っている途中なら、作り終えるのを待たず結果を捨てて再開する。
        """
        assert self._pause_t is not None
        t_p = self._pause_t
        try:
            speed = await self.hw.can.read_speed()
        except Exception as exc:
            raise DriveError(f"CAN 車速を読めません（{type(exc).__name__}: {exc}）") from exc
        held_s = asyncio.get_running_loop().time() - self._pause_real0
        building = self._pause_build_task is not None
        self._pause_discard_build()
        self._paused = False
        self._pause_run = None
        self._pause_t = None
        say(
            f"  [一時停止を解除] モードの時刻 {t_p:.2f}s から再開します"
            f"（{held_s:.1f} 秒止めました・車速 {speed:.2f} km/h・"
            f"基準 {self.ref.at(t_p):.2f} km/h）"
            + ("・制御を作っている途中で再開（結果は捨てました）" if building else "")
        )
        return t_p

    async def _run_loop(self) -> float:
        loop = asyncio.get_running_loop()
        started = loop.time()
        next_tick = started
        hold_total = 0.0  # 手順 24: モードの時刻を止めていた秒数（button_plan なしは常に 0）
        pause_total = 0.0  # 一時停止でモードの時刻を止めていた秒数（受信なしは常に 0）
        while True:
            now = loop.time()
            t = now - started - hold_total - pause_total
            if self._paused:
                assert self._pause_t is not None
                t = self._pause_t  # 一時停止中はモードの時刻を止める
            holding = False
            if self.button_plan is not None:
                prev_hold_t = self._hold_t
                holding = await self._button_step(now - started, t, now)
                held_t = self._hold_t if holding else prev_hold_t
                if held_t is not None:
                    # 止めている間（と再開する周期）は、モードの時刻を止めた時刻に固定する
                    hold_total = now - started - pause_total - held_t
                    self.button_hold_s = hold_total
                    t = held_t
            if t >= self.duration_s:
                return t
            if not holding:
                if self._pause_req:
                    self._pause_req = False
                    if self._paused:
                        pass  # 一時停止中の二重の要求は無視
                    elif self._pause_allowed():
                        await self._pause_begin(t)
                    else:
                        say("  [一時停止] D を押し終えるまでは受け付けません（無視しました）")
                elif self._resume_req:
                    self._resume_req = False
                    if self._paused:
                        t = await self._pause_exit()
                        pause_total = loop.time() - started - hold_total - t
                        self.pause_total_s = pause_total
                if self._paused:
                    await self._pause_cycle(loop.time() - hold_total)
                    self.cycles += 1
                else:
                    # モードの時刻の連続のため、止めていた分を now からも引いて渡す
                    # （一時停止の分は引かない: 調停・ガバナーの時刻は途切れさせない）
                    await self._cycle(t, loop.time() - hold_total)
                    self.cycles += 1
            next_tick += self.interval_s
            now = loop.time()
            if now - next_tick > self.interval_s:
                self.overruns += 1  # 1 周期以上遅れた: まとめて取り返さず次の周期から数え直す
                next_tick = now
            await asyncio.sleep(max(0.0, next_tick - now))

    async def _button_step(self, elapsed: float, t: float, now: float) -> bool:
        """手順 24: 1 周期分のボタン処理。モードの時刻を止める周期なら True。

        elapsed は走り始めからの実時間、t は今のモードの時刻。Ready は 0 秒、D は elapsed が
        `d_press_at_s` 以降で Ready の押下が終わってから押す（止めている間も実時間で進む）。
        """
        plan = self.button_plan
        assert plan is not None
        if self._ready_task is None:
            say(f"  [手順 24] 0 秒: Ready（スタート短押し）を始めます（モードの時刻 {t:.2f}s）")
            self._ready_task = asyncio.create_task(plan.ready_press())
        if (
            self._d_task is None
            and elapsed >= plan.d_press_at_s
            and self._ready_task.done()
        ):
            say(f"  [手順 24] {elapsed:.2f} 秒: D を押します（モードの時刻 {t:.2f}s）")
            self._d_task = asyncio.create_task(plan.d_press())
        for task in (self._ready_task, self._d_task):
            if task is not None and task.done() and not task.cancelled():
                exc = task.exception()
                if exc is not None:
                    raise DriveError(
                        f"ボタンを押せませんでした（{type(exc).__name__}: {exc}）"
                    ) from exc
        if self._d_task is not None and self._d_task.done() and self._d_finished_at is None:
            self._d_finished_at = now
        d_done = (
            self._d_finished_at is not None and now - self._d_finished_at >= plan.after_d_wait_s
        )
        if d_done or plan.hold_at_s is None:
            if self._hold_t is not None:
                say(
                    f"  [手順 24] D 済み: モードの時刻 {self._hold_t:.2f}s から再開します"
                    f"（{self.button_hold_s:.2f} 秒止めました）"
                )
                self._hold_t = None
            return False
        if self._hold_t is None and t >= plan.hold_at_s:
            self._hold_t = t
            say(
                f"  [手順 24] D が間に合わないため、モードの時刻 {t:.2f}s で止めます"
                "（停車保持のまま待ちます）"
            )
        if self._hold_t is None:
            return False
        # 止めている間も CAN の車速を読む（鮮度を保つ）
        try:
            await self.hw.can.read_speed()
        except Exception as exc:
            raise DriveError(f"CAN 車速を読めません（{type(exc).__name__}: {exc}）") from exc
        return True

    async def _cancel_button_tasks(self) -> None:
        """走行が終わった・中止したとき、動いている押下をやめる（press の finally で基準角へ）。"""
        for task in (self._ready_task, self._d_task):
            if task is not None and not task.done():
                task.cancel()
                with contextlib.suppress(asyncio.CancelledError, Exception):
                    await task

    def _ff_inputs(
        self, t: float, ref: float, speed: float
    ) -> tuple[float, list[float], list[float]]:
        """FF へ渡す v0/future/past（V2）。

        C1〜C3 は今まで通り基準車速だけ。C4 は動作点だけ実車速にし、先読み・過去の変化量は
        基準車速のまま（偏差そのものは入れない）。C5 は過去を実測履歴、先読みを基準の絶対値にする
        （`dv = ref(t+h) − v_実測(t)` が自然に出る。KAIZEN 報告書 3 章 結論 8〜10）。
        ただし基準が停車レジームのときは C4・C5 も基準車速だけを返す（下記参照）。
        """
        ff = self.ff
        future = [self.ref.at(t + h) for h in ff.horizons]
        # 停車判定は候補によらず基準車速で行う（C1 に倣う）。v0 を実測にする C4・C5 は
        # 実車速が VEHICLE_STOP_SPEED_KMH を下回らない限り停車保持に入らないため
        # （A8 報告 5 章 #2）。判定の形は predict_effort の停車レジーム（ff_candidate.py）と
        # 同じく最短ホライズンのみ（3 秒先まで見ると発進の 3 秒前に保持ブレーキが解除され、
        # クリープで動き出す。src/domain/control/feedforward.py:211-223 のレビュー指摘 #5）。
        ref_is_stopped = (
            ref <= VEHICLE_STOP_SPEED_KMH and future and future[0] <= VEHICLE_STOP_SPEED_KMH
        )
        if not ff.uses_actual_speed or ref_is_stopped:
            past = [self.ref.at(t - h) for h in ff.past_horizons]
            return ref, future, past
        if ff.candidate == "C5":
            past = [self.actual_history.at(t - h) for h in ff.past_horizons]
        else:  # C4
            future = [speed + (self.ref.at(t + h) - ref) for h in ff.horizons]
            past = [speed + (self.ref.at(t - h) - ref) for h in ff.past_horizons]
        return speed, future, past

    def _select_kwargs(self, t: float, v0: float) -> dict[str, float]:
        """ペダル選択の差し替え引数（ProblemReport_20260929 段3）。

        `pedal_select_mode` が window のときは、窓の傾き G と ref(t+L) を渡す
        （L_b 指定時はブレーキ用に L_b の同じ 2 つも）。
        point のときは、`reach_horizons_s` が空なら `pedal_select_point_s`（hp）先の傾き
        (ref(t+hp) − v0) / hp だけを渡す（惰行加速度は従来どおり v0 で評価するので速度は渡さない。
        モデルの h1 とは独立に先読みを変えられる）。C4 は v0 が実車速で、FF の入力上の偏差が
        ref(t+h) − ref(t) なので、その場合だけ基準を ref(t) にする。到達判定
        （`reach_horizons_s` が空でない）がペダル選択を担うときは何も渡さない。
        """
        ff_cfg = self.cfg.feedforward
        if ff_cfg.pedal_select_mode != "window":
            if ff_cfg.reach_horizons_s:
                return {}
            hp = ff_cfg.pedal_select_point_s
            base = self.ref.at(t) if getattr(self.ff, "candidate", "") == "C4" else v0
            return {"select_accel_kmhs": (self.ref.at(t + hp) - base) / hp}
        center, width = ff_cfg.pedal_select_center_s, ff_cfg.pedal_select_width_s
        kwargs = {
            "select_accel_kmhs": window_slope_kmhs(self.ref.at, t, center, width),
            "select_speed_kmh": self.ref.at(t + center),
        }
        # L_b（ブレーキの判定だけの窓の中心。段2-2）。None なら L と同じ＝何も足さない
        center_b = ff_cfg.pedal_select_brake_center_s
        if center_b is not None:
            kwargs["select_brake_accel_kmhs"] = window_slope_kmhs(self.ref.at, t, center_b, width)
            kwargs["select_brake_speed_kmh"] = self.ref.at(t + center_b)
        return kwargs

    def _stop_tail_now(self, t: float) -> int | None:
        """時刻 t が計画の停車前の踏み増しの行なら 1・違えば 0。off は None。"""
        if not isinstance(self.ff, ForwardMapFeedforward):
            return None
        plan = self.ff.plan
        st = getattr(plan, "stop_tail", None)
        if st is None:
            return None
        return int(bool(st[plan.index_at(t)]))

    def _stop_keep_now(self, t: float) -> int | None:
        """時刻 t が計画の停車へ向かうブレーキを戻さない区間（stop_keep か stop_tail の行）なら 1・
        違えば 0。機能 off（計画に stop_keep なし）は None。"""
        if not isinstance(self.ff, ForwardMapFeedforward):
            return None
        plan = self.ff.plan
        sk = getattr(plan, "stop_keep", None)
        if sk is None:
            return None
        return int(self._in_stop_keep_zone(t))

    def _in_stop_keep_zone(self, t: float) -> bool:
        plan = self.ff.plan  # type: ignore[attr-defined]
        i = plan.index_at(t)
        sk = getattr(plan, "stop_keep", None)
        st = getattr(plan, "stop_tail", None)
        return bool((sk is not None and sk[i]) or (st is not None and st[i]))

    def _plan_band_row(self, t: float) -> bool:
        """2026-11-01 発進のブレーキの帯（案 B）の修正: 時刻 t の計画の行が帯の印つきか。
        計画を持たない FF は区間の条件だけで決める（True）。
        計画があるのに launch_band が無ければ False。"""
        if not isinstance(self.ff, ForwardMapFeedforward):
            return True
        plan = self.ff.plan
        lb = getattr(plan, "launch_band", None)
        if lb is None:
            return False
        if self._b1_in_extension(t):
            return True  # 2026-11-08 段20 B-1: 伸ばした周期も帯として扱う
        return bool(lb[plan.index_at(t)])

    def _b1_rows_at(self, t: float) -> int | None:
        """ログ band_late_rows: 伸ばした周期ならその発進の s・他は None（B-1 off も None）。"""
        tol = 0.5 * self.interval_s
        for a, b, s in self._b1_rows:
            if a - tol <= t <= b + tol:
                return s
        return None

    def _b1_in_extension(self, t: float) -> bool:
        """B-1 で伸ばした周期（計画の印は付いていない）か。"""
        if not self._b1_rows:
            return False
        tol = 0.5 * self.interval_s
        return any(a - tol <= t <= b + tol for a, b, _ in self._b1_rows)

    def _b1_extend_if_last(self, t: float) -> None:
        """2026-11-08 段20 B-1: t が計画の帯の印の最後の周期なら、帯の終わり（次の周期）から計画の
        アクセルの最初の行までの周期数 G を数え、s ＝ max(G − (R_max ＋ 1), 0) 周期だけ実行中の帯の
        区間を伸ばす。伸ばした周期の帯の FF は今までの最後の周期の値のまま（_band_ext）。
        計画のアクセルの行は動かさない。測った R が無い（最初の帯の発進）は s ＝ 0。"""
        assert self.hold is not None and self._ret_obs is not None
        step = self.hold.step_s
        tol = 0.5 * step
        if self._b1_pending_end is not None and abs(self._b1_pending_end - t) <= tol:
            self._b1_pending_end = None  # 伸ばした後の最後の周期（同じ発進。再判定しない）
            return
        plan = self.ff.plan  # type: ignore[attr-defined]
        i = plan.index_at(t)
        lb = plan.launch_band
        # 帯の最後の周期は計画の印で決める（計画のすき間の整理で、印は区間の終わりより手前で
        # 終わることがある）。伸ばした周期（印なし）は対象外
        if self._b1_in_extension(t) or not lb[i] or (i + 1 < len(lb) and lb[i + 1]):
            return
        gap = plan_gap_rows(plan.effort_pct, i)
        s = late_release_rows(gap, self._ret_obs.r_max)
        self.b1_launches += 1
        if s <= 0:
            return
        self.hold.launch_bands, _ = extend_launch_band(self.hold.launch_bands, t, s, step)
        self._band_ext = extend_band_ext(self._band_ext, t, s, step)
        self._b1_rows.append((t + step, t + s * step, s))
        self._b1_pending_end = t + s * step
        self.b1_extended.append(s)

    def _step_release_cycle(
        self, effort: float, *, zone: bool, first: bool, speed: float, ref: float
    ) -> tuple[float, bool, bool, int]:
        """2026-11-05 段15: 遅すぎのとき少しずつ戻す（今の「FF ＋ FB へ飛ぶ戻し」は使わない）の
        1 周期分。偏差の履歴・傾き・判定・集計を持つ。戻り値 (effort, 保った, 遅すぎで戻した
        ［常に False］, 印)。effort はブレーキが負。印は step_release_brake と同じ（0・1・3・4）。
        保った周期（印 1）の effort は入力のまま返す（`_cycle` の共通部分が前の指令にする）。
        `_cycle` が stop_keep_prev_pct を更新する前に呼ぶ（前の周期の指令は
        stop_keep_prev_pct）。"""
        gain, lag_s, wait_cycles, floor_pct = self._step_setup  # type: ignore[misc]
        dev = speed - ref
        self._step_dev_hist.append(dev)  # 区間の外から続けて持つ
        hist = self._step_dev_hist
        slope = (
            (dev - hist[0]) / ((len(hist) - 1) * self.interval_s)
            if len(hist) == hist.maxlen else None
        )
        prev_pct = self.stop_keep_prev_pct
        release_dev = self.cfg.forward_map.stop_approach_release_dev_kmh
        if (
            zone and not first and prev_pct is not None and self._step_wait_left == 0
            and prev_pct <= floor_pct
            and step_release_due(
                speed_kmh=speed, dev_kmh=dev, slope_kmhs=slope, lag_s=lag_s,
                release_dev_kmh=release_dev, gain_kmhs_pct=gain,
            )
        ):
            self.step_release_floor_blocked += 1  # 戻したい周期だが下限以下で戻せない
        pct, step_code, self._step_wait_left = step_release_brake(
            prev_pct, -effort, in_zone=zone, first=first, speed_kmh=speed,
            dev_kmh=dev, slope_kmhs=slope, lag_s=lag_s,
            release_dev_kmh=release_dev,
            gain_kmhs_pct=gain, min_pct=floor_pct,
            wait_left=self._step_wait_left, wait_cycles=wait_cycles,
        )
        held_k = step_code in (STEP_CODE_HELD, STEP_CODE_WAIT)
        if zone and step_code == STEP_CODE_STEPPED and prev_pct is not None:
            amount = prev_pct - pct
            self.step_release_stepped_cycles += 1
            self.step_release_amount_sum += amount
            self.step_release_amount_max = max(self.step_release_amount_max, amount)
            if self._step_episode_count >= 1:
                self.step_release_again += 1
            self._step_episode_count += 1
        elif zone and step_code == STEP_CODE_WAIT:
            self.step_release_wait_cycles += 1
        if not zone:
            self._step_episode_count = 0
        if step_code in (STEP_CODE_STEPPED, STEP_CODE_WAIT):
            effort = -pct
        return effort, held_k, False, step_code

    def _lbs_observe(self, speed: float, ref: float) -> tuple[float, float | None]:
        """2026-11-06 発進の帯の FB: 偏差（実車速 − 基準）の履歴を毎周期更新し、(偏差, 傾き) を
        返す。傾き ＝ 5 周期（0.2 s）の差分（履歴が満ちるまで None。停止側と同じ）。"""
        dev = speed - ref
        hist = self._lbs_dev_hist
        hist.append(dev)
        slope = (
            (dev - hist[0]) / ((len(hist) - 1) * self.interval_s)
            if len(hist) == hist.maxlen else None
        )
        return dev, slope

    def _lbs_band_cycle(
        self, ff_pct: float, dev: float, slope: float | None
    ) -> tuple[float, int]:
        """帯（hold_scene 3）の 1 周期。戻り値 (出すブレーキ開度 [%], 印)。帯の最初の周期
        （前の周期が帯でない）は上乗せ 0・印 0・出す開度 ＝ FF。集計も持つ。
        2026-11-08 段20 型 A: 動き出す開度 u_obs が測れていれば、踏み増しの上限 ＝ u_obs だけ
        （前の出す開度・前の FF は触らない。深くしない。測れなければ今と同じ）。"""
        gain, lag_s, wait_cycles, cap_pct, min_pct = self._lbs_setup  # type: ignore[misc]
        prev_out, prev_ff = self._lbs_prev_out, self._lbs_prev_ff
        u_obs = None if self._obs is None else self._obs.u_obs
        cap_pct = launch_band_obs_inputs(u_obs, cap_pct=cap_pct)
        if prev_out is None or prev_ff is None:
            self._lbs_wait_left = 0
            offset, pct, code = 0.0, ff_pct, LBS_CODE_NONE
        else:
            wanted = launch_band_raise_wanted(dev_kmh=dev, slope_kmhs=slope, lag_s=lag_s)
            offset, pct, code, self._lbs_wait_left = launch_band_step(
                prev_out, prev_ff, ff_pct, dev_kmh=dev, slope_kmhs=slope, lag_s=lag_s,
                gain_kmhs_pct=gain, cap_pct=cap_pct, min_pct=min_pct,
                wait_left=self._lbs_wait_left, wait_cycles=wait_cycles,
            )
            if code == LBS_CODE_RAISED:
                self.lbs_raise_count += 1
                self.lbs_raise_max = max(self.lbs_raise_max, pct - prev_out)
            if wanted and code != LBS_CODE_RAISED and self._lbs_wait_left == 0 \
                    and pct >= cap_pct - 1e-9:
                self.lbs_cap_hits += 1  # 増やしたい周期だが上限で頭打ち
            if code in (LBS_CODE_HELD, LBS_CODE_RAISED, LBS_CODE_WAIT) \
                    and launch_band_forecast(dev, slope, lag_s) > DEV_BAND_KMH:
                self.lbs_hold_open_cycles += 1
        self._lbs_prev_out = pct
        self._lbs_prev_ff = ff_pct
        self.lbs_offset_max = max(self.lbs_offset_max, offset)
        self.lbs_offset_min = min(self.lbs_offset_min, offset)
        self.lbs_code_cycles[code] = self.lbs_code_cycles.get(code, 0) + 1
        return pct, code

    async def _cycle(self, t: float, now: float) -> None:
        cfg, hw = self.cfg, self.hw
        cycle_started = time.perf_counter()
        try:
            speed = await hw.can.read_speed()
        except Exception as exc:
            raise DriveError(f"CAN 車速を読めません（{type(exc).__name__}: {exc}）") from exc
        self.actual_history.record(t, speed)

        ref = self.ref.at(t)
        ref_t = self.ref_t.at(t)  # 目標側の基準（ぼかし。σ=0 なら ref と同じ）
        if isinstance(self.ff, ForwardMapFeedforward):
            # C7・C8: 開度の列を時刻で引く（走る前に作り終えている。実測車速は見ない）
            ff_effort = self.ff.effort_at(t)
        else:
            v0, future, past = self._ff_inputs(t, ref, speed)
            ff_effort = self.ff.predict_effort(v0, future, past, **self._select_kwargs(t, v0))
        if self.pred is not None:
            # C13: 車速のフィルタを進め、L 秒先の予測から P の上乗せに使う偏差を決める
            self._predictor_step(t, ref_t, speed, ff_effort)
        c10_effort: float | None = None
        self._ci_active = False
        self._ci_pct = self._ci_kmhs = None if self.c10_int is None else 0.0
        self._stop_end_tau_s = None
        self._stop_pred_dev = None
        self._sdb_p_kmh = self._d_term_kmh = self._d_accel_kmhs = None
        self._p_local_ratio = self._p_gain_div = self._p_lag_kmh = None
        if self.cfg.forward_map.c10_d_term:
            # 段4: D の実測の加速度の窓。行の種類に関係なく毎周期進める
            dwin = self._d_win
            dwin.append((t, speed))
            while dwin and dwin[0][0] < t - self.cfg.forward_map.c10_d_window_s - 1e-9:
                dwin.popleft()
            if self.cfg.forward_map.c10_d_accel_source == "filter":
                # 段12c: 後退差分を 1 次のローパスへ（最初の周期は a_f ＝ 0・D は 2 点そろってから）
                prev = self._d_prev
                if prev is not None:
                    self._d_af = d_accel_filter_step(
                        self._d_af or 0.0, prev[0], prev[1], t, speed,
                        self.cfg.forward_map.c10_d_filter_s,
                    )
                self._d_prev = (t, speed)
        self._pf_row = None
        self._ho_now = 0 if self._ho_on else None
        self._ho_p_now = None
        self._cross_now = 0 if self._cross_on else None  # 段3: 移った周期だけ後で ±1 にする
        self._cross_pred_dev = None
        if self._stop_pred_tp_s is not None:
            # 段3（停止間際 FB）: 直近の窓の CAN 車速（毎周期更新）
            swin = self._stop_speed_win
            swin.append((t, speed, ref_t))  # 段3c: 基準 ref_t も同じ時刻で持つ
            while swin and swin[0][0] < t - self.cfg.decel_stop.slope_window_s - 1e-9:
                swin.popleft()
        if self.stop_lead_stats is not None:
            # C15 停A: 計画が、停車保持へ遅れ分早く入れた行か
            lead = self.ff.plan.stop_lead
            self._stop_lead_now = bool(lead is not None and lead[self.ff.plan.index_at(t)])
            self.stop_lead_stats.add(self._stop_lead_now)
        if self.c10 is not None and not self._ho_on:
            c10_effort = self._c10_offset(t, ref_t, speed, ff_effort)
        coast_active = False
        if self.coast is not None:
            # C12: 惰行の行（計画が 0）で偏差が積み上がったら、浅く踏んで詰める
            self._coast_effort = 0.0
            if self._ho_on:
                # 2026-11-08 段2: handover（入る・離すを作り変え、入っている間は C10 の P・DOB・I と
                # 下限を通す）。C10 の呼び出しは handover の中で 1 回だけ（I の dt を二重に
                # 取らない）
                c10_effort, coast_active = self._coast_handover(t, ref, ref_t, speed, ff_effort)
            else:
                coast_effort = self._coast_assist(t, ref, ref_t, speed, ff_effort)
                if coast_effort != 0.0:
                    c10_effort, coast_active = coast_effort, True
        if self.c10_int is not None and ff_effort == 0.0 and not coast_active:
            self.c10_int.reset()  # 段6d: 惰行（補助なし）は 0 に戻す。補助の行は保つ
        # 段4: 保持の場面。P・DOB の上乗せ・惰行の補助・切り取り・launch_move_hold の足しを止め、
        # 開度の単位の PI に替える（hold_ff_enabled なら FF も保持の開度に置き換える）
        plan_effort = ff_effort  # ログの plan_effort_pct は計画のまま
        hold_scene: int | None = None
        hold_pi_pct: float | None = None
        hold_ff_pct: float | None = None
        hold_add = 0.0
        hold_accel: float | None = None
        hold_pred_dev: float | None = None
        keep_pct: float | None = None
        lbs_dev, lbs_slope = (
            self._lbs_observe(speed, ref) if self._lbs_setup is not None else (0.0, None)
        )
        lbs_code: int | None = None if self._lbs_setup is None else LBS_CODE_NONE
        obs_pct: float | None = None
        obs_prep_row = False
        if self._obs is not None and self._obs_seq is not None:
            # 2026-11-07 段16 型 A: 帯のある発進の並びの行なら、動き出す開度を測る
            # （前の周期の実開度）
            from src.robot.core.ff_model import STOP_SPEED_KMH as _STOP  # noqa: PLC0415

            plan_o = self.ff.plan  # type: ignore[attr-defined]
            i_o = plan_o.index_at(t)
            obs_prep_row = bool(self._obs_seq[i_o])
            self._obs.update(
                active=obs_prep_row, ref_kmh=ref, speed_kmh=speed,
                prev_brake_actual_pct=self._last_brake_actual, stop_speed_kmh=_STOP,
            )
            obs_pct = self._obs.u_obs
        if self.hold is not None:
            h = self.hold
            measured_accel: float | None = None
            if h.accel_pred:
                # 段13: 直近の窓の CAN 車速の最小二乗の傾き（場面の外でも更新して窓を満たす）
                win = self._hold_speed_win
                win.append((t, speed))
                while win and win[0][0] < t - h.accel_window_s - 1e-9:
                    win.popleft()
                if len(win) >= 3:
                    measured_accel = fit_slope([w[0] for w in win], [w[1] for w in win])
            # 走行前に求めた区間（長さの下限つき）のどれかに t が入っているか
            hold_scene = int(in_hold_interval(h.intervals, t, h.step_s))
            if not hold_scene and h.lead_ins and in_hold_interval(h.lead_ins, t, h.step_s):
                hold_scene = 2  # 段11: 保持の区間の直前の上り
            if (
                not hold_scene and h.launch_bands
                and in_hold_interval(h.launch_bands, t, h.step_s)
                and self._plan_band_row(t)
            ):
                hold_scene = 3  # 2026-10-31 案 B: 発進のブレーキの帯（FF・PI は上りと同じ）
            keep_pct = self._keep_step(t, speed, ref_t, plan_effort, hold_scene)
            if hold_scene:
                self.hold_scene_cycles += 1
                if hold_scene in (2, 3):
                    if hold_scene == 2:
                        self.hold_lead_in_cycles += 1
                    else:
                        self.hold_launch_band_cycles += 1
                    # 上りの FF ＝ 保持の開度（L 先の基準）− L 先の基準の傾き ÷ c（元の基準）
                    assert h.points is not None and h.plant_c is not None
                    hold_ff_pct = lead_in_ff_at(
                        self.ref.at,
                        # 2026-11-07 段16 B-2: 伸ばした行は元の帯の終わりの FF のまま
                        band_ff_time(t, self._band_ext, h.step_s) if hold_scene == 3 else t,
                        h.lag_s, h.step_s, h.points, h.plant_c,
                        h.pi.lo_pct, h.pi.hi_pct, h.offset_pct,
                    )
                    ff_effort = -hold_ff_pct if keep_pct is None else -keep_pct
                    if hold_scene == 3 and self._lbs_setup is not None:
                        # 2026-11-06 発進の帯の FB: 帯の中は保持の PI でなく L 先の見込みの規則
                        lbs_pct, lbs_code = self._lbs_band_cycle(
                            hold_ff_pct if keep_pct is None else keep_pct, lbs_dev, lbs_slope
                        )
                        ff_effort = -lbs_pct
                        if self._ret_obs is not None:
                            self._b1_extend_if_last(t)  # 2026-11-08 段20 B-1
                elif h.points is not None:
                    hold_ff_pct = interp_hold_opening(h.points, ref) + h.offset_pct
                    ff_effort = -hold_ff_pct
                # 偏差は P と同じ（目標側の基準 − CAN 車速。この場面は予測が NaN ＝ 使わない）
                p_dev: float | None = None
                if h.accel_pred:
                    hold_accel = banded_accel(measured_accel, h.accel_band_kmhs)
                    p_dev = predicted_deviation(
                        self.ref_t.at(t + h.tp_s), speed, hold_accel, h.tp_s
                    )
                    hold_pred_dev = p_dev
                if hold_scene == 3 and self._lbs_setup is not None:
                    h.pi.reset()  # 帯の中は PI を使わない（hold_add ＝ 0・ログの PI 列は空欄）
                else:
                    _, hold_pi_pct = h.pi.step(ref_t - speed, ff_effort, p_dev)
                    hold_add = hold_pi_pct
                c10_effort = None if c10_effort is None else 0.0
                coast_active = False
                self._sdb_p_kmh = self._d_term_kmh = self._d_accel_kmhs = None  # 段2・4
                self._p_local_ratio = self._p_gain_div = self._p_lag_kmh = None  # 段9・PDCA-8-3
                self._coast_effort = 0.0
                self._pf_row = None  # 保持の場面は下限を掛けない（20261108 段1）
                self._ho_now = 0 if self._ho_on else None
                self._ho_at_floor = False
                self._ho_accel_parked = False
                self._stop_end_tau_s = None
                if self.dob is not None:
                    self._dob_effort = 0.0
                if self.c10_int is not None:
                    self.c10_int.reset()
                    self._ci_active = False
                    self._ci_pct = self._ci_kmhs = 0.0
            else:
                h.pi.reset()
                if keep_pct is not None:
                    ff_effort = -keep_pct  # 案③: 保持の場面の外のブレーキの行の FF を替える
        if (
            self._pf_on and not coast_active and not hold_scene and c10_effort is not None
            and ff_effort != 0.0 and isinstance(self.ff, ForwardMapFeedforward)
        ):
            # 2026-11-08 段1: C10 の行の開度を車速ごとの遊びの下限より浅くしない
            c10_effort = self._play_floor_row(t, ref_t, speed, ff_effort, c10_effort)
        if self._pf_row is not None and self._pf is not None:
            acc_pf, _fl, floored_pf, raise_pf = self._pf_row
            self._pf.stats.add(is_accel=acc_pf, floored=floored_pf, raise_pct=raise_pf)
        if self._lbs_setup is not None and hold_scene != 3:
            self._lbs_prev_out = None  # 帯の外は前の周期の開度・FF を捨てる（帯の直後は計画のまま）
            self._lbs_prev_ff = None
            self._lbs_wait_left = 0
        if (
            self.midway_fb_no_deeper and not hold_scene and c10_effort
            and isinstance(self.ff, ForwardMapFeedforward)
        ):
            plan = self.ff.plan
            if plan.is_launch_midway(plan.index_at(t)):
                cut = cut_deeper_brake_fb(ff_effort, c10_effort)
                if cut != c10_effort:
                    self.midway_fb_cut_cycles += 1
                    self.midway_fb_cut_pct_sum += -c10_effort
                    c10_effort = cut
        if (
            self.fb_ref0_no_deeper and not hold_scene and c10_effort
            and isinstance(self.ff, ForwardMapFeedforward)
        ):
            # 段3 P3: 元の基準が停車速度以下の行は FB もブレーキを深くしない
            from src.robot.core.ff_model import STOP_SPEED_KMH  # noqa: PLC0415

            cut = cut_fb_at_ref_zero(ff_effort, c10_effort, ref, STOP_SPEED_KMH)
            if cut != c10_effort:
                self.fb_ref0_cut_cycles += 1
                self.fb_ref0_cut_pct_sum += -c10_effort
                c10_effort = cut
        pid_effort = 0.0  # 手順 5 以降でここに PID の出力を足す
        if hold_scene:
            hold_delta = 0.0
            if self.launch_hold is not None:
                self._launch_hold_pct = 0.0
        else:
            hold_delta = self._launch_hold_step(t, speed, ff_effort)  # 段8-a（off なら 0）
        if self._cross_on:
            # 2026-11-30 段3: 大きな偏差が続き計画のペダルがもう浅くできないとき、
            # 反対のペダルへ移る。
            # 計画のペダルの開度には保持の PI（hold_add）・launch_move_hold（hold_delta）も含めて
            # (b) を見る。移った周期はこの 2 つを足さない（反対のペダルの開度だけにする）
            c10_effort = self._cross_pedal_row(
                t, ref_t, speed, ff_effort, c10_effort, hold_scene,
                extra_pct=hold_add + hold_delta,
            )
            if self._cross_now:
                hold_add = hold_delta = 0.0
                if self.hold is not None:
                    self.hold.pi.reset()
        # C10 の上乗せは FF の列（accel_ff・brake_ff・plan_effort）には入れない（作ったずれが
        # 今までと同じ意味で比べられるように）。実際に出す effort にだけ足す
        effort = ff_effort + (c10_effort or 0.0) + pid_effort + hold_delta + hold_add
        ff_shown = ff_effort  # ログの FF 列に出す値（C14 の下限を掛けたもの）
        floor_raise: float | None = None
        if self.cfloor is not None:
            # C14: 最終の指令（FB の上乗せ・惰行の補助を足した後、調停・安全網の前）に下限を掛ける。
            # FF 列にも同じ条件で掛ける（plan_effort_pct は掛ける前の FF のまま）
            args = (t, ref, speed)
            ff_shown = self.cfloor.apply(
                *args, ff_effort, self._last_accel_actual, record=False
            )
            floored = self.cfloor.apply(*args, effort, self._last_accel_actual)
            floor_raise = effort - floored
            effort = floored
        if self.stop_end_monotone:
            # 段7 P2: 停C の区間（τ あり・停車保持でない）はブレーキ指令を前の周期より浅くしない。
            # 区間を抜けたら（τ なし・アクセル・惰行の 0）前の値を捨てる
            in_end = self._stop_end_tau_s is not None and effort < 0.0
            if in_end:
                held = stop_end_monotone_brake(effort, self.stop_end_prev_effort)
                if held != effort:
                    self.stop_end_monotone_cycles += 1
                    self.stop_end_monotone_pct_sum += effort - held
                effort = held
            self.stop_end_prev_effort = effort if in_end else None
        stop_keep_held_code: int | None = self._stop_keep_now(t)
        if stop_keep_held_code is not None:
            # 2026-11-04 停車へ向かう所のブレーキを戻さない: 最終の指令（FB・DOB・C10・惰行の補助・
            # C14 の下限まで足した後）を前の周期より浅くしない。調停・ガバナー・片足ルール（安全網）
            # の前に掛ける（安全網は後ろでそのまま働く）。区間のアクセル側の指令は触らない
            zone = bool(stop_keep_held_code) and effort <= 0.0
            first = self.stop_keep_prev_pct is None
            if self._step_setup is None:
                pct, held_k, released_k = hold_stop_keep_brake(
                    self.stop_keep_prev_pct, -effort, in_zone=zone, first=first,
                    speed_kmh=speed, ref_kmh=ref,
                    release_dev_kmh=cfg.forward_map.stop_approach_release_dev_kmh,
                )
                step_code = 0
            else:
                effort, held_k, released_k, step_code = self._step_release_cycle(
                    effort, zone=zone, first=first, speed=speed, ref=ref
                )
                pct = -effort  # 出す開度（何もしない周期は new_pct のまま ＝ -effort）
            if zone:
                self.stop_keep_zone_cycles += 1
                if held_k:
                    self.stop_keep_held_cycles += 1
                    effort = -pct
                if released_k:
                    self.stop_keep_released_cycles += 1
                self.stop_keep_prev_pct = pct
            else:
                self.stop_keep_prev_pct = None
            stop_keep_held_code = (
                step_code if step_code in (STEP_CODE_STEPPED, STEP_CODE_WAIT)
                else (1 if held_k else 2 if released_k else 0)
            )
            stop_keep_active_code: int | None = int(bool(zone))
        else:
            stop_keep_active_code = None
        # ログの「指示開度 FF」列（FF の出力をペダル別に分けた値。ガバナー・待機位置の前）
        accel_ff, brake_ff = split_effort(
            ff_shown, cfg.vehicle.max_accel_opening_pct, cfg.vehicle.max_brake_opening_pct
        )
        # 調停の dt は前サイクルからの経過。初回は公称周期（arbitrate が dt<=0 で置き換える）
        arb_dt = 0.0 if self._prev_now is None else now - self._prev_now
        self._prev_now = now
        if cfg.arbiter.enable_accel_band:
            # 加速度帯の保持（段3c）: 計画加速度（基準 0〜H 秒先の傾き）と偏差を渡す
            arb = self.arbiter.arbitrate(
                effort,
                arb_dt,
                plan_accel_kmhs=plan_accel_kmhs(
                    self.ref.at, t, cfg.arbiter.accel_band_horizon_s
                ),
                deviation_kmh=speed - ref,
            )
        else:
            arb = self.arbiter.arbitrate(effort, arb_dt)
        accel, brake = arb.accel_opening, arb.brake_opening
        brake, governed = self.governor.apply(now, speed, brake)
        if governed:
            self.governor_cycles += 1
        accel, brake = self._apply_interlock(accel, brake)
        self._note_integral_cut(effort, accel, brake, governed)
        if self.dob is not None and not self._cross_now:
            # 反対のペダルへ移っている周期は更新しない（人のペダルを外乱と学ぶため。6b）
            self._dob_update(t, ref_t, speed, accel, brake, governed, coast_active)
        phase = (
            PHASE_ACCEL if accel > 0.0
            else PHASE_BRAKE_GOVERNED if governed
            else PHASE_BRAKE if brake > 0.0
            else PHASE_COAST
        )
        # 使っていないペダルも待機位置（min）で待たせる（phase は待機位置を掛ける前の選択で決める）
        accel, brake = max(accel, self.accel_standby), max(brake, self.brake_standby)
        accel_pos, brake_pos = opening_to_pulse(accel), opening_to_pulse(brake)

        try:
            monitor_accel, monitor_brake = await asyncio.gather(
                self.drive_axis(hw.accel, accel_pos, is_accel=True),
                self.drive_axis(hw.brake, brake_pos, is_accel=False),
            )
        except Exception as exc:
            raise DriveError(
                f"アクチュエータ通信に失敗しました（{type(exc).__name__}: {exc}）"
            ) from exc
        self._last_accel_actual = pulse_to_opening(monitor_accel.position_pulse)
        self._last_brake_actual = pulse_to_opening(monitor_brake.position_pulse)
        if self._ret_obs is not None:
            # 2026-11-08 段20 B-1: この周期の指令を出した直後のブレーキ実開度で R を測る
            self._ret_obs.update(
                in_band=hold_scene == 3, brake_actual_pct=self._last_brake_actual
            )
        if self.hold is not None and self.hold.keep_enabled:
            self._keep_brake_win.append((t, self._last_brake_actual))
        cycle_ms = 1000.0 * (time.perf_counter() - cycle_started)
        self.cycle_ms.append(cycle_ms)
        accel_current, brake_current = monitor_accel.current_ma, monitor_brake.current_ma
        alarm_accel, alarm_brake = await self.safety.poll_alarms(self.cycles, hw.accel, hw.brake)
        self._check_safety(
            t, now, ref, speed, accel_current, brake_current,
            accel_pos, brake_pos, alarm_accel, alarm_brake,
        )

        deviation = speed - ref
        self.max_abs_dev = max(self.max_abs_dev, abs(deviation))
        # 一時停止中（_pause_log_t あり）は、ログのモードの時刻・区間は止めた時刻のもの
        t_log = t if self._pause_log_t is None else self._pause_log_t
        segment = cfg.modes.segment_at(t_log)
        if self.cycles % cfg.control.log_every_n_cycles == 0:
            data = DriveLogData(
                ref_speed_kmh=ref,
                actual_speed_kmh=speed,
                accel_opening=accel,
                brake_opening=brake,
                accel_pos=accel_pos,
                brake_pos=brake_pos,
                accel_current=accel_current,
                brake_current=brake_current,
                plan_effort_pct=plan_effort,
                trim_effort_pct=pid_effort,
                applied_effort_pct=effort,
                phase=phase,
            )
            self.samples.append(
                self.log.record(
                    data, section=self.section, phase=phase, pattern=segment,
                    mode_time_s=t_log, governor_active=governed,
                    paused=int(self._pause_log_t is not None),
                    alarm_accel=alarm_accel, alarm_brake=alarm_brake,
                    accel_ff_pct=accel_ff, brake_ff_pct=brake_ff,
                    monitor_accel=monitor_accel, monitor_brake=monitor_brake, cycle_ms=cycle_ms,
                    candidate=self.ff.candidate, c10_effort_pct=c10_effort,
                    dob_accel_kmhs=None if self.dob is None else self.dob.d_accel,
                    dob_brake_kmhs=None if self.dob is None else self.dob.d_brake,
                    dob_effort_pct=self._dob_effort,
                    dob_accel_low_kmhs=(
                        self.dob.d_accel_low if self.dob is not None and self.dob.split_low
                        else None
                    ),
                    dob_brake_low_kmhs=(
                        self.dob.d_brake_low if self.dob is not None and self.dob.split_low
                        else None
                    ),
                    coast_effort_pct=None if self.coast is None else self._coast_effort,
                    launch_hold_pct=self._launch_hold_pct,
                    speed_est_kmh=self._speed_est,
                    speed_pred_kmh=self._speed_pred,
                    pred_dev_kmh=self._pred_row_dev,
                    ref_smooth_kmh=ref_t,
                    creep_floor_pct=floor_raise,
                    stop_lead_active=self._stop_lead_now,
                    stop_end_tau_s=self._stop_end_tau_s,
                    ff_side_accel=self._ff_side_now(t, True),
                    ff_side_brake=self._ff_side_now(t, False),
                    ff_switch_lead_s=self._ff_switch_lead_now(t),
                    hold_scene=hold_scene, hold_pi_effort_pct=hold_pi_pct,
                    hold_ff_pct=hold_ff_pct,
                    hold_accel_kmhs=hold_accel, hold_pred_dev_kmh=hold_pred_dev,
                    stop_pred_dev_kmh=self._stop_pred_dev,
                    c10_integral_pct=self._ci_pct, c10_integral_kmhs=self._ci_kmhs,
                    keep_active=(
                        None if self.hold is None or not self.hold.keep_enabled
                        else int(keep_pct is not None)
                    ),
                    keep_anchor_pct=None if self._keep_anchor is None else self._keep_anchor[0],
                    keep_anchor_accel_kmhs=(
                        None if self._keep_anchor is None else self._keep_anchor[1]
                    ),
                    keep_ff_pct=keep_pct,
                    stop_tail_active=self._stop_tail_now(t),
                    stop_keep_active=stop_keep_active_code,
                    stop_keep_held=stop_keep_held_code,
                    launch_step_code=lbs_code,
                    launch_obs_pct=obs_pct,
                    band_late_rows=self._b1_rows_at(t),
                    play_floor_pct=None if self._pf_row is None else self._pf_row[1],
                    play_floor_active=(
                        None if self._pf_row is None or not (self._pf_on or self._ho_on)
                        else (0 if not self._pf_row[2] else (1 if self._pf_row[0] else -1))
                    ),
                    cross_active=self._cross_now,
                    cross_pred_dev_kmh=self._cross_pred_dev,
                    coast_handover=self._ho_now,
                    coast_pred_dev_kmh=self._ho_p_now,
                    small_dev_p_kmh=self._sdb_p_kmh,
                    d_term_kmh=self._d_term_kmh,
                    d_accel_meas_kmhs=self._d_accel_kmhs,
                    p_local_ratio=self._p_local_ratio,
                    p_gain_div=self._p_gain_div,
                )
            )
        if segment != self._segment:
            self._segment = segment
            say(f"── 区間 {segment} ──")
        if t >= self._next_print:
            interval = cfg.output.print_interval_s  # 周期の端数で表示間隔が伸びないよう格子で数える
            self._next_print = (math.floor(t / interval) + 1) * interval
            gov = "  減速Gガバナー作動" if governed else ""
            say(drive_status_line(
                t_s=t, ref_kmh=ref, actual_kmh=speed,
                accel_kp=0.0, accel_ki=0.0, accel_kd=0.0,
                brake_kp=0.0, brake_ki=0.0, brake_kd=0.0,
                accel_pct=accel, brake_pct=brake,
                extra=(f"FF={ff_effort:+6.1f}% {segment} "
                       f"max|偏差|={self.max_abs_dev:.2f} "
                       f"{100.0 * t / self.duration_s:4.1f}%{gov}"),
            ))

    def _keep_step(
        self, t: float, speed: float, ref_t: float, plan_effort: float, hold_scene: int
    ) -> float | None:
        """案③（効いている開度を保つ。ProblemReport_20261103）: 時刻 t が範囲なら ③ の FF
        （ブレーキ開度。正 [%]）を返し、範囲外・起点がまだ取れないときは None（通常の FF）。
        範囲 ＝ 計画の行がブレーキで停車保持の行でない・保持の場面でない
        （band のときは帯 ＝ 3 も可）・目標側の基準 < V_top・
        L 先の目標側の基準の加速度 ≤ + 定速の帯（帯 ＝ 3 には掛けない）。
        範囲外の周期は起点を捨てる。
        起点（範囲に入った最初の周期 t0 に 1 回。履歴が窓を覆わなければ覆うまで取らない）:
        u0 ＝ 実ブレーキ開度の平均（窓 [t0−L−w, t0−L]）、
        a0 ＝ CAN 車速の最小二乗の傾き（窓 [t0−w, t0]）。
        帯（band）のときの起点は、車が停車速度を超えた最初の周期。
        停車保持の行の後（発進の準備でブレーキを離す行）は、基準が V_top を超えるまで
        場面の外（hold_scene 0）でも範囲外（③ は停車の手前だけ。スタブ 20261103_074358 で
        W 10.65 s の離しを 9.3 → 10.6% に踏み戻していた）。"""
        h = self.hold
        if h is None or not h.keep_enabled:
            return None
        from src.robot.core.fwd_plan import FLAG_STOP  # noqa: PLC0415

        w, lag = h.keep_window_s, h.lag_s
        sw = self._keep_speed_win  # 範囲の外でも更新して窓を満たす
        sw.append((t, speed))
        while sw and sw[0][0] < t - w - 1e-9:
            sw.popleft()
        bw = self._keep_brake_win
        while bw and bw[0][0] < t - lag - w - 2.0 * h.step_s:
            bw.popleft()
        in_scene = (hold_scene == 0 and not self._keep_after_stop) or (
            h.keep_band and hold_scene == 3
        )
        plan_stop = False
        if isinstance(self.ff, ForwardMapFeedforward):
            plan = self.ff.plan
            plan_stop = bool(plan.flag[plan.index_at(t)] == FLAG_STOP)
        if plan_stop:
            self._keep_after_stop = True
        elif ref_t >= h.keep_top_kmh:
            self._keep_after_stop = False
        a_ref = (
            self.ref_t.at(t + lag + h.step_s) - self.ref_t.at(t + lag)
        ) / h.step_s
        if not (
            in_scene and plan_effort < 0.0 and not plan_stop
            and ref_t < h.keep_top_kmh
            # 帯（3）はもともと発進へ向かう区間なので加速度では外さない（帯の終わりで外れる）
            and (hold_scene == 3 or a_ref <= h.accel_band_kmhs)
        ):
            self._keep_anchor = None
            return None
        if self._keep_anchor is None:
            if hold_scene == 3 and speed <= h.stop_kmh:
                return None  # 帯は車が動き出すまで通常の帯の FF
            tol = 1.5 * h.step_s  # 周期のゆらぎの許容
            u_win = [u for tu, u in bw if t - lag - w - 1e-9 <= tu <= t - lag + 1e-9]
            covered = (
                len(sw) >= 3 and sw[0][0] <= t - w + tol
                and bool(bw) and bw[0][0] <= t - lag - w + tol and bool(u_win)
            )
            if not covered:
                return None  # 履歴が窓を覆わない（走り始め等）→ 通常の FF
            a0 = fit_slope([x[0] for x in sw], [x[1] for x in sw])
            self._keep_anchor = (sum(u_win) / len(u_win), a0)
        assert h.plant_c is not None
        u0, a0 = self._keep_anchor
        self.keep_cycles += 1
        return keep_ff_pct(u0, a0, a_ref, h.plant_c, h.pi.lo_pct, h.pi.hi_pct)

    def _launch_hold_step(self, t: float, speed: float, ff_effort: float) -> float:
        """段8-a: 発進のブレーキに足す effort [%]（≦ 0。ブレーキを深くする向き）。off は 0。
        `launch_hold_pct`（CSV）にはその深さを入れる。FB の P・DOB はこの行では有効にしない
        （launch_prep の行は FLAG_STOP で P は何もしない）。ブレーキの上限を超えない。"""
        hold = self.launch_hold
        if hold is None:
            return 0.0
        plan = self.ff.plan  # type: ignore[attr-defined]
        i = plan.index_at(t)
        midway = plan.is_launch_midway(i) if plan.launch_midway is not None else True
        added = hold.step(
            prep=bool(plan.launch_prep[i]), speed_kmh=speed, ff_effort=ff_effort, midway=midway
        )
        room = max(self.cfg.vehicle.max_brake_opening_pct + ff_effort, 0.0)
        added = min(added, room)  # ff_effort は負: 深さ上限 − |ff|
        self._launch_hold_pct = added
        return -added

    def _fb_table(self) -> Any:
        """段8-b: P・惰行の補助が表を引き直すときの表（A2 を外した表）。"""
        table = self.ff.table  # type: ignore[attr-defined]
        return table.with_launch_breakaway_floor(False) if self.fb_no_floor else table

    def _ff_side_now(self, t: float, is_accel: bool) -> int | None:
        """CSV 用（段5-2）: 今の計画の行が、そのペダル側で引いた表 SIDE_*（計画なしは None）。"""
        ff = self.ff
        plan = ff._plan if isinstance(ff, ForwardMapFeedforward) else None  # noqa: SLF001
        arr = None if plan is None else (plan.side_accel if is_accel else plan.side_brake)
        return None if arr is None else int(arr[plan.index_at(t)])

    def _ff_switch_lead_now(self, t: float) -> float | None:
        """CSV 用（段5-5c）: 今の計画の行で要る加速度を見る時刻を早めた秒数（なしは None）。"""
        ff = self.ff
        plan = ff._plan if isinstance(ff, ForwardMapFeedforward) else None  # noqa: SLF001
        arr = None if plan is None else plan.switch_lead_s
        return None if arr is None else float(arr[plan.index_at(t)])

    def _row_sides(
        self, plan: Any, i: int, ref: float, is_accel: bool
    ) -> tuple[bool, bool]:
        """今の計画の行 i で、そのペダルが引く表の (発進側か, 停止側か)。段5-2: 規則が
        "pedal"・"dir" の計画は、計画が行ごとに決めた表（plan.side_accel / side_brake）。
        "legacy" は今までどおり
        `low_speed_sides`（need ＞ 0 → 発進側、停車へ向かう減速 → 停止側）。"""
        # fwd_plan → ff_bias → mode_report → mode_drive の循環を避けるため、ここで読む
        from src.robot.core.fwd_plan import (  # noqa: PLC0415
            SIDE_LAUNCH,
            SIDE_STOP,
            SIDE_STOP_RELEASE,
            low_speed_sides,
        )

        side = plan.side_for(i, is_accel)
        if side is not None:
            return side == SIDE_LAUNCH, side in (SIDE_STOP, SIDE_STOP_RELEASE)
        ahead = bool(plan.stops_ahead[i]) if plan.stops_ahead is not None else False
        launch, stop = low_speed_sides(
            self.ff.table, float(plan.need_accel_kmhs[i]), ref, ahead  # type: ignore[attr-defined]
        )
        return bool(launch), bool(stop)

    def _low_flags(
        self, t: float, ref: float, speed: float, ff_effort: float = 0.0
    ) -> tuple[bool, bool, bool]:
        """今の計画の行の (発進側か, 停止側か, 低速の行か)。`_dob_update` と同じ条件
        （発進側は発進側の表が置き換えた車速の行の中だけ。低速の行は `_dob_low_speed`）。"""
        ff = self.ff
        assert isinstance(ff, ForwardMapFeedforward)
        plan = ff.plan
        i = plan.index_at(t)
        launch, stop = self._row_sides(plan, i, ref, is_accel=ff_effort >= 0.0)
        launch = launch and speed < self._dob_launch_top()
        return launch, stop, self._dob_low_speed(speed, int(plan.flag[i]))

    def _predictor_step(self, t: float, ref: float, speed: float, ff_effort: float) -> None:
        """C13（段2u）: 車速のフィルタを 1 周期進め、L 秒先の予測と P の上乗せの偏差を決める。

        `ref` は目標の基準（ぼかした基準。2026-10-19 段3。σ=0 なら元の基準）。
        どこを予測に変えたか: C10 の P の上乗せの偏差だけ（dev ＝ 基準の L 秒先 − 予測）。
        低速の行（停車保持・停車速度以下・発進側／停止側の表の車速）は C11 の DOB を使わない行と同じ
        なので、予測も使わず今の偏差（基準 − CAN 車速）のまま。ペダルの遅れが測れない行も同じ。
        DOB の実加速度（`_dob_update`）にはここで出した推定車速を使う。惰行の補助・DOB の
        上乗せの量・安全網・ガバナー・調停は CAN 車速のまま変えない。"""
        # fwd_plan → ff_bias → mode_report → mode_drive の循環を避けるため、ここで読む
        from src.robot.core.ff_model import STOP_SPEED_KMH  # noqa: PLC0415
        from src.robot.core.fwd_plan import FLAG_STOP  # noqa: PLC0415

        pred, ff = self.pred, self.ff
        assert pred is not None and isinstance(ff, ForwardMapFeedforward)
        launch, stop, held = self._low_flags(t, ref, speed, ff_effort)
        idle = (
            self._first_hold and speed <= STOP_SPEED_KMH
            and int(ff.plan.flag[ff.plan.index_at(t)]) == FLAG_STOP
        )
        if not idle:
            self._first_hold = False
        self._speed_est = pred.step(
            t=t, can_kmh=speed, launch=launch, stop=stop, held=held, idle=idle
        )
        self._speed_pred = None
        self._pred_dev = None
        lag = pred.lag_for(ff_effort)
        if not held and lag is not None and lag > 0.0:
            v_hat = pred.predict_ahead(t=t, lag_s=lag, launch=launch, stop=stop, held=held)
            if v_hat is not None:
                self._speed_pred = v_hat
                self._pred_dev = self.ref_t.at(t + lag) - v_hat  # 目標はぼかした基準（段3）
                pred.stats.add_prediction(t=t, lag_s=lag, pred_kmh=v_hat, can_kmh=speed)
        self._pred_row_dev = ref - speed if self._pred_dev is None else self._pred_dev

    def _c10_offset(
        self,
        t: float,
        ref: float,
        speed: float,
        ff_effort: float,
        *,
        flag_override: int | None = None,
        p_dev: float | None = None,
    ) -> float:
        """C10: 今の列の effort に偏差の分を上乗せしたときの差（上乗せ後 − 今の列）[%]。
        2026-11-08 段2（handover）: flag_override は惰行の補助が入っている行で、計画の印（惰行）の
        代わりに渡す印（通常の行と同じ扱いにして P・DOB・I を効かせる。停C の τ は掛けず、C10 の集計
        にも数えない）。段3: p_dev は P にだけ使う偏差（先読みの偏差。I・DOB は今の偏差のまま）。
        `ref` は目標の基準（ぼかした基準。2026-10-19 段3。開度の列を作った基準と同じ）。
        偏差は今の周期の CAN 車速から（dev ＝ 基準 − 実車速）。表を引く車速の行は案A が基準、
        案B が実車速。惰行・停車保持・先置き・τ なしは 0。"""
        # fwd_plan → ff_bias → mode_report → mode_drive の循環を避けるため、ここで読む
        from src.robot.core.fwd_plan import (  # noqa: PLC0415
            FLAG_COAST,
            FLAG_COAST_FILL,
            FLAG_PREPOS,
            FLAG_STOP,
            coast_assist_effort_detail,
            deviation_offset_detail,
        )

        ff = self.ff
        assert isinstance(ff, DeviationForwardFeedforward)
        assert self.c10 is not None
        plan = ff.plan
        i = plan.index_at(t)
        v = self.cfg.vehicle
        flag_now = int(plan.flag[i]) if flag_override is None else int(flag_override)
        kwargs: dict[str, Any] = {
            "effort": ff_effort,
            "flag": flag_now,
            "need_kmhs": float(plan.need_accel_kmhs[i]),
            "ref_kmh": ref,
            "row_kmh": ref if ff.deviation_row == "reference" else speed,
            # C13: 予測を使う周期は「基準の L 秒先 − 予測した L 秒先の車速」。それ以外は今の偏差
            "dev_kmh": ref - speed if self._pred_dev is None else self._pred_dev,
            "tau_accel_s": ff.tau_accel_s,
            "tau_brake_s": ff.tau_brake_s,
            "accel_min_pct": v.min_accel_opening_pct,
            "brake_min_pct": v.min_brake_opening_pct,
            "stops_ahead": bool(plan.stops_ahead[i]) if plan.stops_ahead is not None else False,
            # 段5-2: 計画が行ごとに決めた表（規則が legacy なら None ＝ 今までと同じ）
            "side": plan.side_for(i, ff_effort > 0.0),
        }
        # 2026-10-31 段4 案2（c10_release_table）: ブレーキの行は、実開度の山（直近
        # RELEASE_WINDOW_S 秒の最深の u）からの戻し量つきの表で Δu を引く。
        # 山が無ければ None ＝ 今までと同じ
        if (
            self.cfg.forward_map.c10_release_table and self.dob is not None
            and ff_effort < 0.0
        ):
            kwargs["release_peak_u_pct"] = self.dob.recent_peak_brake(t)
        # 2026-12-01 6f（c10_extrapolate_table_edge）: 表の端の先を比例で深く踏み、使っている
        # ペダルの最大開度で止める。この kwargs を使う下の呼び出し（P のみ・I 抜き・倍率なし・
        # 停C）は全部同じ上限になる。無ければ今までと同じ
        if self.cfg.forward_map.c10_extrapolate_table_edge and ff_effort != 0.0:
            kwargs["extrapolate_max_pct"] = (
                v.max_accel_opening_pct if ff_effort > 0.0 else v.max_brake_opening_pct
            )
        # 段6d: 偏差の積分 I。7.5 km/h 以上の、FF がそのペダルの行だけで貯める。それ以外は 0 に戻す
        # （惰行の行は呼び出し側で補助の有無を見て決める）。P の偏差と同じ dev を足す
        # 2026-11-01 ProblemReport_20261101_低速へIを広げる 段1: 場面の条件（eligible）と車速の条件
        # （low ＝ 基準・実車速の小さい方が 7.5 km/h 未満）を分け、low の行は
        # c10_integral_low_speed に従う。
        # 停C の行（deep_only）は I より前に分かる必要があるので、τ_end の計算を I の前へ移した
        # （tau_s は統計を持たない。stats.add は下の元の場所で 1 回だけ）
        from src.robot.core.ff_model import STOP_SPEED_KMH  # noqa: PLC0415

        ci = self.c10_int
        integral_kmhs = 0.0
        tau_end: float | None = None
        if self.stop_end is not None and flag_override is None:
            # C15 停C: 停車まぎわのブレーキの行は、P の τ を「基準が 0 になるまでの残り時間
            # （ブレーキの遅れより短くしない）」にして引き直し、開度の範囲に収める
            tau_end = (
                self.stop_end.tau_s(t, self.ref.at(t), flag_now == FLAG_STOP)
                if ff_effort < 0.0 and flag_now not in (FLAG_COAST, FLAG_PREPOS)
                else None
            )
            # 2026-10-23 段6-2 (c): 普段の τ より弱くしない（残り時間が長いときは普段のまま）
            tau_end = cap_stop_end_tau(
                tau_end, ff.tau_brake_s, self.cfg.forward_map.stop_end_tau_cap_normal
            )
        dt_ci = 0.0 if self._ci_prev_t is None else t - self._ci_prev_t
        self._ci_dt_s = dt_ci  # 惰行の補助（_coast_assist）が同じ周期の dt に使う（二重計上しない）
        # 2026-11-08 段2: handover が on のとき、先置きの行は I に触らない（惰行の区間の終わりで
        # 次がアクセルの行なら I を捨てずに続ける。先置きの行は惰行の区間の最後の 0.2 秒）
        keep_i_prepos = self._ho_on and flag_now == FLAG_PREPOS
        if ci is not None and ff_effort != 0.0 and not keep_i_prepos:
            is_accel_ci = ff_effort > 0.0
            tau_ci = ff.tau_accel_s if is_accel_ci else ff.tau_brake_s
            top_ci = float(ff.table.meta.get("stop_max_speed_kmh") or 7.5)
            eligible = flag_now not in (FLAG_COAST, FLAG_STOP, FLAG_PREPOS)
            low_ci = min(ref, float(kwargs["row_kmh"])) < top_ci
            if ci.low_speed != "off" and speed <= STOP_SPEED_KMH:
                eligible = False  # 停車速度以下は 0 に戻す（次の発進へ持ち越さない）
            # 1-3: a_I の τ は普段の τ のまま（停C が kwargs["tau_brake_s"] を縮めても先に計算済み）
            integral_kmhs = ci.row(
                is_accel=is_accel_ci, eligible=eligible, dev_kmh=float(kwargs["dev_kmh"]),
                dt_s=dt_ci, tau_s=tau_ci, low=low_ci,
                deep_only=tau_end is not None and not is_accel_ci,
            )
            self._ci_active = (
                eligible and (not low_ci or ci.low_speed != "off")
                and ci.side_on(is_accel_ci) and bool(tau_ci and tau_ci > 0.0)
            )
        self._ci_prev_t = t
        if p_dev is not None:
            kwargs["dev_kmh"] = p_dev  # 段3: P だけ先読みの偏差（I は上で今の偏差を使った）
        fm_sd = self.cfg.forward_map
        plg_on = fm_sd.c10_p_local_gain != "off"
        sd_row = (
            fm_sd.c10_small_dev_band or fm_sd.c10_d_term or plg_on or fm_sd.c10_p_lag_s > 0.0
        ) and self._small_dev_row(
            t, i, plan, ff_effort, flag_now,
            flag_override=flag_override, p_dev=p_dev, tau_end=tau_end,
            low=min(ref, float(kwargs["row_kmh"]))
            < float(ff.table.meta.get("stop_max_speed_kmh") or 7.5),
        )
        if sd_row and plg_on and ff_effort > 0.0:
            # 2026-11-10 段9（c10_p_local_gain）: P の加速度 dev ÷ τ だけを局所の効きの倍率で割る
            # （I・DOB は今のまま）。帯・D は dev に畳まれるので一緒に割られる（意図どおり）
            ratio, k_eff = self._p_local_gain_div(float(kwargs["row_kmh"]), ff_effort,
                                                  float(kwargs["need_kmhs"]))
            self._p_local_ratio, self._p_gain_div = ratio, k_eff
            kwargs["p_gain_div"] = k_eff
        if sd_row and (fm_sd.c10_small_dev_band or fm_sd.c10_d_term):
            # 2026-11-09 段2・4: P に渡る偏差だけを置き換える（I・DOB は今の dev のまま）。
            # dev_P ＝ f(dev) ＋ Td ×（need − a_meas）。帯の f は D に掛けない
            dev_p = float(kwargs["dev_kmh"])
            if fm_sd.c10_small_dev_band:
                dev_p = small_dev_band(dev_p, fm_sd.c10_small_dev_e_kmh, fm_sd.c10_small_dev_r)
                self._sdb_p_kmh = dev_p
            if fm_sd.c10_d_term:
                tau_d = ff.tau_accel_s if ff_effort > 0.0 else ff.tau_brake_s
                dwin = self._d_win
                use_filter = fm_sd.c10_d_accel_source == "filter"
                a_meas = None
                if tau_d is not None and ff.deviation_c > 0.0:
                    if use_filter:
                        a_meas = self._d_af
                    elif len(dwin) >= 3:
                        a_meas = fit_slope([w[0] for w in dwin], [w[1] for w in dwin])
                if a_meas is not None:
                    # Td ＝ coef × τ ÷ deviation_c ＝ coef × そのペダルの遅れ L（既定 coef ＝ 1）
                    d_dev = d_term_dev(
                        fm_sd.c10_d_td_coef * tau_d / ff.deviation_c,
                        float(kwargs["need_kmhs"]), a_meas,
                    )
                    dev_p += d_dev
                    self._d_term_kmh, self._d_accel_kmhs = d_dev, a_meas
            kwargs["dev_kmh"] = dev_p
        if (
            fm_sd.c10_p_lag_s > 0.0 and sd_row and ff_effort > 0.0
            and float(kwargs["row_kmh"]) >= fm_sd.c10_p_lag_min_kmh
        ):
            # 2026-11-11 PDCA-8-3（c10_p_lag_s）: 帯・D を掛けたあとの最終の P の偏差に 1 次の遅れ
            # （I・DOB は今の dev のまま）。dt ≦ 0 は前の値を保つ
            self._p_lag_kmh = p_lag_step(
                self._p_lag_kmh, float(kwargs["dev_kmh"]), dt_ci, fm_sd.c10_p_lag_s
            )
            kwargs["dev_kmh"] = self._p_lag_kmh
        else:
            self._p_lag_kmh = None  # 条件を外れたら捨てる（次は今の偏差から始める）
        kwargs["integral_kmhs"] = integral_kmhs
        fb_table = self._fb_table()  # 段8-b
        # 段4 (ア): 局所の効きの倍率で、P と DOB の上乗せの差を割る（deviation_offset_detail の
        # 中で、min のクランプの前）。停C の引き直し・DOB の分け方も同じ倍率。
        # キー off・meta なしは 1
        gain_ratio = self._local_gain_ratio(float(kwargs["row_kmh"]), ff_effort)
        kwargs["gain_ratio"] = gain_ratio
        dob = self.dob
        # C11: 押しているペダルの行にだけ、そのペダルの外乱の推定を引いて表を引く。
        # DOB の分は「P ＋ DOB の上乗せ − P だけの上乗せ」で別に出す（ログ・集計用）
        d_row = (
            0.0 if dob is None or ff_effort == 0.0
            else self._dob_estimate(ff_effort > 0.0, speed, int(plan.flag[i]), ref)
        )
        # 2026-10-18 段2q ③ `135125` の修正: 推定を更新しない低速の行（発進の前のブレーキを離す所
        # など）では使わない。そこで持ち越したブレーキの推定（−0.05〜−0.35）がブレーキを浅くし、
        # 発進で早く動き出した（アクセルを踏み始めた瞬間の偏差 +0.04〜+0.37 → +0.32〜+0.90）
        # 2026-10-23 段6-2: 設定が両方 false なら今までと同じ（低速の行は 0）。
        # dob_low_speed_fade なら 1 → 0 へ連続に薄める（`_dob_weight`）
        if (
            self.cfg.forward_map.coast_fill_same_pedal and flag_now == FLAG_COAST_FILL
            and flag_override is None and ff_effort != 0.0 and tau_end is None
            and (ff.tau_accel_s if ff_effort > 0.0 else ff.tau_brake_s) is not None
        ):
            # 2026-11-09 段6a（coast_fill_same_pedal）: 惰行の埋めの行は FF が「効き始めで保つ開度」
            # （要る加速度とは無関係）なので、「FF ＋ Δu」
            # （Δu ＝ invert(row, need ＋ Δa) − invert(ref, need)）
            # だと u0 が表のアクセル側・u1 がブレーキ側になり Δu が −9% 跳ねた（10-31 不採用）。
            # handover の行（`_coast_handover`・2026-11-08 修正）と同じく、そのペダルの側だけ表を
            # 1 回で直接引く: u1 ＝ invert(row, need ＋ dev_P ÷ τ ＋ a_I − dob)。反対の符号なら
            # min（＋下限）に止まるので、アクセルの行がブレーキ側へ跳ばない。
            # 下限（遊びの下限 − min）は PlayFloor があれば onset_u_pct に渡す（ブレーキの除外の行は
            # 渡さない）。局所の効きの倍率（gain_ratio）・停C・帯の cap はこの行では掛けない
            is_acc = ff_effort > 0.0
            fl_f: float | None = None
            if self._pf is not None and not (
                not is_acc and self._pf_brake_exempt(t, i, plan, ref, speed)
            ):
                launch_f, stop_f = self._row_sides(plan, i, ref, is_acc)
                fl_f = self._pf.floor_effort(ref, is_accel=is_acc, launch=launch_f, stop=stop_f)
            ckw: dict[str, Any] = {
                "is_accel": is_acc, "need_kmhs": kwargs["need_kmhs"], "ref_kmh": ref,
                "row_kmh": kwargs["row_kmh"],
                "dev_kmh": kwargs["dev_kmh"],  # p_dev があれば上で入れ替え済み
                "tau_s": ff.tau_accel_s if is_acc else ff.tau_brake_s,
                "accel_min_pct": kwargs["accel_min_pct"], "brake_min_pct": kwargs["brake_min_pct"],
                "stops_ahead": kwargs["stops_ahead"], "side": kwargs["side"],
            }
            if fl_f is not None:
                min_f = v.min_accel_opening_pct if is_acc else v.min_brake_opening_pct
                ckw["onset_u_pct"] = max(abs(fl_f) - min_f, 0.0)
            total_f, cut_sh, cut_dp = coast_assist_effort_detail(
                fb_table, dob_kmhs=d_row, integral_kmhs=integral_kmhs, **ckw
            )
            without_f = (
                coast_assist_effort_detail(fb_table, integral_kmhs=integral_kmhs, **ckw)[0]
                if d_row != 0.0 else total_f
            )
            # 2026-11-09 段6e（coast_fill_brake_wait_floor）: ブレーキの行で p_brake が off を超える
            # （遅れの見込み）間は、合計を下限の深さまでに切る（`_coast_handover` の cap_fl と同じ。
            # ref は p の作りでは ref_t と同じぼかした基準）。
            # 切ったときは I に深い向きに切られたと知らせ（_ci_deep）、ログの DOB・I の分も
            # 切った後に合わせる
            cap_ff: float | None = None
            if (
                self.cfg.forward_map.coast_fill_brake_wait_floor and not is_acc
                and fl_f is not None and self._ho_on
            ):
                pc = self._ho_p_cache
                p_b_f = (
                    pc[2] if pc is not None and pc[0] == t else self._handover_p(t, ref, speed)[1]
                )
                if p_b_f is not None and p_b_f > self.cfg.forward_map.coast_off_kmh:
                    cap_ff = fl_f
            cap_f = (lambda x: max(x, cap_ff)) if cap_ff is not None else (lambda x: x)  # noqa: E731
            capped_f = cap_ff is not None and total_f < cap_ff - 1e-9
            if capped_f and self.coast is not None:
                self.coast.stats.fill_wait_capped += 1
            total_f = cap_f(total_f)
            without_f = cap_f(without_f)
            if self.stop_end is not None:
                self.stop_end.stats.add(False)
            if ci is not None and self._ci_active:
                self._ci_clamped = cut_sh  # 下限で浅く切られた向きへは貯めない
                self._ci_deep = cut_dp or capped_f
                self._ci_kmhs = integral_kmhs
                self._ci_pct = total_f - cap_f(coast_assist_effort_detail(
                    fb_table, dob_kmhs=d_row, integral_kmhs=0.0, **ckw
                )[0])
            if dob is not None:
                # 通常の行と同じ: DOB の分は「推定を引いた開度 − 引かない開度」
                self._dob_effort = total_f - without_f
                if self.dob_stats is not None:
                    self.dob_stats.add_effort(is_accel=is_acc, effort_pct=self._dob_effort)
            delta_f = total_f - ff_effort
            self.c10.add(
                is_accel=is_acc, delta_pct=delta_f, clamped=cut_sh,
                prev_clamped=self._c10_prev_clamped,
            )
            self._c10_prev_clamped = cut_sh
            return delta_f
        new, clamped = deviation_offset_detail(fb_table, dob_kmhs=d_row, **kwargs)
        if gain_ratio != 1.0 and ff_effort != 0.0:
            kwargs["gain_ratio"] = 1.0
            undivided, _ = deviation_offset_detail(fb_table, dob_kmhs=d_row, **kwargs)
            kwargs["gain_ratio"] = gain_ratio
            self.c10.add_gain(is_accel=ff_effort > 0.0, cut_pct=undivided - new)
        if self.stop_end is not None:
            if tau_end is None:
                self.stop_end.stats.add(False)
            else:
                normal = new
                kwargs["tau_brake_s"] = tau_end  # p_only（DOB の分けるとき）も同じ τ で出す
                # 段3（停止間際 FB）: 設定が true なら P の偏差を先読み
                # （Tp 秒先の基準 −（今の車速 ＋ 実測の加速度 × Tp）。保持の場面の段13 と同じ式）。
                # 停止の手前は加速度が 0 ではないので banded_accel（帯で 0 に丸める）は使わない。
                # 窓が 3 点未満・C13 有効は今の偏差のまま
                swin = self._stop_speed_win if self._stop_pred_tp_s is not None else None
                if swin is not None and self._stop_pred_tp_s is not None and len(swin) >= 3:
                    accel_meas = fit_slope([w[0] for w in swin], [w[1] for w in swin])
                    # 2026-10-31 段3c（ProblemReport_20261031_停止間際 FB・ユーザー決定）:
                    # 先の G の変わり目は FF に任せ、今の G のずれだけを見る。
                    # 偏差 ＝ max(0, ref_t(t) ＋ a_ref × Tp) − max(0, 車速 ＋ a_meas × Tp)
                    # （a_ref ＝ 同じ窓の ref_t の傾き。段3b の「予測車速は 0 で止める」も含む）
                    accel_ref = fit_slope([w[0] for w in swin], [w[2] for w in swin])
                    self._stop_pred_dev = predicted_deviation_current_g(
                        ref, accel_ref, speed, accel_meas, self._stop_pred_tp_s
                    )
                    kwargs["dev_kmh"] = self._stop_pred_dev
                new, clamped = deviation_offset_detail(fb_table, dob_kmhs=d_row, **kwargs)
                new = self.stop_end.clamp(new, ff_effort)
                self._stop_end_tau_s = tau_end
                self.stop_end.stats.add(True, normal - new)  # 深い向きが正
        if ci is not None and self._ci_active:
            from src.robot.core.fwd_plan import EFFORT_LIMIT_PCT  # noqa: PLC0415

            self._ci_clamped = clamped
            # 6f: 表の端の先を伸ばしているときの上限は最大開度（そこで止まれば深く切られた）
            ext_max = kwargs.get("extrapolate_max_pct")
            deep_limit = EFFORT_LIMIT_PCT if ext_max is None else min(EFFORT_LIMIT_PCT, ext_max)
            self._ci_deep = abs(new) >= deep_limit - 1e-9
            self._ci_kmhs = integral_kmhs
            kwargs["integral_kmhs"] = 0.0
            without_i, _ = deviation_offset_detail(fb_table, dob_kmhs=d_row, **kwargs)
            self._ci_pct = new - without_i
            # 2026-11-02 ProblemReport_20261101_低速へIを広げる 追記2
            # （dob_effort_pct が I を含んでいた）: 下の p_only（DOB の分を出す）は I も入れて引く。
            # 0 のままだと _dob_effort が DOB ＋ I になる
            kwargs["integral_kmhs"] = integral_kmhs
        delta = new - ff_effort
        if self.band_cap_pct is not None:
            # 段6 P1: 動き出す開度の帯（低速・FF がブレーキで min〜停車保持）の P は cap まで
            capped = cap_p_in_breakaway_band(
                delta, ff_effort, speed, speed_top_kmh=self.band_cap_top_kmh,
                brake_min_pct=v.min_brake_opening_pct,
                hold_pct=self.cfg.stop_brake_opening_pct, cap_pct=self.band_cap_pct,
            )
            if capped != delta:
                self.band_cap_cycles += 1
                self.band_cap_pct_sum += abs(delta - capped)
                delta = capped
        if plan.stop_tail is not None and plan.stop_tail[i]:
            # 2026-11-03 停車前の踏み増し: 区間の P はブレーキを深くする向きだけ残す
            self.stop_tail_cycles += 1
            clipped_tail = clip_stop_tail_delta(delta)
            if clipped_tail != delta:
                self.stop_tail_clipped_cycles += 1
                delta = clipped_tail
        if dob is not None:
            p_only, _ = deviation_offset_detail(fb_table, **kwargs)
            self._dob_effort = (new - p_only) if ff_effort != 0.0 else 0.0
            if self.dob_stats is not None and ff_effort != 0.0:
                self.dob_stats.add_effort(is_accel=ff_effort > 0.0, effort_pct=self._dob_effort)
        if flag_override is not None:
            return delta  # handover の行は C10 の集計・前の周期の min 止めに数えない
        if ff_effort != 0.0:
            self.c10.add(
                is_accel=ff_effort > 0.0, delta_pct=delta, clamped=clamped,
                prev_clamped=self._c10_prev_clamped,
            )
        self._c10_prev_clamped = clamped
        return delta

    def _small_dev_row(
        self, t: float, i: int, plan: Any, ff_effort: float,
        flag_now: int, *, flag_override: int | None, p_dev: float | None,
        tau_end: float | None, low: bool,
    ) -> bool:
        """2026-11-09 段2・4: 帯（c10_small_dev_band）と D（c10_d_term）を掛ける行か。通常の C10 の
        行（FF がアクセルかブレーキ）で、7.5 km/h 以上のものだけ。掛けない行（迷ったら掛けない）:
        低速（基準・実車速の小さい方が meta stop_max_speed_kmh 未満。I と同じ判定）・
        先読みの偏差を使う行（p_dev・C13 の予測）・停C（tau_end）・handover の行（flag_override）・
        惰行・停車保持・先置き・惰行の埋めの行（計画の印）・停車前の踏み増し（plan.stop_tail）・
        発進のブレーキの帯（plan.launch_band と B-1 の伸ばした周期）。保持の場面
        （hold_scene）は _cycle で C10 の上乗せごと捨てられ、ログの列も空に戻す。"""
        from src.robot.core.fwd_plan import (  # noqa: PLC0415
            FLAG_COAST,
            FLAG_COAST_FILL,
            FLAG_PREPOS,
            FLAG_STOP,
        )

        if ff_effort == 0.0 or low or flag_override is not None or p_dev is not None:
            return False
        if tau_end is not None or self._pred_dev is not None:
            return False
        if flag_now in (FLAG_COAST, FLAG_STOP, FLAG_PREPOS, FLAG_COAST_FILL):
            return False
        st = getattr(plan, "stop_tail", None)
        if st is not None and bool(st[i]):
            return False
        lb = getattr(plan, "launch_band", None)
        return not ((lb is not None and bool(lb[i])) or self._b1_in_extension(t))

    def _pf_brake_exempt(self, t: float, i: int, plan: Any, ref_t: float, speed: float) -> bool:
        """遊びの下限をブレーキの行に掛けない行か（2026-11-08 段1）: 7.5 km/h（meta の
        stop_max_speed_kmh）未満（基準・実車速の小さい方。C10 の low と同じ）・発進のブレーキの帯
        （plan.launch_band と B-1 で伸ばした周期）・停車前の踏み増し（plan.stop_tail）・
        停C の区間（τ_end あり）。保持の場面（hold_scene）は呼ぶ側が外す。"""
        top = float(self.ff.table.meta.get("stop_max_speed_kmh") or 7.5)  # type: ignore[attr-defined]
        if min(ref_t, speed) < top:
            return True
        lb = getattr(plan, "launch_band", None)
        if (lb is not None and bool(lb[i])) or self._b1_in_extension(t):
            return True
        st = getattr(plan, "stop_tail", None)
        if st is not None and bool(st[i]):
            return True
        return self._stop_end_tau_s is not None

    def _play_floor_row(
        self, t: float, ref_t: float, speed: float, ff_effort: float, c10_effort: float
    ) -> float:
        """2026-11-08 段1: C10 の行（FF がアクセルまたはブレーキ）の開度を、車速ごとの遊びの下限
        より浅くしない。戻り値は新しい c10_effort（上乗せの差）。下限を掛けない行
        （先置き・停車保持・惰行・ブレーキの除外の行・FF が下限より浅い行）は c10_effort のまま。
        切られた分は C10 の I に「浅く切られた」として知らせる（min で止めたのと同じ扱い。
        その向きへさらに貯めない）。"""
        from src.robot.core.fwd_plan import (  # noqa: PLC0415
            FLAG_COAST,
            FLAG_PREPOS,
            FLAG_STOP,
        )

        ff = self.ff
        assert isinstance(ff, DeviationForwardFeedforward) and self._pf is not None
        plan = ff.plan
        i = plan.index_at(t)
        if int(plan.flag[i]) in (FLAG_COAST, FLAG_STOP, FLAG_PREPOS):
            return c10_effort
        is_accel = ff_effort > 0.0
        if not is_accel and self._pf_brake_exempt(t, i, plan, ref_t, speed):
            self._pf.stats.brake_skipped += 1
            return c10_effort
        launch, stop = self._row_sides(plan, i, ref_t, is_accel)
        row_kmh = ref_t if ff.deviation_row == "reference" else speed
        fl = self._pf.floor_effort(row_kmh, is_accel=is_accel, launch=launch, stop=stop)
        total, floored = apply_floor(ff_effort, c10_effort, fl)
        raise_pct = abs(total) - abs(ff_effort + c10_effort) if floored else 0.0
        if fl is not None:
            self._pf_row = (is_accel, fl, floored, raise_pct)
        if floored and self._ci_active:
            self._ci_clamped = True
        return total - ff_effort if floored else c10_effort

    def _note_integral_cut(
        self, effort: float, accel: float, brake: float, governed: bool
    ) -> None:
        """段6d: 指令が片足ルール・ガバナーなどで浅く切られたかを I に知らせる
        （min・上限の分は _c10_offset で）。
        2026-11-30 段1（forward_map.c10_integral_cut_fix）: true なら、調停・安全網・ガバナーで
        指令より浅く出た周期は「深くしたい指令を浅くした」ので深い向きに切られたと知らせる
        （浅い向きは min・遊びの下限だけ）。false は今までどおり浅い向きに知らせる。"""
        if self.c10_int is None or not self._ci_active:
            return
        if effort < 0.0:
            shallow = brake < -effort - 0.05
        else:
            shallow = accel < effort - 0.05
        if self.cfg.forward_map.c10_integral_cut_fix:
            self.c10_int.note_cut(
                shallow=self._ci_clamped, deep=self._ci_deep or shallow or governed
            )
        else:
            self.c10_int.note_cut(
                shallow=shallow or governed or self._ci_clamped, deep=self._ci_deep
            )

    def _cross_p(self, t: float, ref_t: float, speed: float) -> tuple[float | None, float | None]:
        """段3: 反対のペダルへ移る規則の先読みの偏差 p（アクセル用・ブレーキ用。遅れが測れない
        ペダルは今の偏差 ref_t − 車速）。作りは `_handover_p` と同じ
        （窓は decel_stop.slope_window_s の CAN 車速と ref_t の最小二乗の傾き・
        Tp ＝ ペダルの遅れ ＋ 窓 ÷ 2・窓が 3 点未満は今の偏差）
        だが、handover が off でも毎周期窓を進める独自の窓を持つ。"""
        win = self._cross_win
        win.append((t, speed, ref_t))
        while win and win[0][0] < t - self.cfg.decel_stop.slope_window_s - 1e-9:
            win.popleft()
        dev = ref_t - speed
        if len(win) < 3:
            return dev, dev
        a_meas = fit_slope([w[0] for w in win], [w[1] for w in win])
        a_ref = fit_slope([w[0] for w in win], [w[2] for w in win])
        ff = self.ff
        half = self.cfg.decel_stop.slope_window_s / 2.0
        out: list[float] = []
        for lag in (
            getattr(ff, "dob_lag_accel_s", None), getattr(ff, "dob_lag_brake_s", None)
        ):
            if lag is None:
                out.append(dev)
            else:
                out.append(predicted_deviation_current_g(
                    ref_t, a_ref, speed, a_meas, float(lag) + half
                ))
        return out[0], out[1]

    def _cross_pedal_row(
        self, t: float, ref_t: float, speed: float, ff_effort: float,
        c10_effort: float | None, hold_scene: int | None, *, extra_pct: float = 0.0,
    ) -> float | None:
        """2026-11-30 ProblemReport_20261130 段3（forward_map.cross_pedal_enabled）: 計画の
        ペダルがもう浅くできないのに偏差が大きいとき、反対のペダルへ移る。戻り値は新しい
        c10_effort（移っていなければそのまま）。
        入る: FF ≠ 0・計画の行が惰行・停止・先置きでない・停車保持の場面でない・
        (a) 計画がアクセルなら ref_t − 車速 ≤ −enter、ブレーキなら ≥ +enter。さらに反対の
        ペダルの先読みの偏差 p も同じ向きで enter を超えていること（ブレーキへ移るなら
        p_b ≤ −enter・アクセルへ移るなら p_a ≥ +enter。p が None なら今の偏差 ＝ 追加条件なし。
        2026-12-01 6e: 戻した直後は p が先に exit の内側へ入るので、今の偏差だけで入り直すと
        0.05 s ごとに入り切りしていた）・
        (b) |FF ＋ c10 ＋ extra_pct（保持の PI・launch_move_hold の足し）| が計画のペダルの
        下限（遊びの下限が掛かっていればその開度、無ければ min）
        ＋ 0.05% 以内。
        移っている間: 反対のペダルの開度は「要る加速度 ＋ 偏差 ÷ τ」をそのペダルの表で引いた値
        （`coast_assist_effort_detail`・遊びの下限つき・I と DOB は使わない）。I は reset・DOB の
        分は 0・遊びの下限の記録は捨てる。
        戻す: 反対のペダルの先読みの偏差 p が向きつきで d × p ≤ exit、または計画の行が惰行・停止・
        先置き・停車保持・FF ＝ 0・FF の向きが反対のペダルと同じになったとき。
        （2026-12-01 6a: 移った向き d で `d × p ≤ exit` なら戻す。アクセルへ移っていれば
        p ≤ exit、ブレーキへ移っていれば p ≥ −exit。p が帯 |p| ≤ exit を 1 周期で跨いで
        反対側へ抜けても戻る。）
        移る時・戻る時は DOB の推定を reset する（6b。移っている間は DOB を更新しない）。
        開度の深さ（6c）: 表の端を超える要る加速度は、端から比例で深く踏む（上限は
        そのペダルの最大開度。`coast_assist_effort_detail` の extrapolate_max_pct）。"""
        from src.robot.core.fwd_plan import (  # noqa: PLC0415
            FLAG_COAST,
            FLAG_PREPOS,
            FLAG_STOP,
            coast_assist_effort_detail,
        )

        p_a, p_b = self._cross_p(t, ref_t, speed)  # 窓は毎周期進める
        ff = self.ff
        if c10_effort is None or not isinstance(ff, DeviationForwardFeedforward):
            self._cross_leave()
            return c10_effort
        fm = self.cfg.forward_map
        v = self.cfg.vehicle
        plan = ff.plan
        i = plan.index_at(t)
        dev = ref_t - speed
        blocked = (
            ff_effort == 0.0 or int(plan.flag[i]) in (FLAG_COAST, FLAG_STOP, FLAG_PREPOS)
            or hold_scene == 1
        )
        if self._cross_dir != 0:
            d = self._cross_dir
            p = p_a if d > 0 else p_b
            p = dev if p is None else p
            if (
                blocked or (ff_effort > 0.0) == (d > 0) or d * p <= fm.cross_pedal_exit_dev_kmh
            ):
                self._cross_leave()
                return c10_effort
        else:
            if blocked:
                return c10_effort
            plan_accel = ff_effort > 0.0
            if (dev > -fm.cross_pedal_enter_dev_kmh) if plan_accel else (
                dev < fm.cross_pedal_enter_dev_kmh
            ):
                return c10_effort
            # 6e: 反対のペダルの先読みの偏差 p も同じ向きで enter を超えていること
            p_opp = p_b if plan_accel else p_a
            p_opp = dev if p_opp is None else p_opp
            if (p_opp > -fm.cross_pedal_enter_dev_kmh) if plan_accel else (
                p_opp < fm.cross_pedal_enter_dev_kmh
            ):
                return c10_effort
            if self._pf_row is not None:
                bottom = abs(self._pf_row[1])
            else:
                bottom = v.min_accel_opening_pct if plan_accel else v.min_brake_opening_pct
            if abs(ff_effort + c10_effort + extra_pct) > bottom + INTERLOCK_TOL_PCT:
                return c10_effort
            d = -1 if plan_accel else 1  # 計画がアクセルならブレーキ（−1）へ移る
        is_acc = d > 0
        tau = ff.tau_accel_s if is_acc else ff.tau_brake_s
        if tau is None:
            self._cross_leave()  # 反対のペダルの遅れが測れていなければ移らない
            return c10_effort
        row_kmh = ref_t if ff.deviation_row == "reference" else speed
        min_pct = v.min_accel_opening_pct if is_acc else v.min_brake_opening_pct
        onset: float | None = None
        if self._pf is not None:
            launch, stop = self._row_sides(plan, i, ref_t, is_acc)
            fl = self._pf.floor_mag(row_kmh, is_accel=is_acc, launch=launch, stop=stop)
            if fl is not None:
                onset = max(fl - min_pct, 0.0)
        effort = coast_assist_effort_detail(
            self._fb_table(), is_accel=is_acc, need_kmhs=float(plan.need_accel_kmhs[i]),
            ref_kmh=ref_t, row_kmh=row_kmh, dev_kmh=dev, tau_s=tau,
            accel_min_pct=v.min_accel_opening_pct, brake_min_pct=v.min_brake_opening_pct,
            stops_ahead=bool(plan.stops_ahead[i]) if plan.stops_ahead is not None else False,
            onset_u_pct=onset, integral_kmhs=0.0, dob_kmhs=0.0,
            extrapolate_max_pct=(
                v.max_accel_opening_pct if is_acc else v.max_brake_opening_pct
            ),
        )[0]
        if self._cross_dir == 0:
            if self.dob is not None:
                self.dob.reset()  # 移る時: 直前までの推定を持ち込まない（6b）
            if is_acc:
                self.cross_events_accel += 1
            else:
                self.cross_events_brake += 1
        self._cross_dir = d
        if is_acc:
            self.cross_cycles_accel += 1
        else:
            self.cross_cycles_brake += 1
        self._cross_now = d
        self._cross_pred_dev = p_a if is_acc else p_b
        if self.c10_int is not None:
            self.c10_int.reset()
        self._ci_active = False
        self._ci_pct = self._ci_kmhs = 0.0
        if self.dob is not None:
            self._dob_effort = 0.0
        self._pf_row = None
        return effort - ff_effort

    def _cross_leave(self) -> None:
        """反対のペダルへ移っていたら戻す（移っている間に学んだ DOB は捨てる。6b）。"""
        if self._cross_dir != 0:
            self._cross_dir = 0
            if self.dob is not None:
                self.dob.reset()

    def _handover_p(
        self, t: float, ref_t: float, speed: float
    ) -> tuple[float | None, float | None]:
        """2026-11-08 段2: handover の先読みの偏差 p（アクセル用・ブレーキ用。遅れが測れないペダルは
        None）。p ＝ max(0, 基準 ＋ 基準の傾き × Tp) − max(0, 車速 ＋ 実測の傾き × Tp)
        （`predicted_deviation_current_g`。停C の段3c と同じ作り方）。傾きは直近
        decel_stop.slope_window_s 秒の CAN 車速・ぼかした基準の最小二乗。窓が 3 点未満は今の偏差。
        Tp ＝ ペダルの遅れ ＋ 窓 ÷ 2。毎周期呼んで窓を進める。"""
        win = self._ho_win
        win.append((t, speed, ref_t))
        while win and win[0][0] < t - self.cfg.decel_stop.slope_window_s - 1e-9:
            win.popleft()
        if len(win) >= 3:
            a_meas = fit_slope([w[0] for w in win], [w[1] for w in win])
            a_ref = fit_slope([w[0] for w in win], [w[2] for w in win])
        else:
            a_meas = a_ref = 0.0
        out: list[float | None] = []
        for pedal in (PEDAL_ACCEL, PEDAL_BRAKE):
            tp = self._ho_tp.get(pedal)
            out.append(
                None if tp is None
                else predicted_deviation_current_g(ref_t, a_ref, speed, a_meas, tp)
            )
        self._ho_p_cache = (t, out[0], out[1])  # 段6e: 同じ周期の埋めの行が使う
        return out[0], out[1]

    def _coast_handover(
        self, t: float, ref: float, ref_t: float, speed: float, ff_effort: float
    ) -> tuple[float | None, bool]:
        """2026-11-08 段2（forward_map.coast_assist_handover）: 惰行の補助の作り変え。(c10_effort,
        補助中か) を返す。補助中の c10_effort は、惰行の行（計画の FF ＝ 0）なので、絶対開度
        （FF ＝ 表から要る加速度で引いた開度 ＋ C10 の P・DOB・I ＋ 下限）。補助中でなければ通常の
        C10（`_c10_offset`）の上乗せ。入る・離すは `CoastAssist.step_handover`。
        段3: coast_assist_pred_p が true なら P の偏差を先読みの偏差 p にする
        （I・DOB は今の偏差）。"""
        from src.robot.core.fwd_plan import (  # noqa: PLC0415
            FLAG_COAST,
            FLAG_PREPOS,
            coast_assist_effort_detail,
        )

        ff, coast = self.ff, self.coast
        assert isinstance(ff, CoastAssistFeedforward) and coast is not None
        plan = ff.plan
        i = plan.index_at(t)
        p_a, p_b = self._handover_p(t, ref_t, speed)
        pedal = coast.step_handover(
            t=t, i=i, p_accel=p_a, p_brake=p_b, speed_kmh=speed, ref_kmh=ref,
            at_floor=self._ho_at_floor,
        )
        in_coast = int(plan.flag[i]) == FLAG_COAST
        if pedal != PEDAL_ACCEL or not (in_coast or int(plan.flag[i]) == FLAG_PREPOS):
            self._ho_accel_parked = False  # 段6e: アクセルの handover でない周期でリセット
        if in_coast:
            if pedal == PEDAL_ACCEL:
                self._ho_p_now = p_a
            elif pedal == PEDAL_BRAKE:
                self._ho_p_now = p_b
            else:
                cs = [p for p in (p_a, p_b) if p is not None]
                self._ho_p_now = max(cs, key=abs) if cs else None
        c10_normal = lambda: self._c10_offset(t, ref_t, speed, ff_effort)  # noqa: E731
        self._ho_at_floor = False
        # 先置きの行（step_handover が同じペダルのときだけ続ける）は FF ＝ 先置き開度。
        # handover の開度を保ち、先置き開度より浅くしない
        in_prepos = int(plan.flag[i]) == FLAG_PREPOS
        if pedal is None or (ff_effort != 0.0 and not in_prepos):
            return c10_normal(), False
        is_accel = pedal == PEDAL_ACCEL
        tau = ff.tau_accel_s if is_accel else ff.tau_brake_s
        if tau is None:
            return c10_normal(), False
        v = self.cfg.vehicle
        fb_table = self._fb_table()
        # 2026-11-08 修正（実機 W `192004` 1276 s）: 開度は既存の C12（`_coast_assist`）と同じく
        # `coast_assist_effort_detail` で 1 回に直接引く:
        # u1 ＝ invert(row, need ＋ dev_P ÷ τ ＋ a_I − dob)。
        # 符号はペダルで決まり、反対の符号なら min（＋下限）に止まる。以前の「FF ＝ 表(need) に
        # C10 の差 Δu を足す」作りは、要る加速度が惰行より弱い行で invert(need) がアクセル側へ
        # 飛び、ブレーキで入った瞬間に −13% へ飛んだ（Δu ＝ −9.7）ので止めた。
        # _c10_offset を呼ばない代わりに、I の dt（_ci_dt_s・_ci_prev_t）はここで同じ順序で決める
        dt_ci = 0.0 if self._ci_prev_t is None else t - self._ci_prev_t
        self._ci_dt_s = dt_ci
        self._ci_prev_t = t
        if self.stop_end is not None:
            self.stop_end.stats.add(False)  # 停C の集計は通常の周期と同じに 1 回だけ数える
        p_used = p_a if is_accel else p_b
        dev_i = ref_t - speed  # I・DOB は今の偏差
        use_p = self.cfg.forward_map.coast_assist_pred_p and p_used is not None
        dev_p = p_used if use_p else dev_i
        kwargs: dict[str, Any] = {
            "is_accel": is_accel,
            "need_kmhs": float(plan.need_accel_kmhs[i]),
            "ref_kmh": ref_t,
            "row_kmh": ref_t if ff.deviation_row == "reference" else speed,
            "dev_kmh": dev_p,
            "tau_s": tau,
            "accel_min_pct": v.min_accel_opening_pct,
            "brake_min_pct": v.min_brake_opening_pct,
            "stops_ahead": bool(plan.stops_ahead[i]) if plan.stops_ahead is not None else False,
            "side": plan.side_for(i, is_accel),
        }
        # 下限（段1）: 効き始め − 余白（min からの量）を onset_u_pct に渡す。求まらない・
        # ブレーキの除外の行は None
        # 2026-11-09 段6a（coast_assist_accel_no_floor）: アクセルは惰行の行で回生を切らないよう、
        # 下限を渡さない（表の答えが効き始めより浅ければ min。_pf_row も出さない）
        fm_ho = self.cfg.forward_map
        fl: float | None = None
        if self._pf is not None and not (
            not is_accel and self._pf_brake_exempt(t, i, plan, ref_t, speed)
        ) and not (is_accel and fm_ho.coast_assist_accel_no_floor):
            launch, stop = self._row_sides(plan, i, ref_t, is_accel)
            fl = self._pf.floor_effort(ref_t, is_accel=is_accel, launch=launch, stop=stop)
        min_pct = v.min_accel_opening_pct if is_accel else v.min_brake_opening_pct
        if fl is not None:
            kwargs["onset_u_pct"] = max(abs(fl) - min_pct, 0.0)
        d = self._dob_estimate(is_accel, speed, int(plan.flag[i]), ref)
        # I: handover の行は c10_integral_coast_assist に関係なく貯める
        # （`_coast_assist` の ci_on 分岐と同じ形。貯める偏差は今の偏差）
        ci = self.c10_int
        integral_kmhs = 0.0
        if ci is not None:
            from src.robot.core.ff_model import STOP_SPEED_KMH  # noqa: PLC0415

            top_ci = float(ff.table.meta.get("stop_max_speed_kmh") or 7.5)
            low_ci = min(ref_t, float(kwargs["row_kmh"])) < top_ci
            eligible = not (ci.low_speed != "off" and speed <= STOP_SPEED_KMH)
            integral_kmhs = ci.row(
                is_accel=is_accel, eligible=eligible, dev_kmh=dev_i,
                dt_s=dt_ci, tau_s=tau, low=low_ci,
            )
            self._ci_active = (
                eligible and (not low_ci or ci.low_speed != "off") and ci.side_on(is_accel)
            )
        with_dob, cut_shallow, cut_deep = coast_assist_effort_detail(
            fb_table, dob_kmhs=d, integral_kmhs=integral_kmhs, **kwargs
        )
        without = (
            coast_assist_effort_detail(fb_table, integral_kmhs=integral_kmhs, **kwargs)[0]
            if d != 0.0 else with_dob
        )
        # 2026-11-09 段6a（coast_assist_brake_wait_floor）: ブレーキで p_brake が off を超える
        # （遅れの見込み）間は、合計（P・DOB・I）を下限の深さまでに切る（下限で待つ。
        # これ以上深くしない）。
        # 切ったときは I に「深い向きに切られた」と知らせる（_ci_deep。_ci_clamped は浅い向き用の
        # 旗なので使わない）。ログの _dob_effort・_ci_pct は、実際に出した開度に合わせて
        # 「切った後の合計 − 切った後の DOB なし／I なしの開度」にする
        cap_fl: float | None = None
        if (
            fm_ho.coast_assist_brake_wait_floor and not is_accel and fl is not None
            and p_b is not None and p_b > coast.off_kmh
        ):
            cap_fl = fl
        cap = (lambda x: max(x, cap_fl)) if cap_fl is not None else (lambda x: x)  # noqa: E731
        capped = cap_fl is not None and with_dob < cap_fl - 1e-9
        # 2026-11-09 段6e（coast_assist_accel_no_play）: アクセルの答えが効き始め（余白 0）より浅い
        # （min より上）なら min にする。いったん min にしたら効き始め ＋ unpark 幅以上になるまで
        # min のまま（効き始めの上下で毎周期行き来しない）。min にした周期は I を浅い向きへ貯めず、
        # ログの DOB・I の分は 0（実際に出した開度に合わせる）
        parked = False
        if is_accel and fm_ho.coast_assist_accel_no_play and self._pf is not None:
            launch_p, stop_p = self._row_sides(plan, i, ref_t, True)
            onset_mag = self._pf.onset_mag(ref_t, is_accel=True, launch=launch_p, stop=stop_p)
            if onset_mag is not None:
                if self._ho_accel_parked:
                    parked = with_dob < onset_mag + fm_ho.coast_assist_accel_unpark_pct
                else:
                    parked = min_pct + 1e-9 < with_dob < onset_mag - 1e-9
            self._ho_accel_parked = parked
            if parked:
                cap = lambda x: min_pct  # noqa: E731
                coast.stats.handover_parked += 1
        self._dob_effort = cap(with_dob) - cap(without)
        total = cap(with_dob)
        if self._ci_active:
            self._ci_clamped = cut_shallow or parked  # 下限で浅く切られた向きへは貯めない
            self._ci_deep = cut_deep or capped
            self._ci_kmhs = integral_kmhs
            without_i = coast_assist_effort_detail(
                fb_table, dob_kmhs=d, integral_kmhs=0.0, **kwargs
            )[0]
            self._ci_pct = total - cap(without_i)
        if fl is not None:
            kw_nf = {k: x for k, x in kwargs.items() if k != "onset_u_pct"}
            raw = coast_assist_effort_detail(
                fb_table, dob_kmhs=d, integral_kmhs=integral_kmhs, **kw_nf
            )[0]
            floored = abs(total) > abs(raw) + 1e-9
            self._pf_row = (is_accel, fl, floored, abs(total) - abs(raw) if floored else 0.0)
        # (b) の「下限にいる」: 下限があれば下限と同じ深さ以下、無ければ min
        ref_mag = abs(fl) if fl is not None else min_pct
        self._ho_at_floor = abs(total) <= ref_mag + 1e-6
        self._ho_now = 1
        self._coast_effort = total
        coast.note_effort(total)
        if in_prepos:
            if abs(total) < abs(ff_effort):
                total = ff_effort
            return total - ff_effort, True  # _cycle は ff_effort ＋ c10_effort を出す
        return total, True

    def _p_local_gain_div(
        self, row_kmh: float, ff_effort: float, need_kmhs: float
    ) -> tuple[float, float]:
        """2026-11-10 段9: C10 の P の加速度を割る量 (局所の効きの倍率, k_eff)。

        倍率 ＝ meta `local_gain_accel_cruise`（手順2 の定速の保持から測った表）を
        (車速の行, FF の開度 − min − 効き始め) で引いた値
        （`local_gain.local_gain_at`。列は 5 % 刻みなのでその半分まで端の値のまま使う）。
        k ＝ max(1, 倍率 × c ÷ deviation_c)
        （c ＝ c10_p_local_gain_c。c ＝ 6 ＝ deviation_c なら倍率そのまま・c ＝ 3 なら半分）。
        重み w: "cruise" は 要る加速度の大きさ ≦ cruise_kmhs で 1・taper_kmhs で 0 へ直線・
        それより上は 0、"all" は 1。k_eff ＝ 1 ＋ w ×（k − 1）。
        meta に表が無い・引けない（範囲外）なら倍率 1 ＝ k_eff 1。
        """
        fm = self.cfg.forward_map
        meta = self.ff.table.meta  # type: ignore[attr-defined]
        if fm.c10_p_local_gain_source == "hf":
            # 2026-11-10 段10c: 手順2 の保持の正弦波（meta local_gain_accel_hf・周波数 _hz）
            # の倍率 r(v)
            # から k ＝ max(1, r × 10^(G/20) ÷ (c × L × 2πf))。車速で直線補間（範囲の外は端の値）。
            # meta が無い・遅れ（τ）が無い・7.5 km/h 未満は 1（今のまま）
            hz = meta.get("local_gain_accel_hf_hz")
            tau = self.ff.tau_accel_s  # type: ignore[attr-defined]
            ratio_hf = (
                local_gain.hf_ratio_at(meta.get("local_gain_accel_hf"), row_kmh)
                if row_kmh >= local_gain.MIN_SPEED_KMH else None
            )
            if ratio_hf is None or hz is None or tau is None or tau <= 0.0:
                return 1.0, 1.0
            dev_c = self.ff.deviation_c  # type: ignore[attr-defined]
            k = p_local_gain_k_hf(
                ratio_hf, fm.c10_p_local_gain_gm_db, dev_c, tau / dev_c, float(hz)
            ) if dev_c > 0.0 else 1.0
            w = p_local_gain_weight(
                fm.c10_p_local_gain, abs(need_kmhs), fm.c10_p_local_gain_cruise_kmhs,
                fm.c10_p_local_gain_taper_kmhs,
            )
            return ratio_hf, 1.0 + w * (k - 1.0)
        onset = meta.get("accel_onset_u_pct")
        entry = meta.get("local_gain_accel_cruise")
        if entry is None or onset is None or not np.isfinite(onset):
            return 1.0, 1.0
        pmin = self.cfg.vehicle.min_accel_opening_pct
        u_from_onset = abs(ff_effort) - pmin - float(onset)
        ratio = local_gain.local_gain_at(
            entry, row_kmh, u_from_onset, edge_hold_pct=local_gain.CRUISE_COL_STEP_PCT / 2.0
        )
        k = p_local_gain_k(ratio, fm.c10_p_local_gain_c, self.ff.deviation_c)  # type: ignore[attr-defined]
        w = p_local_gain_weight(
            fm.c10_p_local_gain, abs(need_kmhs), fm.c10_p_local_gain_cruise_kmhs,
            fm.c10_p_local_gain_taper_kmhs,
        )
        return ratio, 1.0 + w * (k - 1.0)

    def _local_gain_ratio(self, row_kmh: float, ff_effort: float) -> float:
        """段4 (ア): 今の FF の開度（そのペダルの min からの量 − 効き始め）と車速の行での局所の
        効きの倍率。そのペダルのキーが false・meta なし・表の外・7.5 km/h 未満は 1.0。"""
        if ff_effort == 0.0:
            return 1.0
        fm = self.cfg.forward_map
        is_accel = ff_effort > 0.0
        if not (fm.local_gain_accel if is_accel else fm.local_gain_brake):
            return 1.0
        meta = self.ff.table.meta  # type: ignore[attr-defined]
        pedal = "accel" if is_accel else "brake"
        onset = meta.get(f"{pedal}_onset_u_pct")
        if onset is None or not np.isfinite(onset):
            return 1.0
        v = self.cfg.vehicle
        pmin = v.min_accel_opening_pct if is_accel else v.min_brake_opening_pct
        u_from_onset = abs(ff_effort) - pmin - float(onset)
        return local_gain.local_gain_at(meta.get(f"local_gain_{pedal}"), row_kmh, u_from_onset)

    def _coast_assist(
        self, t: float, ref: float, ref_t: float, speed: float, ff_effort: float
    ) -> float:
        """C12: 惰行の行の補助の開度 [%]（正＝アクセル・負＝ブレーキ。補助しなければ 0）。
        入る・離すは `CoastAssist.step`（毎周期呼ぶ）、踏む量は `fwd_plan.coast_assist_effort`。
        τ が None のペダル（遅れが測れない）は踏まない。DOB の分は
        「推定を引いた開度 − 引かない開度」を `_dob_effort` に入れる
        （低速の行では推定を使わない。C11 と同じ）。
        2026-10-19 段3: 目標（偏差 dev・表の行 ref_kmh）は `ref_t`（ぼかした基準）。入る・離すの
        停車の判定（元の基準が停車速度を超えているか）は `ref`（元の基準）のまま。"""
        # fwd_plan → ff_bias → mode_report → mode_drive の循環を避けるため、ここで読む
        from src.robot.core.ff_model import STOP_SPEED_KMH  # noqa: PLC0415
        from src.robot.core.fwd_plan import coast_assist_effort_detail  # noqa: PLC0415

        ff, coast, dob = self.ff, self.coast, self.dob
        assert isinstance(ff, CoastAssistFeedforward) and coast is not None and dob is not None
        plan = ff.plan
        i = plan.index_at(t)
        pedal = coast.step(t=t, i=i, dev_kmh=ref_t - speed, speed_kmh=speed, ref_kmh=ref)
        if pedal is None or ff_effort != 0.0:
            return 0.0
        is_accel = pedal == PEDAL_ACCEL
        tau = ff.tau_accel_s if is_accel else ff.tau_brake_s
        if tau is None:
            return 0.0
        v = self.cfg.vehicle
        kwargs: dict[str, Any] = {
            "is_accel": is_accel,
            "need_kmhs": float(plan.need_accel_kmhs[i]),
            "ref_kmh": ref_t,
            "row_kmh": ref_t if ff.deviation_row == "reference" else speed,
            "dev_kmh": ref_t - speed,
            "tau_s": tau,
            "accel_min_pct": v.min_accel_opening_pct,
            "brake_min_pct": v.min_brake_opening_pct,
            "stops_ahead": bool(plan.stops_ahead[i]) if plan.stops_ahead is not None else False,
            "side": plan.side_for(i, is_accel),  # 段5-2（規則が legacy なら None）
        }
        if self.cfg.forward_map.coast_floor_onset:
            # 段2r ②: 補助中のそのペダルは手順2 の効き始め以上に置く（meta に無ければ下限なし）
            on = ff.table.meta.get("accel_onset_u_pct" if is_accel else "brake_onset_u_pct")
            kwargs["onset_u_pct"] = None if on is None else float(on)
        d = self._dob_estimate(is_accel, speed, int(plan.flag[i]), ref)
        fb_table = self._fb_table()  # 段8-b
        # 2026-11-01 ProblemReport_20261101_低速へIを広げる 段1 案C: 補助のペダルの側で I を
        # 貯め、a_I を要る加速度に足す（c10_integral_coast_assist が true のとき）。
        # dt は _c10_offset が決めたこの周期の値（_ci_dt_s）。_c10_offset は ff_effort ＝ 0 の行で
        # row() を呼ばないので二重計上しない。
        # 7.5 km/h 未満・停車速度以下の扱いは _c10_offset と同じ（c10_integral_low_speed に従う）
        ci = self.c10_int
        integral_kmhs = 0.0
        ci_on = ci is not None and self.cfg.forward_map.c10_integral_coast_assist
        if ci is not None and ci_on:
            top_ci = float(ff.table.meta.get("stop_max_speed_kmh") or 7.5)
            low_ci = min(ref_t, float(kwargs["row_kmh"])) < top_ci
            eligible = not (ci.low_speed != "off" and speed <= STOP_SPEED_KMH)
            integral_kmhs = ci.row(
                is_accel=is_accel, eligible=eligible, dev_kmh=float(kwargs["dev_kmh"]),
                dt_s=self._ci_dt_s, tau_s=tau, low=low_ci,
            )
            self._ci_active = (
                eligible and (not low_ci or ci.low_speed != "off") and ci.side_on(is_accel)
            )
        with_dob, cut_shallow, cut_deep = coast_assist_effort_detail(
            fb_table, dob_kmhs=d, integral_kmhs=integral_kmhs, **kwargs
        )
        # DOB の分は I を含めた同じ条件で差を取る（I の有無で DOB の分がぶれないように）
        without = (
            coast_assist_effort_detail(
                fb_table, integral_kmhs=integral_kmhs, **kwargs
            )[0] if d != 0.0 else with_dob
        )
        self._dob_effort = with_dob - without
        self._coast_effort = with_dob
        if self._ci_active:
            # 切られた周期は浅い向きに貯めない（_ci_clamped は note_cut の浅い向きに流れる）
            self._ci_clamped = cut_shallow
            self._ci_deep = cut_deep
            self._ci_kmhs = integral_kmhs
            without_i = coast_assist_effort_detail(
                fb_table, dob_kmhs=d, integral_kmhs=0.0, **kwargs
            )[0]
            self._ci_pct = with_dob - without_i
        coast.note_effort(with_dob)
        return with_dob

    def _dob_launch_top(self) -> float:
        """発進側の表が置き換えた車速の行の上の境界 [km/h]（無ければ 0）"""
        table = self.ff.table  # type: ignore[attr-defined]
        rows = table.meta.get("launch_speed_rows") or []
        if not rows:
            return 0.0
        return min((float(x) for x in table.speed_edges if x > max(rows)), default=0.0)

    def _dob_low_top(self) -> float:
        """DOB を止める／薄める境目の車速 [km/h]（launch_top と stop_max_speed_kmh の大きい方）"""
        meta = self.ff.table.meta  # type: ignore[attr-defined]
        return max(self._dob_launch_top(), float(meta.get("stop_max_speed_kmh", 0.0) or 0.0))

    def _dob_boundary_speed(self, speed: float, ref: float | None) -> float:
        """境目と比べる車速。dob_low_speed_align なら基準車速（表の切り替えが見るもの）、
        そうでなければ実車速（今までと同じ。ref が None のときも実車速）"""
        if ref is not None and self.cfg.forward_map.dob_low_speed_align:
            return ref
        return speed

    def _dob_low_speed(self, speed: float, flag: int, ref: float | None = None) -> bool:
        """C11 の推定を更新せず、使いもしない行か（停車保持の行・停車速度以下・発進側／停止側の表が
        置き換えた車速（launch_top と meta の stop_max_speed_kmh の大きいほう）未満）。
        2026-10-23 段6-2 (f): dob_low_speed_align で、境目は基準車速（`ref`）を見る
        （停車保持・停車速度以下の判定は実車速のまま）。"""
        from src.robot.core.ff_model import STOP_SPEED_KMH  # noqa: PLC0415
        from src.robot.core.fwd_plan import FLAG_STOP  # noqa: PLC0415

        v_b = self._dob_boundary_speed(speed, ref)
        return flag == FLAG_STOP or speed <= STOP_SPEED_KMH or v_b < self._dob_low_top()

    def _dob_weight(self, speed: float, flag: int, ref: float | None = None) -> float:
        """DOB の上乗せに掛ける重み w（2026-10-23 段6-2 (a)）。dob_low_speed_fade が false なら
        今までと同じ（低速の行 0・それ以外 1）。true なら、停車保持の行・停車速度以下は 0、
        それ以外は w ＝ clip((v − 0.5) / (境目 − 0.5), 0, 1)（v は `_dob_boundary_speed`）。"""
        if not self.cfg.forward_map.dob_low_speed_fade:
            return 0.0 if self._dob_low_speed(speed, flag, ref) else 1.0
        from src.robot.core.ff_model import STOP_SPEED_KMH  # noqa: PLC0415
        from src.robot.core.fwd_plan import FLAG_STOP  # noqa: PLC0415

        if flag == FLAG_STOP or speed <= STOP_SPEED_KMH:
            return 0.0
        return dob_fade_weight(
            self._dob_boundary_speed(speed, ref), DOB_FADE_START_KMH, self._dob_low_top()
        )

    def _dob_estimate(self, is_accel: bool, speed: float, flag: int, ref: float | None) -> float:
        """使う DOB の推定 d（C10 の行・惰行の補助に渡す）。dob_split_low_speed が false なら
        今までと同じ「推定 × 重み w」。true なら d ＝ s × 本体の箱 ＋ (1 − s) × w × 低速の箱、
        s ＝ clip((v − 混ぜ始め) / (混ぜ終わり − 混ぜ始め), 0, 1)（v は `_dob_boundary_speed`。
        混ぜ始め以下は低速の箱だけ、混ぜ終わり以上は本体の箱だけ。2026-10-31 段1）。"""
        dob = self.dob
        assert dob is not None
        w = self._dob_weight(speed, flag, ref)
        fm = self.cfg.forward_map
        if not fm.dob_split_low_speed:
            return dob.estimate(is_accel=is_accel) * w
        lo, hi = fm.dob_split_blend_lo_kmh, fm.dob_split_blend_hi_kmh
        s = min(1.0, max(0.0, (self._dob_boundary_speed(speed, ref) - lo) / (hi - lo)))
        return s * dob.estimate(is_accel=is_accel) + (1.0 - s) * w * dob.estimate(
            is_accel=is_accel, low=True
        )

    def _dob_follow_plan_tables(self) -> bool:
        """低速でも推定を更新し、計画が引いた表で予測するか（(a) と (f) を両方 true にしたとき）"""
        fm = self.cfg.forward_map
        return bool(fm.dob_low_speed_fade and fm.dob_low_speed_align)

    def _dob_update(
        self,
        t: float,
        ref: float,
        speed: float,
        accel: float,
        brake: float,
        governed: bool,
        coast_active: bool = False,
    ) -> None:
        """C11: 今の周期で出した開度（調停・ガバナー・安全網の後、待機位置の前）で推定器を進める。
        `ref` は目標の基準（ぼかした基準。表の側を選ぶ low_speed_sides が開度の列と同じ基準で
        判定するため。2026-10-19 段3）。停車の判定は計画の stops_ahead（元の基準）。
        u ＝ 開度 − min（アクセル正・ブレーキ負・min 以下は 0）。発進側・停止側の行では更新しない
        （今の計画の行で `low_speed_sides` を引く。C10 の上乗せと同じ条件）。"""
        ff, dob, v = self.ff, self.dob, self.cfg.vehicle
        assert isinstance(ff, DisturbanceObserverFeedforward)
        assert dob is not None and self.dob_stats is not None
        plan = ff.plan
        i = plan.index_at(t)
        # 段5-2: 引く表は計画が行ごとに決めたもの（規則が legacy なら low_speed_sides）。ペダルは
        # 実際に出したほう（どちらも min 以下なら計画の行の向き）
        if accel > v.min_accel_opening_pct:
            row_accel = True
        elif brake > v.min_brake_opening_pct:
            row_accel = False
        else:
            row_accel = float(plan.effort_pct[i]) >= 0.0
        launch, stop = self._row_sides(plan, i, ref, is_accel=row_accel)
        # 発進側は need > 0 の行すべてで True になる（表を引く車速の範囲は表の中で決まる）ので、
        # 止めるのは発進側の表が置き換えた車速の行（meta の launch_speed_rows）の中だけにする
        follow = self._dob_follow_plan_tables()
        launch = launch and self._dob_boundary_speed(speed, ref) < self._dob_launch_top()
        # 2026-10-18 段2q ① `121218` の修正: 停車中（停車保持の深いブレーキ）は表が強い減速を
        # 予測し、実測は 0 なので、ブレーキの推定が +9 km/h/s まで積み上がって次の減速で踏み過ぎた。
        # 停車保持の行・停車速度以下・低速の表の車速の行では更新しない（`_dob_low_speed`）
        # 2026-10-23 段6-2: (a)(f) が両方 true のときは、停車保持の行・停車速度以下だけ止め、
        # 低速の行は計画が引いた発進側・停止側の表で予測して更新を続ける（薄めた上乗せの推定を
        # 使う表と同じ表の残差にそろえる）
        if follow:
            from src.robot.core.ff_model import STOP_SPEED_KMH  # noqa: PLC0415
            from src.robot.core.fwd_plan import FLAG_STOP  # noqa: PLC0415

            held = int(plan.flag[i]) == FLAG_STOP or speed <= STOP_SPEED_KMH
        else:
            held = self._dob_low_speed(speed, int(plan.flag[i]))
        # 2026-10-18 段2r: 惰行の補助をしている周期も更新しない。浅い踏み込みは表がいちばん不確かな
        # 所なので、推定を FF の行から作ったままにする
        held = held or coast_active
        if accel > v.min_accel_opening_pct:
            u = accel - v.min_accel_opening_pct
        elif brake > v.min_brake_opening_pct:
            u = -(brake - v.min_brake_opening_pct)
        else:
            u = 0.0
        # 段1: 基準車速（align でなければ実車速）が境目未満の周期は、低速の箱を更新する
        # （dob_split_low_speed が true のときだけ効く）
        low_box = self._dob_boundary_speed(speed, ref) < self._dob_low_top()
        # C13: DOB の実加速度は、車速のフィルタの推定車速の差分から（C11・C12 は CAN 車速の差分）
        pedal = dob.update(
            t=t, speed_kmh=speed if self._speed_est is None else self._speed_est,
            u_now=u, governed=governed,
            at_limit_now=(
                accel >= v.max_accel_opening_pct or brake >= v.max_brake_opening_pct
            ),
            launch=bool(launch), stop=bool(stop) or held,
            side_tables=follow and not held,
            need_kmhs=float(plan.need_accel_kmhs[i]),
            low_box=low_box,
        )
        if pedal is not None:
            is_accel = pedal == PEDAL_ACCEL
            used_low = dob.split_low and low_box
            self.dob_stats.add_estimate(
                is_accel=is_accel, d=dob.estimate(is_accel=is_accel, low=used_low), low=used_low
            )

    def _apply_interlock(self, accel: float, brake: float) -> tuple[float, float]:
        """実開度の安全網（2026-10-17 段2o-9）: もう一方のペダルの実開度（前の周期のまとめ読み）が
        min ＋ INTERLOCK_TOL_PCT を超えている間は、出そうとしているペダルを 0（待機位置のまま）に
        する。アクセルでもブレーキでも同じ。止める上限時間は持たない（実位置が戻らないのは
        アクチュエータの故障で、axis_safety・偏差の停止が拾う）。切っているとき・実開度が未取得の
        ときは何もしない。"""
        stats = self.interlock
        if stats is None:
            return accel, brake
        v = self.cfg.vehicle
        block_accel = (
            accel > 0.0 and self._last_brake_actual is not None
            and self._last_brake_actual > v.min_brake_opening_pct + INTERLOCK_TOL_PCT
        )
        block_brake = (
            brake > 0.0 and self._last_accel_actual is not None
            and self._last_accel_actual > v.min_accel_opening_pct + INTERLOCK_TOL_PCT
        )
        if block_accel:
            stats.accel_cycles += 1
            stats.accel_events += 0 if self._accel_blocked else 1
            accel = 0.0
        if block_brake:
            stats.brake_cycles += 1
            stats.brake_events += 0 if self._brake_blocked else 1
            brake = 0.0
        self._accel_blocked, self._brake_blocked = block_accel, block_brake
        return accel, brake

    async def drive_axis(
        self, axis: ActuatorProtocol, pos: int, *, is_accel: bool
    ) -> AxisMonitor:
        """位置が変わった軸だけ指令し（本番 _drive_accel_axis と同じ）、まとめ読みする。

        A7: 以前は電流（CNOW）だけ読んでいた。0x9000 から 14 レジスタのまとめ読みで
        実位置・ステータスも同じ 1 回で取る。
        """
        last = self._accel_cmd if is_accel else self._brake_cmd
        if pos != last:
            await axis.move_to_position(pos, smooth_over_s=self.interval_s * AXIS_SMOOTH_DUTY)
            if is_accel:
                self._accel_cmd = pos
            else:
                self._brake_cmd = pos
            await asyncio.sleep(AXIS_PRE_READ_DELAY_S)
        return await axis.read_monitor()

    def _check_safety(
        self,
        t: float,
        now: float,
        ref: float,
        speed: float,
        accel_current: float,
        brake_current: float,
        accel_pos: int,
        brake_pos: int,
        alarm_accel: bool | None,
        alarm_brake: bool | None,
    ) -> None:
        v = self.cfg.vehicle
        for label, current in (("アクセル", accel_current), ("ブレーキ", brake_current)):
            if current > self.overcurrent_ma:
                raise DriveError(
                    f"{label}軸が過電流です"
                    f"（{current:.0f} mA > {self.overcurrent_ma:.0f} mA、t={t:.1f}s）"
                )
        # アラーム・電流ゼロの継続（アラームが出ないサーボ脱落を拾う安全網。axis_safety.py）
        reason = self.safety.check(
            t=t, accel_pos=accel_pos, brake_pos=brake_pos,
            accel_current=accel_current, brake_current=brake_current,
            alarm_accel=alarm_accel, alarm_brake=alarm_brake,
        )
        if reason is not None:
            raise DriveError(reason)
        if speed > v.max_speed_kmh:
            raise DriveError(
                f"車速 {speed:.1f} km/h が最高速 {v.max_speed_kmh:.1f} km/h を超えました"
            )
        if abs(speed - ref) > v.stop_deviation_threshold_kmh:
            if self._deviation_since is None:
                self._deviation_since = now
            if now - self._deviation_since >= v.stop_deviation_duration_s:
                raise DriveError(
                    f"偏差 {speed - ref:+.2f} km/h が {v.stop_deviation_threshold_kmh:g} km/h を"
                    f" {v.stop_deviation_duration_s:g}s 超え続けました（t={t:.1f}s）"
                )
        else:
            self._deviation_since = None
        if self._no_speed is not None:
            reason = self._no_speed.update(now, ref, speed)
            if reason is not None:
                raise DriveError(reason)


def cycle_time_text(cycle_ms: list[float], interval_s: float) -> str:
    """周期の処理時間 [ms] の平均 / p95 / 最大と、周期を超えた回数（A7 の関門）。"""
    ordered = sorted(cycle_ms)
    p95 = ordered[min(len(ordered) - 1, math.ceil(0.95 * len(ordered)) - 1)]
    period_ms = 1000.0 * interval_s
    over = sum(1 for ms in cycle_ms if ms > period_ms)
    return (f"平均 {sum(cycle_ms) / len(cycle_ms):.1f} / p95 {p95:.1f} / 最大 {ordered[-1]:.1f} ms"
            f"（周期 {period_ms:.0f}ms を超えた {over} 周期）")


async def run_mode_drive(
    hw: ResearchHardware,
    cfg: ResearchConfig,
    setup: ModeDriveSetup,
    *,
    log: SessionLog,
    limit_s: float | None = None,
    section: str = SECTION_MODE_DRIVE,
    no_speed_abort: tuple[float, float] | None = None,
    button_plan: ModeButtonPlan | None = None,
    pause_setup_factory: Callable[[float], ModeDriveSetup] | None = None,
) -> ModeDriveResult:
    """停車保持の状態からモードを走り、停車保持で終える。

    異常（CAN・通信・過電流・最高速超え・逸脱）は例外にせず、ペダルを離してから
    abort_reason 付きの結果を返す（途中までのレポートを作れるように）。
    `limit_s` はモードの先頭だけ走る動作確認用。`section` は CSV の section 列（既定 MODE_DRIVE。
    FEL の学習用パターンは FEL_DRIVE。2026-10-19 段2s-2b）。
    `no_speed_abort`（秒, km/h）は手順 24 用: 基準車速が 0 を超えてから秒の間、車速が km/h 以下
    のままなら中止する（D に入っていない可能性。2026-11-12）。None なら判定しない。
    `button_plan` は手順 24 用: モード中に Ready・D を押す予定（None なら何もしない。段5c）。
    """
    mode = setup.mode
    duration = mode.total_duration if limit_s is None else min(limit_s, mode.total_duration)
    limited = duration < mode.total_duration
    say(f"モード走行: {mode.name}（{duration:.0f}s"
        f"{f' ／ 動作確認のため先頭 {duration:.0f}s で打ち切り' if limited else ''}）")
    say(f"制御構成: {controller_text(cfg)}")
    gov = cfg.mode_drive
    say(f"減速G ガバナー（安全網）: {'有効' if gov.decel_governor else '無効'}"
        f"（{cfg.vehicle.max_decel_g:g}G × {GOVERNOR_LIMIT_FRAC:g} 以上で頭打ち）")
    say(f"ペダルの待機位置: {standby_label(cfg)}")
    if hw.is_real:
        say(f"*** 実機モード: 車両が最高 {mode.max_speed:.0f} km/h まで走ります。"
            "シャシダイナモ上で実施してください ***")

    run = _ModeRun(
        hw, cfg, setup, log, duration, section=section, no_speed_abort=no_speed_abort,
        button_plan=button_plan, pause_setup_factory=pause_setup_factory,
    )
    await log.stop_sampler()  # 50ms の制御ループと Modbus を取り合わない（記録はループから）
    log.mark(section, "")
    loop = asyncio.get_running_loop()
    started = loop.time()
    abort_reason = ""
    try:
        run_s = await run.run()
    except DriveError as exc:
        run_s = loop.time() - started
        abort_reason = str(exc)
        say(f"モード走行を中断しました: {exc}")
        await _release_pedals(hw)
    result = ModeDriveResult(
        mode_name=mode.name,
        mode_duration_s=duration,
        run_duration_s=run_s,
        completed=not abort_reason,
        abort_reason=abort_reason,
        cycles=run.cycles,
        overruns=run.overruns,
        governor_cycles=run.governor_cycles,
        interlock=run.interlock,
        c10_settings=(
            None if run.c10 is None else c10_settings_text(run.ff, run.cfg.forward_map)
        ),
        c10=run.c10,
        dob_settings=None if run.dob is None else dob_settings_text(run.ff),
        dob=run.dob_stats,
        coast_settings=run.coast_settings,
        coast_stats=None if run.coast is None else run.coast.stats,
        predictor_settings=None if run.pred is None else run.pred.settings_text(),
        predictor=None if run.pred is None else run.pred.stats,
        creep_floor_settings=None if run.cfloor is None else run.cfloor.settings_text(),
        creep_floor_stats=None if run.cfloor is None else run.cfloor.stats,
        stop_end_settings=None if run.stop_end is None else run.stop_end.settings_text(),
        stop_lead_stats=run.stop_lead_stats,
        stop_end_stats=None if run.stop_end is None else run.stop_end.stats,
        samples=run.samples,
        button_hold_s=run.button_hold_s,
        paused_s=run.pause_total_s,
        pause_count=run.pause_count,
        pause_cycles=run.pause_cycles,
    )
    if run.pause_count:
        say(f"  一時停止 {run.pause_count} 回・計 {run.pause_total_s:.1f} 秒"
            f"（{run.pause_cycles} 周期。KPI・レポートから除外）")
    say(f"モード走行 {'完了' if result.completed else '中断'}: {run_s:.1f}s・{run.cycles} 周期"
        f"（1 周期以上の遅れ {run.overruns} 回・減速G ガバナー作動 {run.governor_cycles} 周期）"
        f"・最大 |偏差| {run.max_abs_dev:.2f} km/h")
    if run.interlock is not None:
        say(f"  実開度の安全網（両踏みを防ぐために次のペダルを止めた）: {run.interlock.summary()}")
    else:
        say("  実開度の安全網: 無効（mode_drive.pedal_interlock_enabled: false）")
    if run.midway_fb_no_deeper:
        say("  発進の途中の FB のブレーキ踏み増しの抑え（段6 C）: "
            f"{run.midway_fb_cut_cycles} 周期（{run.midway_fb_cut_cycles * run.interval_s:.1f}s）・"
            f"抑えた量の合計 {run.midway_fb_cut_pct_sum:.1f}%")
    if run.fb_ref0_no_deeper:
        say("  基準 0 の行の FB のブレーキ踏み増しの抑え（段3 P3）: "
            f"{run.fb_ref0_cut_cycles} 周期（{run.fb_ref0_cut_cycles * run.interval_s:.1f}s）・"
            f"抑えた量の合計 {run.fb_ref0_cut_pct_sum:.1f}%")
    if run.band_cap_pct is not None:
        say("  動き出す開度の帯の P の抑え（段6 P1）: "
            f"{run.band_cap_cycles} 周期（{run.band_cap_cycles * run.interval_s:.1f}s）・"
            f"cap {run.band_cap_pct:g}%・削った量の合計 {run.band_cap_pct_sum:.1f}%")
    if run.hold is not None:
        say("  保持の場面の PI（段4）: "
            f"{run.hold_scene_cycles} 周期（{run.hold_scene_cycles * run.interval_s:.1f}s）"
            f"（うち上り {run.hold_lead_in_cycles} 周期・"
            f"発進のブレーキの帯 {run.hold_launch_band_cycles} 周期）")
        if run.hold.keep_enabled:
            say("  低速の開度を保つ（案③）: "
                f"{run.keep_cycles} 周期（{run.keep_cycles * run.interval_s:.1f}s）")
    if run.cfg.forward_map.stop_tail_ramp_enabled:
        say("  停車前の踏み増し（2026-11-03）: "
            f"{run.stop_tail_cycles} 周期（{run.stop_tail_cycles * run.interval_s:.1f}s）・"
            f"うち P の浅くする向きを 0 にした {run.stop_tail_clipped_cycles} 周期")
    if run.cfg.forward_map.stop_approach_no_release:
        say("  停車へ向かう所のブレーキを戻さない（2026-11-04）: "
            f"区間 {run.stop_keep_zone_cycles} 周期・保った {run.stop_keep_held_cycles} 周期・"
            f"遅すぎで戻した {run.stop_keep_released_cycles} 周期")
        if run.cfg.forward_map.stop_approach_step_release:
            n_step = run.step_release_stepped_cycles
            say("  遅すぎのとき少しずつ戻す（2026-11-05）: "
                f"戻した {n_step} 回・1 回の量の平均 "
                f"{run.step_release_amount_sum / n_step if n_step else 0.0:.2f}%・"
                f"最大 {run.step_release_amount_max:.2f}%・"
                f"待ち {run.step_release_wait_cycles} 周期・"
                f"待ちの後にもう一度戻した {run.step_release_again} 回・"
                f"下限で戻さなかった {run.step_release_floor_blocked} 周期")
    if run._lbs_setup is not None:  # noqa: SLF001
        codes = " ".join(
            f"{k}:{run.lbs_code_cycles.get(k, 0)}" for k in range(6)
        )
        say("  発進の帯の FB（2026-11-06）: 印ごとの周期数 "
            f"[{codes}]（0 何もしない・1 保った・2 増やした・3 0 へ減らした・4 待ち・"
            "5 0 より下へ減らした。上乗せ ＝ FF からの上乗せ）・"
            f"増やした {run.lbs_raise_count} 回（1 回の最大 {run.lbs_raise_max:.2f}%）・"
            f"上乗せの最大 {run.lbs_offset_max:.2f}%・最小 {run.lbs_offset_min:.2f}%・"
            f"上限で頭打ち {run.lbs_cap_hits} 周期・"
            f"開度を保った（見込み > +0.3） {run.lbs_hold_open_cycles} 周期")
    if run._ret_obs is not None:  # noqa: SLF001
        ext = run.b1_extended
        say("  帯の終わりの離しを遅くした（2026-11-08 段20 B-1）: "
            f"帯の発進 {run.b1_launches} 回・伸ばした {len(ext)} 回"
            f"（周期 {ext}・計 {sum(ext)} 周期）・測った戻る周期 R "
            f"{run._ret_obs.measured}（最大 {run._ret_obs.r_max}）・"  # noqa: SLF001
            + (f"安全網 {run.interlock.summary()}" if run.interlock is not None
               else "安全網 off"))
    if run._obs is not None:  # noqa: SLF001
        say("  発進で測った動き出す開度（2026-11-07 段16 型 A）: "
            f"{run._obs.summary()}")  # noqa: SLF001
    if run.stop_end_monotone:
        say("  停C の区間のブレーキを浅くしない（段7 P2）: "
            f"{run.stop_end_monotone_cycles} 周期"
            f"（{run.stop_end_monotone_cycles * run.interval_s:.1f}s）・"
            f"踏み増しにした量の合計 {run.stop_end_monotone_pct_sum:.1f}%")
    if run.c10 is not None:
        say(
            f"  C10（偏差の上乗せ。{c10_settings_text(run.ff, run.cfg.forward_map)}）: "
            f"{run.c10.summary()}"
        )
    if run.dob_stats is not None:
        say(f"  C11（DOB。{dob_settings_text(run.ff)}）: {run.dob_stats.summary()}")
        if run.dob is not None and run.dob.split_low:
            ds = run.dob_stats
            pp = ds.period_s
            say(
                "  C11 低速の箱（段1）: 更新 "
                f"アクセル {ds.accel_low_cycles * pp:.1f}s（最終 {ds.accel_low_final:+.3f}）・"
                f"ブレーキ {ds.brake_low_cycles * pp:.1f}s（最終 {ds.brake_low_final:+.3f}） km/h/s"
            )
        if run.dob is not None and run.dob.fast_need_kmhs > 0.0 and (
            run.dob.tq_fast_accel_s is not None or run.dob.tq_fast_brake_s is not None
        ):
            p = run.interval_s
            say("  C11（DOB）速い Tq で更新した周期（段9-d）: "
                f"アクセル {run.dob.n_fast_accel} 周期（{run.dob.n_fast_accel * p:.1f}s）・"
                f"ブレーキ {run.dob.n_fast_brake} 周期（{run.dob.n_fast_brake * p:.1f}s）")
    if run.coast is not None:
        say(f"  C12（惰行の補助。{run.coast_settings}）: {run.coast.stats.summary()}")
        if run._ho_on:  # noqa: SLF001
            say(f"  C12 handover（段2・3。{coast_handover_text(run.cfg.forward_map)}）: "
                f"{run.coast.stats.handover_summary()}")
    if run._pf is not None:  # noqa: SLF001
        say(f"  C10 の遊びの下限（段1。{play_floor_text(run.cfg.forward_map)}。"
            "handover の行は設定に関係なく掛ける）: "
            f"{run._pf.stats.summary()}")  # noqa: SLF001
    if run._cross_on:  # noqa: SLF001
        p_s = run.interval_s
        say(f"  反対のペダルへ移る（段3。{cross_pedal_text(run.cfg.forward_map)}）: "
            f"アクセルへ {run.cross_events_accel} 回・{run.cross_cycles_accel * p_s:.2f}s／"
            f"ブレーキへ {run.cross_events_brake} 回・{run.cross_cycles_brake * p_s:.2f}s")
    if run.pred is not None:
        say(f"  C13（予測器・車速のフィルタ。{run.pred.settings_text()}）: "
            f"{run.pred.stats.summary()}")
    if run.cfloor is not None:
        say(f"  C14（停車の最後のブレーキの下限。{run.cfloor.settings_text()}）: "
            f"{run.cfloor.stats.summary()}")
    if run.stop_end is not None and run.stop_lead_stats is not None:
        say(f"  C15 停A（停車保持を早める）: {run.stop_lead_stats.summary()}")
        say(f"  C15 停C（停車まぎわの P。{run.stop_end.settings_text()}）: "
            f"{run.stop_end.stats.summary()}")
    if run.cycle_ms:
        say(f"  1 周期の処理時間: {cycle_time_text(run.cycle_ms, run.interval_s)}")
    if result.completed:
        await _finish_stopped(hw, cfg, log, run)
    return result


async def _finish_stopped(
    hw: ResearchHardware, cfg: ResearchConfig, log: SessionLog, run: _ModeRun
) -> None:
    """モード終わりで停車保持にする。

    止まっていなければ緩減速で止める（--limit-s で打ち切ったとき）。
    """
    try:
        speed = await hw.can.read_speed()
    except Exception as exc:
        await _release_pedals(hw)
        raise DriveError(
            f"モード終了時に CAN 車速を読めません（{type(exc).__name__}: {exc}）"
        ) from exc
    profile = build_vehicle_profile(cfg)
    if speed >= VEHICLE_STOP_SPEED_KMH:
        say(f"モード終了時の車速 {speed:.2f} km/h: 緩減速で停車させます …")
        log.mark(SECTION_DECEL_TO_STOP, PHASE_APPROACH)
        log.start_sampler()
        # 局所の効き・効き始めは走行に使った表（ForwardMapFeedforward）の meta から。
        # 多項式モデルなど表が無いときは None（いちばん弱い既定で止める）
        table = run.ff.table if isinstance(run.ff, ForwardMapFeedforward) else None
        stop = await decelerate_to_stop(hw, cfg, profile, log=log, table=table)
        say(f"停車保持: ブレーキ {stop.hold_pct:.2f}%")
        return
    hold_pct = cfg.stop_brake_opening_pct  # min ＋ offset（max で頭打ち。段2l-7）
    log.mark(SECTION_DECEL_TO_STOP, PHASE_STOP_HOLD)
    await run.drive_axis(hw.accel, 0, is_accel=True)
    await run.drive_axis(hw.brake, opening_to_pulse(hold_pct), is_accel=False)
    log.start_sampler()
    say(f"停車しています（{speed:.2f} km/h）。停車保持: ブレーキ {hold_pct:.2f}%")
