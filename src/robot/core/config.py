# 移植元: tests/research/config.py（scripts/port_research.py が 2026-11-24 に写した。tests の commit 6e2de06+未コミットの変更あり）。手で直さない  # noqa: E501
"""`config_testVehicle.yaml` の読み込み・検証・（コメント保持）保存。

研究開発用ハーネス（`tests/research/main.py`）が参照する唯一の設定ソース。
ハードウェア設定（シリアルポート・CAN・GPIO）は本番と共通の
`config/settings.toml` を読むため、ここには持たない。

**保存でコメントが消えない**ことを重視している。手順 2/4/6/8 は同定した
パラメータをこのファイルへ書き戻すが、ユーザーが編集するファイルなので
`yaml.safe_dump` による全文再生成は使わず、対象キーの**値の部分だけ**を
行単位で差し替える（`update_yaml_values`）。
"""

from __future__ import annotations

import math
import re
import shutil
from dataclasses import dataclass, field, fields, is_dataclass, replace
from pathlib import Path
from typing import Any, ClassVar

import yaml

from src.robot.core.dynamics_estimation import COAST_CURVE_BIN_KMH
from src.robot.core.ff_model import FeatureSpec

# 既定の設定ファイル（リポジトリに同梱。--config で別パスを指定すると
# ここからコピーして作られる）
DEFAULT_CONFIG_PATH = Path("tests/research/config_testVehicle.yaml")


class ConfigError(Exception):
    """設定ファイルの読み込み・検証で見つかった問題。"""


# ─────────────────────────────────────────────────────────────────────
# セクション定義（YAML のトップレベルキーと 1:1）
# ─────────────────────────────────────────────────────────────────────


@dataclass
class VehicleSection:
    name: str = "test_vehicle"
    max_speed_kmh: float = 140.0
    max_decel_g: float = 0.4
    # 2026-10-08 段2l-6（ProblemReport_20261001）: ペダルに触れた位置（手で測る。
    # tests/hardware/test_calibration.py）。待機位置であり、効く開度 u の原点でもある
    # （不感帯の測定はやめた）
    min_accel_opening_pct: float = 6.5
    min_brake_opening_pct: float = 2.9
    max_accel_opening_pct: float = 80.0
    max_brake_opening_pct: float = 80.0
    stop_deviation_threshold_kmh: float = 2.0
    stop_deviation_duration_s: float = 4.0
    # 2026-11-03: 運転指標（drive_index.py）の ER・EER だけに使う。車ごとの値をコードに書かない
    # ため既定は None（未設定なら ER・EER は出さない）。値は対象車の諸元が分かったら yaml に書く
    test_mass_kg: float | None = None  # 試験質量（慣性）[kg]
    road_load_a0_n: float | None = None  # 走行抵抗の定数項 [N]
    road_load_a1_n_per_kmh: float | None = None  # 1 次の係数 [N/(km/h)]
    road_load_a2_n_per_kmh2: float | None = None  # 2 次の係数 [N/(km/h)^2]
    road_load_source: str = ""  # 上の値の出どころ（レポートに表示する）
    # 上の 5 つを上書きする yaml（git 管理外。公開しない車の値を置く）。無ければ上の値のまま。
    # 相対パスはリポジトリの直下から
    road_load_file: str | None = None


#: KAIZEN 5.8 節で比べる候補（V1 案スイッチ）。ff_candidate.CANDIDATE_CLASSES のキーと同じ
#: C6（定速階段の実測テーブルを骨格にする案）は 2026-09-25 段4 で削除した
#: C7（順モデルの表を逆に引いて走る前に作った開度の列を FF にする案。段2g）。
#: C8（同じ格子のモデル版。fwd_model_*.pkl）。C9 は後の段で足す。
#: C10（C8 の開度の列 ＋ 走行中に偏差の分だけ上乗せ。pkl は C8 と同じ。2026-10-17 段2p）
#: C11（C10 ＋ 外乱オブザーバ DOB。pkl は C8 と同じ。2026-10-18 段2q）
#: C12（C11 ＋ 惰行の行の補助。pkl は C8 と同じ。2026-10-18 段2r）
#: C13（C12 ＋ 遅れの予測器 ＋ 車速のフィルタ。pkl は C8 と同じ。2026-10-19 段2u）
#: C14（C12 ＋ 停車の最後のブレーキの下限。pkl は C8 と同じ。C13 は含まない。2026-10-19 段3a）
#: C15（C12 ＋ 停A 停車保持を早める ＋ 停C 停車まぎわの P。pkl は C8 と同じ。2026-10-20 段4-2）
CANDIDATE_NAMES: tuple[str, ...] = (
    "C1", "C2", "C3", "C4", "C5", "C7", "C8", "C10", "C11", "C12", "C13", "C14", "C15",
)

# C10 が表を引く車速の行（forward_map.deviation_row）。reference＝案A・actual＝案B
DEVIATION_ROWS: tuple[str, ...] = ("reference", "actual")


@dataclass
class FeedforwardSection:
    model_path: str = "tests/research/results/models/ff_poly2.pkl"
    candidate: str = "C1"  # KAIZEN 表5-5 順7（V1 案スイッチ）。CANDIDATE_NAMES のいずれか
    creep_speed_kmh: float = 5.0
    creep_rate_kmhs: float = 0.5
    # 2026-10-08 段2l-7: 停車保持ブレーキ開度の「ブレーキの min（vehicle.min_brake_opening_pct）
    # からの量」[%]。絶対開度は ResearchConfig.stop_brake_opening_pct（min ＋ この値）。
    # 取り付け直しで min が変わっても手順2 をやり直さずに済ませるため絶対開度から変えた
    stop_brake_offset_pct: float = 15.0
    # 2026-10-19 段3（G6）: 基準車速をガウスでぼかす幅 σ [s]（0.0 ＝ ぼかさない。今と完全に同じ）。
    # ぼかした基準を使うのは「目標」側だけ（開度の列を作る基準・C10 の P の偏差・C11 の DOB の
    # 表の行・C12 の惰行の補助・C13 の予測の偏差）。KPI・偏差の記録・停車の判定・ガバナー・安全網・
    # 調停は元の基準のまま
    ref_smooth_sigma_s: float = 0.0
    # 2026-11-11 PDCA-3: ぼかした基準と元の基準の差の上限 [km/h]（0.0 ＝ 上限なし。今と完全に同じ）
    ref_smooth_max_kmh: float = 0.0
    # 2026-11-11 PDCA-4: 基準の減速が強い所はぼかさない [km/h/s]（from〜to で直線。
    # from 0 ＝ 全部ぼかす。今と完全に同じ）
    ref_smooth_brake_from_kmhs: float = 0.0
    ref_smooth_brake_to_kmhs: float = 0.0
    # 2026-11-11 PDCA-5: 強い減速で止めるずれの向き。
    # "both"＝上下とも／"upper"＝基準より上に出る分だけ
    ref_smooth_brake_side: str = "both"
    engine_brake_decel_kmhs: float = 1.6
    coast_decel_speeds_kmh: list[float] = field(default_factory=list)
    coast_decel_kmhs: list[float] = field(default_factory=list)
    # クリープ加速カーブ（0〜creep_speed_kmh の速度依存クリープ加速度。ProblemReport_20260916
    # 課題#2）。ResearchFFParams 側で保持し、FeedforwardParams には持たせない（本番コード不変更）
    creep_accel_speeds_kmh: list[float] = field(default_factory=list)
    creep_accel_kmhs: list[float] = field(default_factory=list)
    # 惰行とみなす要求加速度の帯（半幅）[km/h/s]。段2（惰行レジーム判定）で使う。段1は未参照
    coast_band_kmhs: float = 0.0
    # 段3 到達可能性判定（ProblemReport_20260916 課題#1・#3）に使う先読みホライズン [s]。
    # 空リスト＝段3 無効（従来の regime_horizon 1 点だけの判定）。モデルの
    # lookahead_horizons_s の部分集合であること（mode_drive.load_feedforward が検査する）
    reach_horizons_s: list[float] = field(default_factory=list)
    reach_step_s: float = 0.05  # v_free(t+h) の数値積分の刻み [s]
    # ペダル選択を「区間の傾き G」で行うための窓（ProblemReport_20260929 段1）。G は基準車速の
    # 「今から L 秒先」を中心にした幅 H 秒の区間の最小二乗の傾き。
    # L: 窓の中心（今から何秒先か）[s]。段2 以降は手順2 で自動保存
    pedal_select_center_s: float = 0.5
    # H: 窓の幅 [s]。手で決める値（自動保存の対象外）
    pedal_select_width_s: float = 3.0
    # ペダル選択の方式（段3）: point＝今までどおり 1 点の傾き / window＝窓の傾き G
    pedal_select_mode: str = "point"
    # point の先読み [s]。ペダル選択だけに使う（モデルの h1＝features.h1_s とは別。
    # 1.0 で従来と同じ）
    pedal_select_point_s: float = 1.0
    # L_b: ブレーキの判定だけに使う窓の中心 [s]（ProblemReport_20260930 段2-2）。window 方式のみ。
    # アクセルかどうかは L の窓で先に判定し、アクセルでないときだけ、ブレーキか惰行かを
    # L_b の窓で判定する。None なら L と同じ（従来どおり）。手で決める値（自動保存の対象外）
    pedal_select_brake_center_s: float | None = None
    pedal_gain_speeds_kmh: list[float] = field(default_factory=list)
    accel_gain_kmhs_per_pct: list[float] = field(default_factory=list)
    brake_gain_kmhs_per_pct: list[float] = field(default_factory=list)

    @property
    def is_model_trained(self) -> bool:
        """手順 2（モデル作成）が済んでいるか。"""
        return Path(self.model_path).exists()

    @property
    def is_curves_identified(self) -> bool:
        """惰行減速カーブとペダルゲイン曲線が同定済みか（2 点以上）。"""
        return (
            len(self.coast_decel_speeds_kmh) >= 2
            and len(self.pedal_gain_speeds_kmh) >= 2
            and len(self.accel_gain_kmhs_per_pct) >= 2
            and len(self.brake_gain_kmhs_per_pct) >= 2
        )


@dataclass
class PidSection:
    kp: float = 0.0
    ki: float = 0.0
    kd: float = 0.0
    output_limit_pct: float = 50.0


@dataclass
class ArbiterSection:
    enable_deadband_compensation: bool = False
    enable_rate_limit: bool = False
    enable_hysteresis: bool = False
    switch_hysteresis_pct: float = 0.5
    accel_rate_limit_pct_s: float = 200.0
    brake_rate_limit_pct_s: float = 300.0
    accel_reengage_dwell_s: float = 0.3
    accel_release_rate_pct_s: float = 10.0
    accel_min_step_pct: float = 0.2
    # 段3: 本番の調停にある残りの機能。1 つずつ有効化して実機で試す（pedal_arbiter.py）
    enable_min_step: bool = False  # 微小変化の保持（accel_min_step_pct）
    enable_reengage_dwell: bool = False  # ブレーキ後の再踏込ディレイ（accel_reengage_dwell_s）
    enable_release_rate: bool = False  # 惰行でのアクセル解放レート（accel_release_rate_pct_s）
    # 段3c/3d（ProblemReport_20260921 6-15）: 研究専用（src の調停にはない）
    enable_accel_band: bool = False  # 加速度帯の保持（計画加速度が帯の中ならアクセル開度を保つ）
    accel_band_horizon_s: float = 3.0  # 計画加速度＝基準 0〜H 秒先の直線近似の傾きの H [s]
    accel_band_kmhs: float = 0.25  # 前回動かした時の計画加速度からの半幅 [km/h/s]
    accel_band_dev_escape_kmh: float = 0.3  # 前回動かした時からの偏差変化がこれ超で追従 [km/h]
    accel_band_open_escape_pct: float = 2.0  # 保持中の開度と要求開度の差がこれ以上で追従 [%]
    enable_direction_hysteresis: bool = False  # 向きのヒステリシス（逆向きは w% 戻る時だけ追従）
    accel_direction_hysteresis_pct: float = 0.5  # 逆向きに変える時に要る動き w [%]


@dataclass
class ControlSection:
    loop_interval_ms: int = 50
    log_interval_ms: int = 100
    can_max_speed_age_s: float = 0.2

    @property
    def loop_interval_s(self) -> float:
        return self.loop_interval_ms / 1000.0

    @property
    def log_every_n_cycles(self) -> int:
        return max(1, round(self.log_interval_ms / self.loop_interval_ms))


@dataclass
class ModesSection:
    wltp_mode_name: str = "01_WLTP_Low,Mid,Hi,ExHi"
    tuning_mode_name: str = "__verify_pattern__"
    # 2026-09-26 段4b: 手順2 が狙うモード（DB の driving_modes.name）。
    # 重なる（車速 × 加速度）のマスは 1 回だけ測る（wltp_grid.combined_cell_stats）。
    # wltp_mode_name は手順3 で走るモードと、手順2 の MAE_WLTP 用で、ここには影響しない
    coverage_mode_names: list[str] = field(
        default_factory=lambda: ["01_WLTP_Low,Mid,Hi,ExHi"]
    )
    # モード走行レポートの区間別集計（WLTP の Low/Mid/High/ExHi）。境界は区間数 − 1 個
    segment_names: list[str] = field(default_factory=lambda: ["Low", "Mid", "High", "ExHi"])
    segment_bounds_s: list[float] = field(default_factory=lambda: [589.0, 1022.0, 1477.0])
    # 2026-10-19 段3b: 研究コード側の合成モード（DB は変えない）。1 件は
    # {name: 合成後の名前, source: DB の元のモード名, windows_s: [[開始秒, 終了秒], ...]}。
    # 走る直前に元のモードの基準車速を区間ごとに切り出して時刻をつなぐ（mode_drive.compose_mode）。
    # wltp_mode_name などに name を書くと、DB より先にここを見る
    composed_modes: list[dict[str, Any]] = field(default_factory=list)
    # 2026-11-03: segment_bounds_s（区間の境目）を当てるモード。ここにないモードは、レポートの
    # 区間別の表・図2の区間の境目・フェーズ別の運転指標を出さない
    segmented_mode_names: list[str] = field(
        default_factory=lambda: ["01_WLTP_Low,Mid,Hi,ExHi"]
    )

    def segment_at(self, t_s: float) -> str:
        """モード経過時間 [s] が属する区間名。"""
        for name, bound in zip(self.segment_names, self.segment_bounds_s, strict=False):
            if t_s < bound:
                return name
        return self.segment_names[-1] if self.segment_names else ""


@dataclass
class ModeDriveSection:
    # 実測減速度が vehicle.max_decel_g × 0.98 以上になったらブレーキ開度を頭打ちにし、超えている間
    # 1 周期ごとに governor_reduce_step_pct ずつ下げる安全網（手順 2 のパターン走行と同じ規則）
    decel_governor: bool = True
    governor_reduce_step_pct: float = 2.0
    # 2026-11-30 ProblemReport_20261130 段2: 減速が上限 × governor_release_frac を下回ったら、
    # 頭打ちを 1 周期ごとに governor_raise_step_pct ずつ戻し、指令に届いたら外す
    # （pattern_loop の gov_release_frac・gov_raise_step_pct と同じ規則）。0 ＝ 解除しない
    # （今と同じ・穴 B のまま）。値は pattern_loop からの流用で根拠のない仮の値
    governor_release_frac: float = 0.0
    governor_raise_step_pct: float = 0.5
    # 使っていないペダルの待機位置 = vehicle.min_*_opening_pct（0% から触れる位置までの空走を
    # なくす）。false なら 0%
    pedal_standby: bool = True
    # 2026-10-17 段2o-9: 走行中の安全網。もう一方のペダルの実開度が min を超えている間は、出そうと
    # しているペダルを min のまま止める（実開度での両踏みを防ぐ。止めた回数・秒数はレポートに出す）
    pedal_interlock_enabled: bool = True


@dataclass
class ExciteSection:
    """加振走行（tests/research/excite.py。ProblemReport_20260921 手順3 の 1.4Hz ばたつき対策）:

    FF・PID を使わず、一定速度の基準開度に小さな正弦波を重ねてペダル→車速の周波数応答
    P(f) を開ループで直接測る。到達フェーズ（定速保持の PI で目標速度に入れる。
    `excite._pi_hold_step`。旧定速階段の PI と同じ構造）→
    加振フェーズ（周波数ごとに正弦波を重ね、遅いトリムだけで平均速度を保つ）の繰り返し。
    """

    speeds_kmh: list[float] = field(default_factory=lambda: [60.0, 100.0])
    frequencies_hz: list[float] = field(
        default_factory=lambda: [0.2, 0.35, 0.5, 0.7, 1.0, 1.4, 2.0]
    )
    amplitude_pct: float = 0.3        # 基準開度に重ねる正弦波の振幅 [%]（ハード上限 1.0）
    hold_s: float = 12.0              # 1 周波数あたりの加振時間 [s]（実際は整数周期に切り上げ）
    analysis_skip_s: float = 2.0      # 各ブロックの先頭で解析から捨てる時間 [s]
    approach_timeout_s: float = 90.0  # 目標速度に入れなかったら中止 [s]
    # 実機の到達フェーズ PI は約 0.34Hz でハンチングし（速度標準偏差 0.34km/h）、狭い帯・短い
    # 整定時間だと settle が成立せず approach_timeout で中止する（ProblemReport_20260921）。
    # 1.0 は旧定速階段（段4 で削除）で実績のあった許容幅と同じ値、6.0s はこの
    # ハンチング（周期約 2.9s）の約 2 周期分をカバーする長さ
    approach_band_kmh: float = 1.0    # この幅に入ったら整定とみなす
    approach_settle_s: float = 6.0    # 上の幅に入り続ける必要がある時間 [s]
    # 到達フェーズの PI（旧定速階段 cruise_hold_* と同じ既定値。同じ車で 9.6〜141km/h の
    # 定速保持の実績がある構造をそのまま使う）
    approach_kp_pct_per_kmh: float = 0.3        # 比例ゲイン [%/(km/h)]
    approach_ki_pct_per_kmh_s: float = 0.05     # 積分ゲイン [%/(km/h・s)]
    approach_max_rate_pct_s: float = 1.0        # 1 周期あたりの開度変化量の上限 [%/s]
    approach_initial_offset_pct: float = 7.0    # 初期開度 = アクセル不感帯 + この値 [%]
    trim_gain_pct_per_kmh_s: float = 0.05      # 加振中の「遅いトリム」の積分ゲイン
    speed_lpf_tau_s: float = 1.0      # トリムに使う車速の1次ローパス時定数 [s]（1.4Hz を通さない）
    abort_band_kmh: float = 8.0       # 目標速度からこれだけ外れたら中止（過速は両フェーズで見る）
    # 2026-10-19 段2t: 周波数点が低いときも周期が足りるようにする最低周期数、ブレーキの加振
    min_periods: int = 1              # 1 ブロックの最低周期数（低周波で 1 周期だけを避ける）
    brake_enabled: bool = False       # true なら、各速度でアクセルの後にブレーキの加振も行う
    brake_frequencies_hz: list[float] = field(
        default_factory=lambda: [0.1, 0.2, 0.35, 0.5, 0.7, 1.0, 1.4, 2.0]
    )
    brake_amplitude_pct: float = 0.3        # ブレーキ開度に重ねる正弦波の振幅 [%]（ハード上限 1.0）
    brake_extra_decel_kmhs: float = 0.5     # 惰行より強く減速させる量 [km/h/s]
    brake_start_offset_kmh: float = 8.0     # 基準の探索を始める車速 = 目標 + この値 [km/h]
    brake_coast_s: float = 3.0              # ブレーキ前に惰行の減速を測る秒数 [s]
    brake_ramp_pct_s: float = 0.5           # ブレーキを踏み足す速さ [%/s]
    brake_ramp_max_pct: float = 12.0        # 踏み足す量の上限（min から）[%]
    # 2026-10-19 段2t 直し（実機 112326）。仮値: 探索で見つけた開度を戻す量の元（ブレーキの遅れ）、
    # 帯の余裕、狙いの何倍の減速でブロックを打ち切るか
    brake_response_lag_s: float = 0.5       # ブレーキの遅れ [s]（探索の戻し量の元）
    brake_band_margin_kmh: float = 2.0      # 車速の落ち d×T を帯 2×abort_band から引く余裕 [km/h]
    brake_decel_cutoff_ratio: float = 1.5   # 実際の減速が狙いのこの倍を超えたらブロックを打ち切る


@dataclass
class TuningSection:
    max_runs: int = 10
    select_metric: str = "p95_kmh"


@dataclass
class LearningSection:
    # パターン走行全体の打ち切り [s]（2026-09-25 段4: 格子ステップ走行は実車で約 30 分の見込み）
    timeout_s: float = 3600.0
    coast_timeout_s: float = 90.0
    # 2026-10-06 段2k 段A: G ランプ走行（手順2。ramp_planner が段の計画を作る）
    # 狙いの G の段 [G]（昇順）。データ由来（WLTP+US06 の加速度の秒数の帯の中ほど）。
    # 2l の実機後に決め直す
    ramp_g_levels: list[float] = field(
        default_factory=lambda: [0.02, 0.045, 0.08, 0.125, 0.175, 0.25, 0.35]
    )
    ramp_mode_min_s: float = 2.0  # 上端の車速を決める最小秒数 [s]（仮値）
    # 選んだモード（modes.coverage_mode_names）の最高車速にこれを足した車速を、コーストダウンと
    # G ランプの上端にする [km/h]（vehicle.max_speed_kmh で頭打ち）。ユーザー指定 2026-10-07 段2l-4
    ramp_top_margin_kmh: float = 5.0
    # G ランプ全体の時間の枠 [s]（モデル作成時間を測って決め直す）
    ramp_time_budget_s: float = 1500.0
    # 2026-10-17 段2o-8: 1 段あたりの最大周回数（2 周目は枠の余りで足していたもの。1 なら 1 周のみ）
    ramp_max_passes: int = 2
    # 2026-10-13 段2o-2: いちばん弱い段の途中で定速を保持する（上り・下り）。実測の加速度が
    # ±ramp_cruise_band_g 以内だった時間の合計が ramp_cruise_hold_s に達したら次へ。
    # 保持する車速: ramp_cruise_fine_max_kmh 以下は 10 km/h 刻み・それより上は
    # ramp_cruise_coarse_step_kmh 刻み。ramp_cruise_timeout_s は入ってから落ち着くまでの打ち切り
    ramp_cruise_band_g: float = 0.005
    ramp_cruise_hold_s: float = 7.0
    ramp_cruise_timeout_s: float = 15.0
    ramp_cruise_fine_max_kmh: float = 100.0
    ramp_cruise_coarse_step_kmh: float = 20.0
    # 2026-11-10 ProblemReport_20261109 段10c: 途中の定速の保持（RAMP_CRUISE）が帯の時間で完了した
    # とき、保持の PI の出力に正弦波 A·sin(2πft) を足して periods 周期だけ続け（RAMP_CRUISE_SINE）、
    # 1 Hz 付近の効き（|P|）を測る。アクセルで保持していて u − A ≥ 0 のときだけ。既定 false ＝
    # 今と完全に同じ。
    # 根拠は yaml の learning: を参照（f・A はデータ由来、周期数は仮の値）
    ramp_cruise_sine_enabled: bool = False
    ramp_cruise_sine_hz: float = 1.2
    ramp_cruise_sine_amplitude_pct: float = 0.6
    ramp_cruise_sine_periods: int = 6
    # 2026-10-14 段2o-5: 下り（減速）の途中の「戻し」。ブレーキを踏んだまま、山の開度 u_peak を
    # ramp_release_fracs の各割合 f へ ramp_release_move_s かけて直線に離し、対応する
    # ramp_release_hold_s 秒だけ保持する（最後の 0 は待機位置）。空リストなら戻しを入れない
    ramp_release_fracs: list[float] = field(default_factory=list)
    ramp_release_move_s: float = 1.0
    ramp_release_hold_s: list[float] = field(default_factory=list)
    # 2026-10-16 段2o-6: false なら戻し（RAMP_RELEASE）に入らない（下りはブレーキで続ける）。
    # 2026-10-23 段5-8 で true を採用（yaml も true）。
    # 戻す車速・周回数・見込み秒数は planner のままなので、戻しの有無だけを比べられる
    ramp_release_enabled: bool = True
    # 2026-10-31 段2（ProblemReport_20261031_効き始めの近くのブレーキ）: ゆっくり戻す測定
    # （RAMP_RELEASE_SWEEP）。下りのブレーキを一定の速さ ramp_release_sweep_rate_pct_s で戻し、
    # 加速度が惰行に戻ったら止めて、同じ速さで入った開度まで踏み増す。戻す量は決めない。
    # 場所は planner がモードから決める（ramp_release_sweep_est_s は見込み秒数。1 回あたり）。
    # ramp_release_sweep_timeout_s は 1 回（戻す＋踏み増す）の打ち切り。既定 off ＝ 今と同じ走り
    ramp_release_sweep_enabled: bool = False
    ramp_release_sweep_rate_pct_s: float = 0.25
    ramp_release_sweep_time_s: float = 4.0
    ramp_release_sweep_timeout_s: float = 40.0
    ramp_release_sweep_est_s: float = 12.0
    # 1 つの車速に置く段の数（G が弱い方から。2026-11-01 段6c）
    ramp_release_sweep_levels: int = 2
    # 2026-10-13 段2o-2: ペダルの遅れの測定。G ランプの後ろに、ramp_lag_speeds_kmh の各車速を
    # 上端とする段（狙いの G は ramp_lag_approach_g）を足し、定速の保持の後に開度を固定で
    # ステップさせる
    # （アクセル踏み増し → 戻し → 離す → ブレーキ踏み増し → 戻し。1 つの開度につき
    # ramp_lag_step_hold_s 秒）。踏み増しの大きさは ramp_lag_step_g の加速度が出る開度の差。
    # 空のリストなら足さない。
    ramp_lag_speeds_kmh: list[float] = field(default_factory=lambda: [30.0, 60.0])
    ramp_lag_step_g: float = 0.05
    ramp_lag_step_hold_s: float = 2.5
    ramp_lag_approach_g: float = 0.125
    # 2026-10-06 段2k 段B: G ランプ走行の制御（pattern_drive が PatternLoopConfig へ渡す）
    # 偏差（基準車速 − 実車速）を何秒で詰めるか [s]。Kp ＝ 1 ÷（走行中に測った感度 × これ）、
    # Ki ＝ Kp ÷（4 × これ）。アクセル・ブレーキ共通（ユーザー決定 2026-10-09: 最初は共通）。
    # 半分データ由来（変更前の式と同じ強さになる値）。次の手順2 の実機後に決め直す
    ramp_settle_time_s: float = 2.0
    # 2026-10-09 段2l-9: G ランプの狙いの加速度 g_ref の立ち上げ・切り替え・戻しの時間 [s]。
    # 発進: 動き出した周期から 0 → +G、切り替え: 折り返しで +G → -G、停止: -G → 0。
    # 0 なら丸めない（発進は最初から +G、切り替えは即 -G、停止は -G のまま）。
    # 発進・停止は半分データ由来（US06 の発進 5 回は最初の 1 秒が 0.01〜0.12G、停止 5 回は
    # 最後の 1 秒が 0.05〜0.12G）。切り替えは仮の値。次の手順2 実機の後に決め直す
    ramp_launch_time_s: float = 1.0
    # 2026-10-10 段2l-10: 切り替え（+G → 0、0 → -G の各片道）は 1.0 → 2.0 秒。1.0 秒は車の反応
    # （約 1.4 秒）より短かった。ユーザー決定の仮の値
    ramp_turn_time_s: float = 2.0
    ramp_stop_time_s: float = 1.0
    # 発進の始まりと停止の終わりの狙いの G [G]（0 → +G、-G → 0 ではなく edge → +G、-G → edge）。
    # 0 にすると基準車速が 0 km/h に着いたあとブレーキが緩み、停車まで長くかかる
    # （スタブで約 30 秒）。仮の値（ユーザー指定 2026-10-09）。次の手順2 実機の後に決め直す
    ramp_edge_g: float = 0.05
    # 2026-10-18 段2o-10 A: G ランプの発進の離し方。① 停車保持開度 → 止まる点 ＋ margin を fast_rate
    # [%/s] で一定に離し、② そこから slow_rate [%/s] で車が動き出すまで離す
    # （発進ごとに配列を順に使う）。
    # 仮の値。測り方の細かさだけに効き、制御には使わない
    ramp_launch_fast_rate_pctps: float = 2.0
    ramp_launch_release_margin_pct: float = 2.0
    ramp_launch_slow_rates_pctps: list[float] = field(default_factory=lambda: [0.25, 0.5])
    # 2026-10-10 段2l-10: 最高速での保持 [s]（+G → 0 の切り替えの後、0 → -G が始まるまで）。
    # ユーザー決定の仮の値（041505 でアクセルを戻してから減速に転じるまで約 1.4 秒）。長いほど減速に
    # 入る前に車が落ち着くが所要時間が増える。次の手順2 実機の後に決め直す
    ramp_hold_time_s: float = 7.0
    # 2026-10-10 段2l-11: 強い G の段で基準が狙いの G にいる時間の下限 [s]（最小の上端を決める）。
    # ユーザー決定の仮の値。次の手順2 実機の後に決め直す
    ramp_min_at_g_s: float = 3.25
    # 2026-10-10 段2l-11: 発進の寄せの時間 ＝ (G − 発進の G) ÷ この速さ [G/s]、最短 blend_min_s
    ramp_launch_g_rate_gps: float = 0.15
    ramp_launch_blend_min_s: float = 0.5
    # 2026-10-12 段2l-12: G ランプを踏み増し側だけで調整する。False で両方向（根拠は yaml）
    ramp_one_sided: bool = True
    # 偏差（基準 − 実車速）の不感帯 [km/h]。|偏差| がこれ以下なら偏差の項を 0 にし、外側は不感帯を
    # 引いた量（境目で飛ばない）。ユーザー決定の仮の値
    # （041505 の車速の行間の揺れ 0.02〜0.19 km/h）。
    # 効く先: 車速の細かい揺れで開度を動かさない。次の手順2 実機の後に決め直す
    ramp_dev_deadband_kmh: float = 0.5
    # 2026-10-31 段2b（ProblemReport_20261031_停止間際 D1）: True で、効きの強さが無い周期は
    # 最小刻みの代わりに G 比例で動かす（根拠は yaml）
    ramp_gprop_without_sensitivity: bool = False
    # アクチュエータが指令に追いつかない間は基準を待たせ始める |指令 − 実開度| [%]。仮の値（表の
    # 開度のマス幅 2% に合わせた）。送り方を手順3 と同じにしたので通常はほぼ働かない安全網。
    # 次の手順2 実機の後に決め直す
    ramp_actuator_lag_tol_pct: float = 2.0
    # G ガバナーの「踏み増しを止める割合」（上限 G × g_limit_frac に対する割合）。ユーザー決定
    # （2026-10-06）: 0.85 → 0.95（0.95 × 0.4G × 0.98 ≒ 0.37G。0.35G の段が届くように）
    gov_soft_frac: float = 0.95
    # ペダルゲイン推定に使うサンプル: 開度 ≥ 不感帯 + この値 [%]（本番は 5%）
    accel_gain_min_offset_pct: float = 0.5
    brake_gain_min_offset_pct: float = 0.5
    # コーストダウンの終了判定（段7c。pattern_loop の `_coast_creep_settled`）に使う
    creep_launch_settle_kmhs: float = 0.1  # 平衡到達とみなす車速の傾きのしきい値 [km/h/s]
    creep_launch_settle_s: float = 2.0  # 傾きがしきい値を連続で下回り続けたら終了する時間 [s]
    creep_curve_bin_kmh: float = 1.0  # クリープ加速カーブのビン幅 [km/h]
    creep_curve_min_bin_samples: int = 5  # 採用する最小サンプル数/ビン
    # 2026-09-18 段2.5（低速の惰行カーブを実測に合わせる。ProblemReport_20260916）: 惰行減速
    # カーブの低速端（creep_speed_kmh〜coast_curve_low_max_kmh）を細ビンで同定し直す
    # （本番の COAST_CURVE_BIN_KMH=10.0 幅だと 5〜10km/h が 1 ビンに潰れていた）
    coast_curve_low_bin_kmh: float = 1.0  # 低速側のビン幅 [km/h]
    coast_curve_low_max_kmh: float = 15.0  # ここまで細ビン。以上は本番と同じ 10 km/h 幅
    coast_curve_low_min_bin_samples: int = 5  # 低速ビンの最少サンプル数
    # 段4改訂 クリープ域ブレーキの下限（estimate_stop_brake_floor が使う）
    stop_brake_floor_start_tol_kmh: float = 1.5  # 保持プラトー先頭車速の許容窓（±）[km/h]
    stop_brake_floor_min_float_s: float = 5.0  # これ以上続けば「浮いた」とみなす最短時間 [s]
    stop_brake_floor_opening_tol_pct: float = 0.3  # 候補開度への一致とみなす許容誤差 [%]
    # コーストダウンの終了判定（段7c。pattern_loop の `_advance_coast`）に使う
    grid_settle_tol_kmh: float = 1.0  # 「落ち着いた」とみなす車速の許容幅 [km/h]
    # 2026-10-23 ユーザー決定: 学習用パターン（2-3）は今後使わない。既定 false
    # （false なら 2-3 を走らず、手順2 は 2-2 まで。true にすれば従来どおり 2-3 を走る）
    fel_pattern_enabled: bool = False
    # 2026-10-20 段4-3: 手順2 の発進・停止側の表（と動き出す開度の測定）を、どの開度で作るか。
    # "cmd" ＝ 最終指令の開度（0ee7c1b の作り方）、"actual" ＝ 実開度（0ee7c1b より前の作り方）。
    # 根拠は机上（既存 12 本のログで外れ r を見た）: cmd にすると発進側が少し悪化（−0.20 → −0.26
    # km/h/s）。効く先は pattern_drive._attach_low_speed_tables（発進・停止側の表の読み方と
    # fwd_data.launch_breakaway）。pkl meta side_table_opening_source に実際の値が残る。
    # 決める時期: 戻しの層・アクセルの戻し量を切り分けた実機比較の後
    side_table_opening_source: str = "actual"
    # 段7-a（2026-10-24 ユーザー決定）: 動き出す開度（fwd_data.launch_breakaway）を測る
    # 車速のしきい値 [km/h]。車速がこれ以上になった最初の行で測る。
    # None なら creep_launch_min_speed_kmh（無ければ 0.5）
    launch_breakaway_move_kmh: float | None = None
    # 2026-10-22 段5-3: 発進側の表のアクセル側（u > 0）の作り方。
    # "extrapolate" ＝ 今まで（アクセル側に実測が無く、クリープ ＋ 本体の増えの外挿）。
    # "measured" ＝ 手順2 の
    # PATTERN_DRIVE の行（車速が行の帯の中・アクセルを踏んでいる）を 2% のマスで測った点（帯の下端が
    # 2.5 km/h 以上の行）、帯の上端が 2.5 km/h 以下の行は max(クリープ, 本体)。根拠は段5 の照合
    # （手順2 090007 で今の表は 8% より深い所で 0.3〜1.1 強すぎる）。マス幅 2%・0.5 秒・2.5 km/h は
    # 仮値（ユーザー決定 2026-10-22 の 2%）。効く先: _attach_low_speed_tables（meta
    # launch_accel_side_source・launch_accel_measured に残る）。既定は今と同じ。
    # 決める時期: 段5-3 の机上（stage5_side_candidates.py）の後の実機 1 組
    launch_accel_side_source: str = "extrapolate"
    # 2026-10-22 段5-3: 発進側・停止側の表を作るときの加速度の窓 [s]。既定 0.5 ＝ 今まで
    # （LAUNCH_ACCEL_WINDOW_S）。本体は 1.0 秒窓。仮値: 発進は約 1 秒で終わるので短くしてある。
    # 効く先: _attach_low_speed_tables の発進側・停止側の表の行の読み方だけ。
    # 動き出す開度（fwd_data.launch_breakaway）の行は定数
    # fwd_data.LAUNCH_ACCEL_WINDOW_S = 0.5 のままで、この値は効かない。
    # 決める時期: 段5-3 の机上の後
    side_table_accel_window_s: float = 0.5
    # 2026-10-22 段5-4 b: 発進側の表を、停止側と同じ車速の行（今は 7.5 km/h 未満の 3 行）まで
    # 置き換えるか。false ＝ 今まで（発進側は 0〜5 km/h の 2 行だけ。5〜7.5 km/h の開度 0 が
    # 発進側（本体）−0.44 ↔ 停止側 0.00 と食い違う）。true ＝ 停止側の u ≦ 0 の値を写し、
    # アクセル側は
    # launch_accel_side_source に従って作る。効く先: _attach_low_speed_tables（meta
    # launch_rows_to_stop_max・launch_speed_rows）。既定は今と同じ。
    # 決める時期: 段5-4 の机上の後の実機 1 組
    launch_rows_to_stop_max: bool = False
    # 2026-10-22 段5-4 e: 発進側・停止側の表の車速方向の補間に使う行の代表車速。"grid" ＝ 今まで
    # （行の中心 1.25・3.75・6.25）、"data" ＝ 置き換えた行の学習データ（動いている行）の車速の
    # 中央値（停止側の 5〜7.5 km/h の行はほとんどちょうど 5.00 km/h）。隣の行と 0.5 km/h（仮値）より
    # 近くなる行は中心に戻す。効く先: ForwardTable.launch_speed_rep・stop_speed_rep（meta
    # launch_speed_rep_map・stop_speed_rep_map）。既定は今と同じ。
    # 決める時期: 段5-4 の机上の後の実機 1 組
    side_row_speed_rep: str = "grid"
    # 2026-10-20 段4-3: 停止側の戻しの層（ForwardTable.stop_release_*。attach_stop_release）を
    # 作るか。
    # false なら作らず、pkl の stop_release_* は None（0ee7c1b より前と同じ引き方）。根拠は机上:
    # 層を入れると外れの向きが逆になっただけ（+0.6〜+1.0 → −0.5〜−1.3 km/h/s）。効く先は
    # _attach_low_speed_tables（meta stop_release_layer_built・stop_release_layer_s は作った
    # ときだけ残る）。決める時期: アクセルの戻し量だけで作り直した実機比較の後
    stop_release_layer_enabled: bool = False
    # アクセルの戻し量（直近 RELEASE_WINDOW_S 秒の u の最大 − 今）を、手順2 の
    # ニューラルネットのアクセル側の 3 つ目の入力にし、アクセルの戻しの表
    # （accel_release_*。attach_accel_release）も作るか。
    # 2026-10-23 段5-7a で採る（`3b6135e`。C8 の全場面 254.8 → 199.7）。段4-3（実機 091838、
    # 2026-10-20）の悪化（|偏差|>1 が 3.7 → 45.1 秒）は、FF が変わらず DOB の踏み足しが消えた結果
    # （C15 での確認は段6-0）。効く先: fwd_cv／fwd_final／
    # pattern_drive._build_forward_model（meta accel_release_input_enabled に残る）。
    # false なら入力は (車速, u) の 2 つ・表なし
    # （pkl の accel_release_* は None。0ee7c1b より前と同じ）。
    accel_release_input_enabled: bool = False
    # 2026-10-23 段5-7b: アクセルの踏み増し量（今の u − 直近 RELEASE_WINDOW_S 秒の u の最小）を、
    # 手順2 のニューラルネットのアクセル側の最後の入力にし（戻し量が on なら 4、off なら 3 入力）、
    # アクセルの踏み増しの表（accel_push_*。attach_accel_push）も作るか。false なら入力・表とも
    # 今までと完全に同じ（pkl の accel_push_* は None）。根拠は机上（5-7a の pkl）: 7.5 km/h 以上で
    # 戻していないアクセルの行は、直近 3 秒の踏み増し量が大きいほど実測が表より強い
    # （踏み増し量 0〜0.3%: −0.10、8% 超: +0.08 km/h/s）。今の表は保持と踏み増しの平均。
    # 効く先: fwd_cv／fwd_final／pattern_drive._build_forward_model・fwd_plan.build_plan の
    # アクセルの解き直し・fel／speed_predictor／dob の予測（meta accel_push_input_enabled に残る）。
    # 決める時期: 5-7a の実機比較の後、C8・3 モード 1 組の実機比較
    accel_push_input_enabled: bool = False
    # 2026-10-23 段5-8: 停止前の戻し B-1（手順2）。true なら各 G ランプの下りで、実車速が
    # stop_release_start_kmh を切ったら、ブレーキを「山の開度（直近 3 秒の最深。min からの量）」の
    # stop_release_fracs（段ごとに交互）だけ stop_release_rate_pct_s で直線に戻し、戻した開度の
    # まま停車（実車速が停車速度未満）まで保つ。戻しても減速が止まった（実加速度 >= 0 が
    # stop_release_escape_s 続いた）ら停車保持へ踏む（逃げ道）。目標減速度が stop_release_max_g
    # を超える強い段には入れない。CSV の phase は RAMP_STOP_RELEASE（本体の戻し RAMP_RELEASE と
    # 区別。学習の行に使える）。false なら今と完全に同じ走り。根拠: モードの B5（停車直前の戻し）は
    # 3 モードで約 74 秒あるのに、手順2 の学習データは 5.3 秒しかない（段5-8）。
    # 効く先: pattern_loop の RAMP_DOWN → RAMP_RELEASE（停止前版）→ 停車復帰。
    # 手順2 の所要が約 +10 秒。
    # 2026-10-23 段5-8 で採る（true）。
    stop_release_enabled: bool = True
    # 戻し始める車速 [km/h]。データ由来（停止側の表の上限 7.5。モードの B5 は 7.4 km/h から）
    stop_release_start_kmh: float = 7.5
    # 戻す量の割合（山の min からの量 × この割合だけ戻す。0.25 なら山の 75% の開度に残る）。
    # 段ごとに交互に使う。半分データ由来（モードの戻し量 2〜8% ÷ 山 約 8.5%）。決める時期: 同上
    stop_release_fracs: list[float] = field(default_factory=lambda: [0.25, 0.5])
    # 戻す速さ [%/s]。半分データ由来（モードの戻し量 ÷ 秒の中央値の概算 約 2%/秒）。決める時期: 同上
    stop_release_rate_pct_s: float = 2.0
    # 逃げ道: 実加速度 >= 0 がこの秒数続いたら停車保持へ踏む [s]。仮値（根拠なし）。決める時期: 同上
    stop_release_escape_s: float = 0.5
    # 逃げ道の判定は「実加速度 >= −この値 [km/h/s]」（速度が一定＝減速が止まった、も拾う）。
    # 実加速度は窓の傾きなので、一定でも 0 をわずかに下回って「>= 0」を満たさない
    # （段5-8 のスタブで 4.58 km/h が 20 秒以上居座った）。仮値（根拠なし）。
    # 決める時期: 段5-8 の実機の後
    stop_release_escape_decel_kmhs: float = 0.1
    # この目標減速度 [G] を超える段には入れない。
    # 2026-10-31: 0.2 → 0.35（ramp_g_levels の最強段）。0.25・0.35G も一定 G のまま停車まで行くのは
    # 危険なため、全段で停止前の戻しに入れる（ユーザー判断。ProblemReport_20261031_停止間際）
    stop_release_max_g: float = 0.35
    # 2026-10-31 段2（ProblemReport_20261031_停止間際 B）: 停止の手前の測定（一定 G で停車まで下りる
    # G ランプ）。手順2 の G ランプは 7.5 km/h を切ると停止前の戻しに入るため、一定 G のまま停車まで
    # 減速するデータが無く、停止側の表（fwd_map の stop_accel）は 0〜5 km/h の深いブレーキが
    # 全部範囲外。
    # true なら G ランプの 4 本（G ごとに counts 本。パターン列の先頭＝手順2 では 2-0 ペダル探索・
    # 4 点の保持の後）を足す。上りは accel_g、下りは target_g（停止前の戻し・下りの戻し・dither・
    # 途中の保持に入らない）、RAMP_DOWN は停車まで一定 G。
    # g_levels は ramp_g_levels の段から（ユーザー決定 2026-10-31）、counts は各 G の本数
    # （0.125 G だけ 2 回）、accel_g は上りの G（全部これ。ユーザー案）、hold_s は上端の保持秒
    # （ユーザー案）。settle_s は上端の車速に使う仮値（ブレーキの遅れの約 6 倍。根拠は薄い）:
    # top ＝ ceil((stop_release_start_kmh ＋ G × G_TO_KMHS ×
    # (ramp_turn_time_s ÷ 2 ＋ settle_s)) ÷ 5) × 5
    # （切り替えで減速が立ち上がる間に進むぶんを見込み、7.5 km/h を切る前に一定 G に着かせる）。
    # max_g はこれを超える g_levels・accel_g を読み込みエラーにする
    # （ユーザー決定「0.125 G まで可」。強い G で一定のまま停車まで行くのは危険）。
    # 手順14 は enabled に関係なくこの本（g_levels × counts）だけ走る
    # 2026-10-31 ユーザー決定: 上限 0.125 → 0.15 G（W 1794 s の最後の 1 秒が約 0.147 G。
    # 12〜16% のマスを測るため）。0.125 → 1 回、0.15 → 2 回
    stop_approach_enabled: bool = False
    stop_approach_g_levels: list[float] = field(default_factory=lambda: [0.045, 0.08, 0.125, 0.15])
    stop_approach_counts: list[int] = field(default_factory=lambda: [1, 1, 1, 2])
    stop_approach_accel_g: float = 0.125
    stop_approach_hold_s: float = 5.0
    stop_approach_settle_s: float = 1.0
    stop_approach_max_g: float = 0.15
    # 2026-10-31 段2d（ProblemReport_20261031_停止間際 案1・ユーザー決定）: true で、停止側の表の
    # しきい値（stop_min_s）に届かないマスも捨てず、秒数の重みで今の値（穴埋め／のばした値）と混ぜる
    # （fwd_map.blend_sub_min）。既定 false ＝ 今と完全に同じ。手順2・手順14 の停止側の表に効く。
    stop_table_sub_min_weight: bool = False
    # 2026-10-31 段4b（ProblemReport_20261031_停止間際 案1・ユーザー決定）: 発進側の表にも同じ
    # 「しきい値に届かないマスを重みで使う」を入れる（launch_min_s・launch_accel_min_s 未満）。
    # 既定 false ＝ 今と完全に同じ。手順2 の発進側の表に効く。
    launch_table_sub_min_weight: bool = False
    # 2026-10-23 段5-8: 停車まぎわ除外（C8 系の学習から外す行）の外し方。"depth" ＝ 今まで
    # （fwd_cv.STOP_APPROACH_*: 5 km/h 未満かつ u <= −8% の行）、
    # "none" ＝ 外さない、"window" ＝ 加速度を作る窓
    # （幅 accel_window_s）が停車の瞬間（実車速が停車速度未満になる時刻）にかかる行だけ。
    # 根拠: 除外の理由は窓が停車にかかること（段2i）で、深さではない。090007 では depth が 2.9 秒を
    # 外し、うち 2.0 秒が戻しの行だった。効く先: fwd_cv／fwd_final／pattern_drive（meta
    # stop_approach_exclusion に残る）。2026-10-23 段5-8 で none を採る。
    stop_approach_exclusion: str = "none"
    # 2026-10-28 段2（ProblemReport_20261028）: 効き始めの少し先での小さな動き（dither）。既定 off
    # （off なら今と完全に同じ走り）。値の根拠・効く先・決める時期は config_testVehicle.yaml の
    # 同キーに書く。ブレーキは下りの測る車速ごとに RAMP_BRAKE_DITHER、アクセルは上りの途中の保持の
    # 後に RAMP_ACCEL_DITHER（どちらも u0±Δ を各 hold 秒）
    ramp_dither_enabled: bool = False
    ramp_dither_brake_speeds_kmh: list[float] = field(
        default_factory=lambda: [100.0, 75.0, 50.0, 30.0]
    )
    ramp_dither_brake_u0_from_onset_pct: list[float] = field(
        default_factory=lambda: [0.5, 1.5, 2.5]
    )
    ramp_dither_deltas_pct: list[float] = field(default_factory=lambda: [0.25, 0.5])
    ramp_dither_hold_s: float = 1.5
    ramp_dither_max_g: float = 0.13
    ramp_dither_accel_band_pct: float = 10.0
    ramp_dither_accel_max_n: int = 3


@dataclass
class PedalSearchSection:
    """手順 2-0（クリープ車速 → 停車保持開度）の設定。不感帯の探索はやめた（段2l-6）。"""

    step_mm: float = 0.5  # 停車保持への刻み送り・走行前チェックの1刻み（search_step_pulse）
    dwell_s: float = 1.0  # 1 刻みごとの車速サンプルの待ち時間 [s]
    onset_margin_kmh: float = 0.3  # ブレーキの「減速中は踏み増さない」判定・停止確認の余白 [km/h]
    # 2026-09-20: クリープ安定判定を「窓平均の変化量」から「窓平均の傾き＋最短時間」へ。
    # 変化量は窓幅を変えると意味が変わるうえ、漸近的に近づく量に対しては収束前に必ず成立して
    # しまう（実測で真の平衡 5.00 に対し 4.88 で確定していた）
    creep_window_s: float = 3.0        # クリープ安定判定に使う平均車速の窓 [s]
    creep_settle_kmhs: float = 0.033   # 窓平均の傾きのしきい値 [km/h/s]（旧 0.1km/h ÷ 3s と等価）
    creep_settle_min_s: float = 10.0   # これだけ経つまで確定しない [s]
    creep_min_speed_kmh: float = 1.0
    creep_timeout_s: float = 90.0
    stop_hold_margin_pct: float = 10.0
    stop_confirm_max_wait_s: float = 10.0  # 停止確認（走行前チェック）で停車を待つ上限 [s]
    # 2026-10-08 段2l-6: 2-0 のブレーキを min から踏む1刻み [mm]。旧 search_step_mm
    # （不感帯探索専用）を改名。停車保持への刻み送り（step_mm）とは分け、停止確認だけ
    # 細かく踏む（踏み過ぎ防止）。
    # 位置指令は 0.01mm 単位（PCON-CB の PCMD）なので 0.01mm = 1 pulse が機械的な下限
    brake_step_mm: float = 0.1
    # 2026-10-28 段1（ProblemReport_20261028）: 停車保持の後の低速の階段。既定 off（off なら
    # 今と同じ動き）。値の根拠・効く先・決める時期は config_testVehicle.yaml の同キーに書く
    low_stair_enabled: bool = False
    low_stair_step_pct: float = 0.1  # 止まった開度から下げる刻み [%]
    low_stair_hold_s: float = 7.0  # 各段の保持 [s]
    low_stair_max_steps: int = 10  # 離す向きの段数の上限
    low_stair_press_max_steps: int = 20  # 踏む向きの段数の上限（停車保持の開度の浅いほうも上限）
    low_stair_repeats: int = 2  # 離す・踏むの繰り返し回数
    low_stair_creep_margin_kmh: float = 0.3  # クリープに着いたとみなす余裕 [km/h]
    # 2026-10-30 段6（ProblemReport_20261030）: 手順13 の 4 点の保持。既定 off（手順2 では走らない）
    # 値の根拠・効く先・決める時期は config_testVehicle.yaml の同キーに書く
    hold_points_enabled: bool = False
    hold_points_fractions: list[float] = field(default_factory=lambda: [0.25, 0.5, 0.75])
    hold_points_extra_kmh: list[float] = field(default_factory=lambda: [1.6])


@dataclass
class DecelStopSection:
    target_decel_g: float = 0.2
    press_margin_g: float = 0.02
    release_above_g: float = 0.3
    step_mm: float = 0.5
    dwell_s: float = 1.0
    slope_window_s: float = 1.0
    approach_margin_pct: float = 1.0
    timeout_s: float = 60.0
    # 2026-11-24 PI（ProblemReport_20261124_停車の0.2G減速）。値の根拠・効く先は yaml に書く
    pi_slope_window_s: float = 0.5
    p_fraction: float = 0.5
    default_local_gain_g_per_pct: float = 0.15
    default_lag_s: float = 1.0
    ti_lag_multiple: float = 4.0


@dataclass
class KpiSection:
    max_abs_deviation_kmh: float = 1.0
    p95_deviation_kmh: float = 0.4
    reversal_band_kmh: float = 0.3
    reversal_window_s: float = 5.0
    reversal_limit_per_window: float = 1.0
    # ペダル操作の滑らかさ（ProblemReport_20260921 手順3）。アクセル指令の往復回数
    pedal_reversal_hyst_pct: float = 0.1  # 山（谷）からこれ以上戻ったら 1 回 [%]
    pedal_reversal_limit_per_s: float = 0.4  # 全体の上限 [回/s]
    pedal_reversal_window_s: float = 60.0  # 局所を見る窓 [s]
    pedal_reversal_window_limit_per_s: float = 1.0  # 窓ごとの最大の上限 [回/s]
    pedal_reversal_min_window_s: float = 15.0  # 対象時間がこれ未満の窓は除く [s]
    # 同時踏みと数える実開度の余裕。待機位置＋これを両ペダルが超えた行 [%]
    pedal_overlap_margin_pct: float = 0.0
    # IWR（SAE J2951 の Inertial Work Rating、kpi.iwr_j2951）の目標 [%]。WLTP・UDDS だけ判定する
    # （ProblemReport_20261109 段1、ユーザー決定 2026-11-09。法規の目安 ±2% より厳しい）
    iwr_min_pct: float = -0.2
    iwr_max_pct: float = 0.4
    # 運転指標（参考。総合判定に含めない）の判定の範囲。UN R154（WLTP）の許容範囲として記憶している
    # 値で、原文は未確認（原文で確かめたら直す）
    drive_index_iwr_min_pct: float = -2.0
    drive_index_iwr_max_pct: float = 4.0
    drive_index_rmsse_max_kmh: float = 1.3


@dataclass
class ChecksSection:
    """手順 1（初期化）と走行前チェックの実施項目（false でスキップ）。既定は安全側で全 true。"""

    init_servo_comm: bool = True
    init_clear_errors: bool = True
    init_servo_on: bool = True
    init_can: bool = True
    init_ups: bool = True
    init_home_return: bool = True
    pre_communication: bool = True
    pre_servo_state: bool = True
    pre_profile: bool = True
    pre_ups: bool = True
    pre_actuator_position: bool = True
    pre_brake_stop: bool = True
    pre_vehicle_stopped: bool = True


@dataclass
class ButtonsSection:
    """スタートスイッチ・P/N/D ボタンを押す手順（手順 20〜25）の値（ProblemReport_20261112）。

    押す流れ（どのボタンをどの順に押すか）はコードに書き、回数・秒数・開度だけをここに置く。
    根拠が「仮の値」のものは実機確認（段6）で決める。ブレーキ ON の開度は新しい値を作らず
    stop_brake_opening_pct（手順 2 が書く停車保持の開度）を使う。
    """

    start_short_press_s: float = 1.0  # スタートの短押し（Ready・IGN-OFF）[s]（調整 11-15）
    start_long_press_s: float = 3.0  # スタートの長押し（IGN-ON(RLY-OFF)）。2 s 以上 5 s 未満 [s]
    shift_press_s: float = 1.2  # P/N/D の押下 [s]（ユーザー調整 2026-11-15）
    after_press_wait_s: float = 1.0  # 押した後に車が状態を変えるまでの待ち [s]
    accel_tap_opening_pct: float = 50.0  # アクセル踏み 1 回の開度（ユーザー決定 2026-11-15）[%]
    accel_tap_on_s: float = 0.5  # アクセル踏み 1 回の踏んでいる時間 [s]
    accel_tap_off_s: float = 0.5  # アクセル踏み 1 回の離している時間 [s]
    maintenance_tap_count: int = 3  # メンテナンスモードの各レンジの踏み回数（車種で変わる）
    n_hold_gap_s: float = 1.0  # N ホールドの N 2 回押しの間隔（資料の 5 s 以内より十分短く）[s]
    # 手順 24: モード開始（0 秒）にスタートを短押しして Ready にし、この秒数後に D を押す。
    # 間に合わないモード（走り出す時刻 − h0_s がこれ以前）は、モードの時刻を止めて D の後に再開する
    d_press_at_s: float = 3.0  # [s]（ユーザー決定: Ready から D までの余裕。実機確認 段6 で決める）
    no_speed_abort_s: float = 3.0  # 手順 24: 基準車速が出てからこの間、実車速が出なければ中止 [s]
    no_speed_kmh: float = 0.2  # 手順 24: これ以下なら「車速が出ていない」[km/h]（資料の停車中）
    # SG90 は 2 個で 4 ボタンを押す（1 個を基準から左右に振る。ユーザーの取り付けから決めた値）。
    # 指令する角度 ＝ servo_rest_angle_deg ＋ offset_deg。I2C のバス・アドレス・PWM 周波数は
    # config/settings.toml の [servo] から読む（その rest_angle/press_angle は使わない）。
    servo_rest_angle_deg: float = 90.0  # 基準（待機）の角度 [deg]
    servo_map: dict[str, dict[str, Any]] = field(
        default_factory=lambda: {
            "start": {"channel": 0, "offset_deg": -45.0},
            "P": {"channel": 0, "offset_deg": 55.0},
            "N": {"channel": 1, "offset_deg": -60.0},
            "D": {"channel": 1, "offset_deg": 60.0},
        }
    )


@dataclass
class OutputSection:
    results_dir: str = "tests/research/results"
    csv_interval_s: float = 0.1
    plot: bool = True
    print_interval_s: float = 1.0


@dataclass
class HardwareSection:
    settings_path: str = "config/settings.toml"
    database_url: str = "postgresql://localhost/driving_robot"


@dataclass
class FeaturesSection:
    """停車保持・ブレーキ下限が見る最短ホライズン h0_s だけを yaml から読む（C7・C8 が使う）。

    2026-10-09: C1〜C5（多項式）は今後使わないので、その特徴量・ホライズン自動選択の設定キーは
    yaml から外した。C1〜C5 のコード（手順2 では `require_forward_candidate` で止まる）が
    読む値は、外す前の yaml の値を ClassVar の定数として持つ（yaml では変えられない）。
    """

    h0_s: float = 0.5  # 停車保持の判定（最短ホライズン先の基準）。C7・C8 のプラン作りが使う

    # ── 以下は yaml のキーではない定数（外す前の yaml の値） ──────────────
    h1_s: ClassVar[float] = 1.0  # レジーム判定（要求加速度 = dv_h1 / h1_s）
    h2_s: ClassVar[float] = 2.0
    h3_s: ClassVar[float] = 3.0
    use_h0: ClassVar[bool] = False
    use_h1: ClassVar[bool] = True
    use_h2: ClassVar[bool] = True
    use_h3: ClassVar[bool] = True
    p1_s: ClassVar[float] = 0.5
    p2_s: ClassVar[float] = 1.0
    use_p1: ClassVar[bool] = True
    use_p2: ClassVar[bool] = True
    past_as_delta: ClassVar[bool] = False
    use_v0_sq: ClassVar[bool] = True
    use_dv1_x_v0: ClassVar[bool] = True
    horizon_search: ClassVar[bool] = True
    search_min_s: ClassVar[float] = 0.1
    search_max_s: ClassVar[float] = 3.0
    search_step_s: ClassVar[float] = 0.1
    search_max_horizons: ClassVar[int] = 10
    search_min_improvement: ClassVar[float] = 0.01
    search_min_horizon_s: ClassVar[float] = 0.0
    search_cv_splits: ClassVar[int] = 5
    search_gain_check_speeds_kmh: ClassVar[tuple[float, ...]] = (
        20.0, 40.0, 60.0, 80.0, 100.0, 120.0
    )
    search_min_deviation_gain: ClassVar[float] = 0.0

    def search_grid(self) -> tuple[float, ...]:
        """ホライズン自動選択の探索格子（`search_min_s`〜`search_max_s` を `search_step_s` 刻み）。

        `search_min_horizon_s` 未満は除く。丸めは浮動小数の桁誤差を吸収するためだけの措置
        （探索結果の一貫性は「同じ grid を複数回呼んでも同じ float 値が返る」ことで保たれる）。
        """
        if self.search_step_s <= 0.0:
            raise ValueError(f"features.search_step_s は正値にしてください: {self.search_step_s}")
        n = round((self.search_max_s - self.search_min_s) / self.search_step_s)
        grid = [round(self.search_min_s + i * self.search_step_s, 6) for i in range(n + 1)]
        return tuple(g for g in grid if g >= self.search_min_horizon_s)

    def past_horizons_s(self) -> tuple[float, ...]:
        """使う過去ホライズン（`use_p1`/`use_p2` が true のもの。昇順）。

        ホライズン自動選択（手順6）が両ペダル共通で使う過去ホライズンでもある
        （`p1_s`/`p2_s`・`use_p1`/`use_p2` は探索しない。config 冒頭のコメント参照）。
        """
        return tuple(p for p, use in ((self.p1_s, self.use_p1), (self.p2_s, self.use_p2)) if use)

    def to_feature_spec(self) -> FeatureSpec:
        """`ff_model.FeatureSpec` に変換する（先読みの並びは h0〜h3、除外は dv 列だけ）。"""
        lookahead = (self.h0_s, self.h1_s, self.h2_s, self.h3_s)
        excluded = tuple(
            h
            for h, use in zip(
                lookahead, (self.use_h0, self.use_h1, self.use_h2, self.use_h3), strict=True
            )
            if not use
        )
        return FeatureSpec(
            lookahead_horizons_s=lookahead,
            past_horizons_s=self.past_horizons_s(),
            regime_horizon_s=self.h1_s,
            include_v0_sq=self.use_v0_sq,
            include_dv_regime_x_v0=self.use_dv1_x_v0,
            dv_excluded_horizons_s=excluded,
            past_as_delta=self.past_as_delta,
        )


@dataclass
class ForwardMapSection:
    """C7（順モデルの表）の開度の列の作り方（fwd_plan.build_plan へ渡す値）。"""

    # 惰行の帯 [km/h/s]。要る加速度が惰行の加速度から ± この値以内ならペダルを踏まない。
    # feedforward.coast_band_kmhs（C1 用）とは別物
    coast_band_kmhs: float = 0.25
    # 2026-10-30 ProblemReport_20261030_惰行 段1 案 B: true なら帯は「入る」側にだけ使い、離すのは
    # 要る加速度 − 惰行の加速度が 0 になったとき（ヒステリシス）。既定 false ＝ 今と完全に同じ
    coast_band_release_at_zero: bool = False
    # 2026-10-30 ProblemReport_20261030_惰行 段2 案 D: > 0 なら、この秒数より短い惰行
    # （前後がペダル）を前後のペダルで埋める（FB が効く）。0 ＝ 無効 ＝ 今と完全に同じ
    coast_fill_max_s: float = 0.0
    # 2026-11-09 ProblemReport_20261108 段6a: true なら coast_fill_max_s の埋めを前後が同じペダルの
    # 区間（アクセル−惰行−アクセル・ブレーキ−惰行−ブレーキ）だけにし、埋めた行の C10 は表を 1 回で
    # 直接引く（そのペダルの側だけ・下限つき。10-31 の −9% 跳ねを直す）。
    # 既定 false ＝ 今と完全に同じ
    coast_fill_same_pedal: bool = False
    # 要る加速度を測る窓の幅 [s]
    need_window_s: float = 1.0
    # None なら pkl の meta の値（表を作ったときの遅れ）を使う
    accel_lag_s: float | None = None
    brake_lag_s: float | None = None
    # 2026-10-16 段2o-6: 次に踏むペダルを、踏む直前に min から効き始めの手前へ先に置く
    # （pkl の meta に効き始めがあるペダルだけ。false なら今までと同じ列）
    preposition_enabled: bool = True
    preposition_margin_pct: float = 0.5  # 効き始めからこの量だけ手前に置く [%]
    preposition_lead_s: float = 0.2  # 踏み出しの何秒前から置きにいくか [s]
    # 2026-10-17 段2p（C10 のときだけ効く）: 偏差 Δv を τ 秒で 0 に戻す加速度を足す。
    # τ ＝ deviation_c × 手順2 で測った遅れ（ペダル別）。単位なし。0 なら C10 でも C8 と同じ出力。
    # 初期値 100 は前の車で C5 がばたついた c 13〜24 の 4 倍以上（実機で 100 → 50 と縮める）
    deviation_c: float = 100.0
    # 表を引く車速の行。"reference"＝基準車速（案A）／"actual"＝実車速（案B）
    deviation_row: str = "reference"
    # 2026-10-18 段2q（C11 のときだけ効く）: 外乱オブザーバ（DOB）の時定数
    # Tq ＝ dob_tq_coef × 手順2 の遅れ（ペダル別）。単位なし。
    # 仮の全車共通係数（段2s で決め直す）。40 は遅れ約 0.25 s で Tq ≈ 10 s
    # （加速度の乱れ ±0.4〜0.5 km/h/s をならして、推定の幅 ±0.2 程度）
    dob_tq_coef: float = 40.0
    # 2026-10-25 段9-d: 強い加速・減速が続く間だけ DOB の Tq を速くする（既定 off ＝ 今まで）。
    # dob_fast_need_kmhs 5: 8-最終 5 モード（135306・142403・144748・150116・151218）で基準の傾き
    # +5 km/h/s 以上の帯は |偏差| p95 0.70・0.5 超え 10.4%（+4〜5 以下は 0.44・3.6%）と跳ねる
    # （データ由来）。dob_fast_tq_coef 10: 段6-1c で c 6 と組んで実機で走った値（発振なし）。
    # 段2t の余裕の下限は 5。決める時期: 段9-d の実機の組
    dob_fast_enabled: bool = False
    dob_fast_tq_coef: float = 10.0
    dob_fast_need_kmhs: float = 5.0
    # 2026-10-18 段2r（C12 のときだけ効く）: 惰行の行の補助（coast assist）
    # on／off ＝ 入る／離す偏差の大きさ [km/h]。仮の全車共通の値（KPI の |偏差|>1 km/h の帯の
    # 半分と 2 割）。入る・離すのばたつきに効く（2r の実機で 1〜2 通り試して決める）
    coast_on_kmh: float = 0.5
    coast_off_kmh: float = 0.2
    # 保持時間 ＝ coast_hold_coef × (手順2 の遅れ ＋ 効き始めまでの戻り時間)（ペダル別）。単位なし。
    # 押した効果が出てから判断するため。2r で決める
    coast_hold_coef: float = 4.0
    # 段2r ②。true なら、補助中のペダルの u を手順2 で測った効き始め以上にする
    # （遊びの中で効かないのを防ぐ）
    coast_floor_onset: bool = False
    # 段2r ③。true なら 1 つの惰行の区間で使うペダルは 1 つだけ。false なら、前の補助のペダルが
    # min に戻り保持時間がたてば反対のペダルにも入る
    coast_one_pedal_per_section: bool = True
    # 2026-10-28 ProblemReport_20261027 段14 K: true なら、惰行の補助中に偏差の符号が補助の向きと
    # 逆になった（アクセルの補助で dev < 0・ブレーキで dev > 0。dev ＝ 基準 − 実車速）時点で、
    # 保持時間の途中でも離す（既定は保持が済んでから離す）。入り直しの間隔などの規則は今のまま。
    # 根拠: しきい値 0.2 km/h の補助が、偏差が 0 を越えても保持（アクセル 1.81 s）が済むまで
    # 踏み続け、逆側へ +0.6 まで行き過ぎた（WLTP 335 s、drive_log_real_20261028_001556.csv）。
    # 新しい調整値は無い。
    # 既定 false ＝ 今と完全に同じ。効く先: C12 の離す判断。決める時期: 段14 の実機
    coast_release_on_cross: bool = False
    # 2026-10-19 段2u（C13 のときだけ効く）: 遅れの予測器 ＋ 車速のフィルタ（speed_predictor.py）。
    # predictor_enabled: false なら C13 でも C12 と同じ指令（フィルタも予測器も動かさない）。
    predictor_enabled: bool = True
    # speed_filter_q: フィルタの Q の元になる、表の予測加速度の外れの分散 σ_a² [(km/h/s)²]。
    # null ＝ pkl の meta の seed_mae（学習の加速度の MAE）から自動（無ければ下の仮値 σ_a）。
    # 数値なら上書き。効く先: 小さいほど予測（表）を信じ、観測（CAN）をならす
    speed_filter_q: float | None = None
    # speed_filter_r: 観測雑音の分散 R [(km/h)²]。null ＝ 走行の最初の停車保持の CAN 車速の乱れから
    # 自動（測れなければ下の下限）。数値なら上書き。効く先: 大きいほど CAN をならす（遅れが増える）
    speed_filter_r: float | None = None
    # R の下限 [(km/h)²]。停車中の CAN 車速が一定値に張り付くと乱れが 0 に測れ、フィルタが CAN を
    # 無視してしまうのを防ぐ。1e-4 ＝ (0.01 km/h)²。仮値（CAN の分解能 0.01 km/h の想定。094422 の
    # 定速の 2 階差分から見た乱れの上限 σ≈0.008 km/h より少し大きい）。決める時期: 実機 1〜2 本の後
    speed_filter_r_floor: float = 1.0e-4
    # pkl に seed_mae が無いときの σ_a [km/h/s]。仮値 0.2（094422 の pkl の MAE 0.147 から換算した
    # σ 0.185 より少し大きい）。決める時期: 実機 1〜2 本の後
    speed_filter_accel_sigma: float = 0.2
    # 2026-10-19 段3a（C14 のときだけ効く）: 停車の最後のブレーキの下限。元の基準が次に停車
    # （0 km/h）へ着くまでこの秒数以内のとき「停車へ向かっている」とみなす [s]。
    # 仮値 5 s（停車保持の先読み features.h0_s と同じ考え。実際に掛かる範囲は、これに
    # 「基準・実車速がクリープ車速＋余裕以下」が重なって決まる）。
    # 効く先: 長いほど下限が早くから掛かる。決める時期: C14 の実機 1 本の後
    creep_floor_lead_s: float = 5.0
    # 2026-10-20 段4-2（C15 のときだけ読む）: 停A ＝ 停車保持の開度を、ブレーキの遅れ
    # （brake_lag_s）先の基準が停車速度以下になった時刻から指令する（今は基準が停車速度以下に
    # なった時刻）。停C ＝ 基準が停止側の表の上の車速以下で creep_floor_lead_s 以内に 0 になる行
    # （停車保持の行を除く）の P のブレーキ側の τ を、基準が 0 になるまでの残り時間
    # （ブレーキの遅れより短くしない）にする。値は pkl の meta と上の秒数だけで、新しい数値は無い。
    # 効く先: 停車まぎわの |偏差|>1 の秒数。決める時期: C15 の実機 1〜2 本の後（C12 と比べる）
    stop_lead_enabled: bool = True
    stop_end_p_enabled: bool = True
    # 2026-10-31 段3（ProblemReport_20261031_停止間際 FB）:
    # true で、停C の区間（τ を引き直す行）だけ、C10 の P の偏差を先読みの偏差
    # （Tp 秒先の基準 −（今の車速 ＋ 実測の加速度 × Tp）。保持の場面の段13 と同じ式）にする。
    # Tp ＝ pkl meta brake_lag_s ＋ decel_stop.slope_window_s ÷ 2、
    # 加速度は直近 slope_window_s の車速の傾き。実測の加速度が基準どおりなら今と同じ。C13 が有効な
    # candidate では使わない。根拠: U 1098 s（`202357`）で基準 −2.56 に実測 −3.0 km/h/s が続き、
    # 偏差が −0.6 まで広がってから P が戻した。効く先: 停車まぎわのブレーキ。
    # 決める時期: 段3 の実機 3 モード。既定 false ＝ 今と完全に同じ。ログ: stop_pred_dev_kmh
    stop_end_accel_pred_enabled: bool = False
    # 2026-10-23 段6-2（C15 の停C）: true なら停C の τ ＝ min(普段のブレーキ側の τ, 基準が 0 に
    # なるまでの残り時間)。今の停C は τ を「残り時間（下限 ブレーキの遅れ）」にするので、残り時間が
    # 普段の τ（c × 遅れ）より長いときは普段より弱くなる。それを防ぐ。根拠: 段6 の議論（停車前の
    # 偏差を普段より弱い P で受けていた）。既定 false ＝ 今と完全に同じ。
    # 効く先: 停車まぎわの |偏差|>1 の秒数。決める時期: 段6-2 の実機（C15 の WLTP・UDDS・HWFET）の後
    stop_end_tau_cap_normal: bool = False
    # 2026-10-23 段6-2 (a)（C11 以上の DOB。C15 でも効く）: true なら、7.5 km/h（meta の
    # stop_max_speed_kmh と発進側の表の上の大きい方）未満で DOB の上乗せを 0 にする今の形をやめ、
    # 重み w ＝ clip((v − 0.5) / (境目 − 0.5), 0, 1) を掛けて連続に 1 → 0 へ下げる
    # （停車保持の行・停車速度以下は 0 のまま）。根拠: 境目での上乗せの段差（机上
    # tests/research/results/analysis/dob_low_speed.py）。既定 false ＝ 今と完全に同じ。
    # 効く先: 7.5 km/h 前後の停車前・発進後の |偏差|。決める時期: 段6-2 の実機の後
    dob_low_speed_fade: bool = False
    # 2026-10-23 段6-2 (f): true なら、DOB を止める／薄める境目と DOB の更新の発進側・停止側の判定を
    # 基準車速で見る（今は DOB が実車速、表の切り替えが基準でずれる）。dob_low_speed_fade も true の
    # ときは、低速の行でも推定の更新を続け、その周期に計画が引いた発進側・停止側の表で予測する
    # （停車保持の行・停車速度以下・惰行の補助中は更新しない）。既定 false ＝ 今と完全に同じ。
    # 効く先: 境目付近で上乗せの表と推定の表が食い違う周期。決める時期: 段6-2 の実機の後
    dob_low_speed_align: bool = False
    # 2026-10-31 ProblemReport_20261031_DOBが逆向き 段1: true なら DOB の推定をペダルごとに
    # 低速の箱（基準車速が境目 7.5 km/h 未満の周期で更新）と本体の箱に分け、使うときは
    # d ＝ s × 本体 ＋ (1 − s) × w × 低速、s ＝ clip((v − blend_lo) / (blend_hi − blend_lo), 0, 1)
    # で混ぜる（低速で学んだ値を 16 km/h のブレーキへ持ち込まない）。dob_low_speed_fade・
    # dob_low_speed_align が両方 true のときだけ（検証）。既定 false ＝ 今と完全に同じ。
    # 効く先: 7.5〜10 km/h 前後の DOB の上乗せ。決める時期: 段3 の実機で on/off
    dob_split_low_speed: bool = False
    # blend_lo 5.0・blend_hi 10.0 は仮の値（データ由来ではない）: 境目 7.5 km/h から表の車速の
    # 行の幅 2.5 km/h を 1 行ずつ下・上へ。効く先: 境目の上乗せの段差（広いほど段差は小さいが
    # 低速の値が遠くまで混ざる）。決める時期: 段3 の実機で 7.5 km/h 前後の偏差を見て
    dob_split_blend_lo_kmh: float = 5.0
    dob_split_blend_hi_kmh: float = 10.0
    # 2026-10-22 段5-2: 低速（meta の stop_max_speed_kmh 未満）で、発進側・停止側のどちらの表を
    # 引くか。"legacy" ＝ 今まで（発進側 ＝ 要る加速度 ＞ 0、停止側 ＝ 減速かつ停車の 0.5 秒前から。
    # 残りは本体・戻しの表）。"pedal" ＝ アクセルはいつでも発進側、ブレーキは発進の途中だけ発進側
    # （動き出す開度より深くなる行は停止側）でそれ以外は停止側。本体・戻しは低速で使わない。
    # "dir"（段5-6）＝ 低速も 7.5 km/h 以上と同じ「踏み込み・保持／戻し」で引く（停止側で解き、
    # 浅くなったら本体の戻しの効き。発進の途中は発進側で踏み増さない）。
    # 表が発進側・停止側の両方を持たないときは legacy と同じ。
    # 効く先: 7.5 km/h 未満の指令（P・惰行の補助・DOB の予測が引く表も同じ）。
    # 決める時期: 段5-2 の実機（C8 の WLTP・UDDS・US06）の後
    low_speed_side_rule: str = "legacy"
    # 2026-10-22 段5-5c: 切り替えの先読み。true なら、アクセル ⇔ ブレーキの切り替えと深いブレーキを
    # 惰行へ戻す所の前だけ、要る加速度を見る時刻を「戻る時間 ＋ 次のペダルの遅れ」だけ早める
    # （窓を縮めたとき、ペダルの切り替えが間に合わなくなるのを防ぐ）。先読み時間は手順2 で測った
    # pkl の meta（*_return_delay_s・*_return_rate_pct_s・*_lag_s）から決まる（データ由来）。
    # 既定 false ＝ 今と完全に同じ。効く先: 切り替え・戻しの直前。決める時期: 段5-5a/b の実機の後
    switch_lead_enabled: bool = False
    # 2026-10-22 段5-3: 基準がこの車速 [km/h] 未満のブレーキの行は、戻しの表（本体の戻し）で
    # 解き直さない（本体のまま）。既定 0.0 ＝ 今と同じ（全部の車速で戻しの表を使う）。
    # 15.0 なら 7.5〜15 km/h では使わない（段3b の「戻し 7.5〜20 が弱い」への対策。仮値。
    # 机上で比べて決める）。
    # 効く先: fwd_plan.build_plan の戻しの解き直し。決める時期: 段5-3 の机上の後の実機 1 組
    release_table_min_kmh: float = 0.0
    # 2026-10-28 段4（ProblemReport_20261028）: true で、low_speed_side_rule が dir のとき、低速
    # （pkl meta stop_max_speed_kmh 未満）の離す向きの行（ブレーキを浅くした行）を、本体の戻しの
    # 表ではなく停止側の戻しの層（pkl の stop_release_*。learning.stop_release_layer_enabled で
    # 作る）で
    # 解き直す。層が pkl に無ければ今と同じ。C10・DOB・予測もその行は停止側の表を引く。
    # 根拠: 議論（2026-10-28）で、低速の離す向きのブレーキの 65% が本体の戻しの表で開度を決めて
    # いて、本体はクリープを知らない（7.75% で表 −1.1・実測 +0.39 km/h/s）。
    # 既定 false ＝ 今と完全に同じ。効く先: 7.5 km/h 未満の離す向きの指令。決める時期: 段6 の実機
    low_speed_release_stop_layer: bool = False
    # 2026-10-31 段1（ProblemReport_20261031_停止間際 A）: true で、停車へ向かう低速の行（基準が
    # stop_max_speed_kmh 未満で、creep_floor_lead_s 以内に基準が停車速度以下になる行。
    # 停C と同じ定義）を
    # 本体の戻しの表で解き直さず、停止側の表のまま解く。根拠: W 385 s（`180014`）で停車 1.2 s 前に
    # 戻しの表へ切り替え 8.44 → 7.54% に浅くし、クリープで 0.95 → 1.41 km/h に上がり直した
    # （停止側の表は 7.54% で −0.05 km/h/s と実測に近い）。効く先: 停車の直前のブレーキ。
    # 決める時期: 段1 の実機 3 モード。既定 false ＝ 今と完全に同じ
    stop_approach_keep_stop_table: bool = False
    # 2026-11-02 ProblemReport_20261102_表の境目の段差 段1: FF の表の切り替えで開度が跳ぶのを
    # なくす。
    # side_table_taper（① 案T）: true で、停止側・発進側の表を引くとき、加速度を
    # 本体 ＋ w × (その側の表 − 本体) にする。w は 6.25 km/h（置き換えた行の中心の最大）で 1、
    # 7.5 km/h（meta stop_max_speed_kmh）で 0 の直線。根拠: 表は行の中心を直線でつなぎ、停止側・
    # 発進側は 6.25 の行だけが違うので、7.5 は食い違いの半分の段差（ブレーキ本体→停止側 +0.21%・
    # アクセル発進側→本体 +0.20%）になる。範囲は pkl の meta（車ごとに手順2 で決まる）。
    # 効く先: 6.25〜7.5 km/h の停止側・発進側の値。決める時期: 段6 の実機比較。
    # 既定 false ＝ 今と同じ
    side_table_taper: bool = False
    # low_speed_release_anchor（② 案A）: "stop" で、dir の規則の 7.5 km/h 未満の戻しの解き直しを
    # 停止側の表 ＋ (本体の戻しの表 − 本体) で引く（戻し量 0 で停止側の表と一致）。
    # "body" ＝ 今と同じ。
    # 根拠: 戻し始めに 停止側 → 本体 へ替わり −0.93%（最大 −4.4%）跳ぶ
    # （低速では本体が 0.2〜2.6% 浅い）。
    # 効く先: 7.5 km/h 未満のブレーキの踏む↔戻す。決める時期: 段6 の実機比較。引用符つきで書く
    low_speed_release_anchor: str = "body"
    # low_speed_switch_ramp（② 案B）: true で、7.5 km/h 未満のブレーキの行の 停止側 → 戻し の
    # （戻し → 停止側はならさない。代わりの開度を本体の表で解くと本体はクリープを知らず、
    # 停車直前 0.2〜0.9 km/h でブレーキを最大 2.85% 浅くする。机上 WLTP 444 s・UDDS 727 s・
    # 1186 s・AMA 247 s。測った段差も停止側→戻し −0.93% の方。2026-11-02 段7b）
    # 切り替えの跳び d（＝ その行の開度 − 前の行と同じ側の表のままだったときの開度。
    # 表の食い違いの分だけで、計画がもともと戻す分は入らない。
    # 2026-11-02 段7 の後に変更・AMA 339 s）を、
    # meta brake_lag_s ÷ 周期 の行数（今の pkl で 3 行）かけて 0 へならす。
    # 長さは手順2 で測ったブレーキの遅れ由来だが、何秒が良いかの実測の根拠はない（仮）。
    # 効く先: 低速の踏む↔戻すの周期の後ろの数行。決める時期: 段6（悪化すれば別の長さを相談）。
    # 既定 false ＝ 今と同じ
    low_speed_switch_ramp: bool = False
    # 2026-10-28 段4 (ア): true で、C10（P と DOB の上乗せ）の差を、pkl meta の局所の効きの倍率
    # （local_gain_brake / local_gain_accel。手順2 の dither から。効き始めからの開度 × 車速の表）で
    # 割る。倍率は 1 以上・表の外・7.5 km/h 未満・meta なしは 1（今と同じ）。ペダル別のキー。
    # 根拠: 議論（2026-10-28）で、効き始め＋約 3% までの局所の効きは表の傾きの 2.1〜2.7 倍
    # （アクセルは机上で効き始めの近くが約 5 倍）。C10 は「足りない加速度 ÷ 表の傾き」で踏む量を
    # 決めるので 2〜3 倍踏みすぎる。既定 false ＝ 今と同じ。効く先: C10 の上乗せ。
    # 決める時期: ブレーキは段6、アクセルは段7 の実機
    local_gain_brake: bool = False
    local_gain_accel: bool = False
    # 2026-10-31 ProblemReport_20261031_効き始めの近くのブレーキ 段4 案2: true で、C10（P と DOB の
    # 上乗せ）のブレーキの行（7.5 km/h 以上・本体の表）の Δu を、直近 RELEASE_WINDOW_S 秒の
    # 実開度の山からの戻し量つきの表（release_accel）で引く（fwd_plan.deviation_offset_detail の
    # release_peak_u_pct）。山を超えて踏み増す向きは本体と同じ。別の倍率は持たない。
    # 根拠: ブレーキは少し戻すと効きが急に落ちる（戻す側 3〜7 km/h/s/%、本体の表 1.2〜1.4）。本体の
    # 傾きで Δu を引くと戻している最中はループのゲインが 3〜4 倍になり往復する。
    # 効く先: 効き始めの近くのブレーキの往復。決める時期: 段8 の実機。既定 false ＝ 今と完全に同じ
    c10_release_table: bool = False
    # 2026-11-01 ProblemReport_20261031_効き始めの近くのブレーキ 段6d: true で C10 の上乗せに偏差の
    # 積分 I を足す（7.5 km/h 以上の、FF がそのペダルの行。ブレーキとアクセルは別のキーと別の量）。
    # I_dev ＋＝ dev × dt、加速度 a_I ＝ I_dev ÷（τ × Ti）を P の加速度に足して P・DOB と同じ入口で
    # 開度に直す。FF が別のペダル・惰行・7.5 km/h 未満・停車で 0 に戻し、惰行の補助の行と
    # min・上限・片足ルール・ガバナーで切られた向きへは貯めない。
    # 根拠: 偏差が 0 になると P が手放し急な戻しの線を踏む。Ti ＝ c10_integral_ti_coef × τ。
    # 4 は積分の形の相手に PI を掛ける定番の比（SIMC 則）で半分データ由来、τ は手順2 で測った
    # 遅れ由来。効く先: 効き始めの近くのブレーキの往復。決める時期: 段6e の実機。
    # 既定 false ＝ 今と完全に同じ
    c10_integral_brake: bool = False
    c10_integral_accel: bool = False
    c10_integral_ti_coef: float = 4.0
    # 2026-11-01 ProblemReport_20261101_低速へIを広げる 段1: 基準・実車速が 7.5 km/h（meta
    # stop_max_speed_kmh）を下へ切る行の I の扱い。off ＝ 今と同じ（0 に戻す・境目で段差）／
    # hold（案A）＝ 貯めずに持っている値を保つ／accumulate（案B）＝ 境目の下でも貯める
    # （停C の行のブレーキは深い向きだけ）。hold・accumulate は停車速度以下で 0 に戻す。
    # 根拠: 減速で境目を切る瞬間に I の 0.1〜0.4% が急に抜ける（6 モード 60 回）。
    # 決める時期: 段3〜6 の実機比較。既定 off ＝ 今と完全に同じ
    c10_integral_low_speed: str = "off"
    # 同 案C: true なら惰行の補助にも I を足す（補助のペダルの側で貯め、a_I を要る加速度に足す。
    # 切られた周期は浅い向きに貯めない）。既定 false ＝ 今と完全に同じ
    c10_integral_coast_assist: bool = False
    # 2026-11-30 ProblemReport_20261130 段1: true なら、調停・安全網（片足ルール・ペダルの
    # 速さの制限・安全網）とガバナーで指令より浅く出た周期を、I に「深い向きに切られた」と知らせる
    # （今は「浅い向きに切られた」と知らせ、速すぎの I が −218 まで貯まった）。
    # 浅い向きに知らせるのは min・遊びの下限で切られたときだけ。既定 false ＝ 今と完全に同じ
    c10_integral_cut_fix: bool = False
    # 同 段3: true なら、計画のペダルがもう浅くできない（min・遊びの下限で止まっている）のに
    # |偏差| ≥ cross_pedal_enter_dev_kmh のとき、反対のペダルへ移る（速すぎ→ブレーキ・遅すぎ→
    # アクセル）。開度は「要る加速度 ＋ 偏差 ÷ τ」を反対のペダルの表で引いた値（遊びの下限を掛け、
    # I・DOB は使わない）。戻すのは反対のペダルの先読みの偏差 p が移った向き d で d×p ≤
    # cross_pedal_exit_dev_kmh のとき（帯を跨いで反対側へ抜けても戻る。2026-12-01 6a）。
    # 入るときは、反対のペダルの先読みの偏差 p も同じ向きで enter を超えていること
    # （ブレーキへ移るなら p_b ≤ −enter・アクセルへ移るなら p_a ≥ +enter。p が測れなければ
    # 今の偏差。戻した直後に今の偏差だけで入り直して 0.05 s ごとに入り切りしていた。6e）。
    # 停車保持の場面・惰行・停止・先置きの行では入らない。C10 の行が要る。
    # 根拠（ユーザー決定 2026-11-30）: enter 2.0 ＝ 試験の有効幅 ±2 km/h（通常走行の最大は 1.3）、
    # exit 0.5 ＝ 通常走行の 99% の行が入る幅 0.3〜0.5。
    # ログ: cross_active・cross_pred_dev_kmh。既定 false ＝ 今と完全に同じ
    cross_pedal_enabled: bool = False
    cross_pedal_enter_dev_kmh: float = 2.0
    cross_pedal_exit_dev_kmh: float = 0.5
    # 2026-12-01 ProblemReport_20261130 6f（ユーザー決定）: true なら C10 の表の引き直し
    # （`deviation_offset_detail`）も、要る加速度が表の端を超えたとき端から比例で深く踏む
    # （平均の効き g ＝ u_edge ÷ (a_edge − a0)。大きさは使っているペダルの校正の最大開度で止める）。
    # 最大開度で止まった周期は I に「深い向きに切られた」と知らせる（表の端で止まって I が
    # −1.9 → −8.7 km/h/s まで貯まっていた）。既定 false ＝ 今と完全に同じ
    c10_extrapolate_table_edge: bool = False
    # 2026-11-09 ProblemReport_20261109_定速の小さな揺れ 段2: true で C10 の P に渡る偏差だけを
    # f(dev) に置き換える（I・DOB は今の dev のまま）。|dev| ≤ e: f ＝ r × dev、|dev| > e:
    # f ＝ 符号 × (r × e ＋ (|dev| − e))（値が連続・外の傾きは今と同じ）。小さい偏差だけ P を弱めて
    # 定速・ゆるい坂の ± の行き来（0.8 Hz）を抑える。掛けるのは 7.5 km/h 以上（meta
    # stop_max_speed_kmh）の通常の C10 の行だけ（低速・先読み・停C・保持の場面・惰行の補助・埋め・
    # handover・停車前の踏み増し・発進の帯には掛けない）。
    # r の根拠: Ti ＝ 4τ（今の I）なら帯の中の PI の減衰 ζ ＝ r。ζ 0.5 から決める。
    # r ＝ 0 は帯の中が I だけで減衰のない揺れになるので不可。e は仮の値（符号反転のしきい値 0.3 の
    # 1/3）。効く先: 定速の揺れ・IWR。決める時期: 段3 の実機（e 0.1 と 0.2 を比べる）。
    # 既定 false ＝ 今と完全に同じ
    c10_small_dev_band: bool = False
    c10_small_dev_e_kmh: float = 0.1
    c10_small_dev_r: float = 0.5
    # 同 段4: true で P の偏差に D を足す。dev_P ＝ f(dev)（段2 off なら dev）＋ Td ×
    # （need − a_meas）。Td ＝ そのペダルの遅れ L（accel_lag_s / brake_lag_s。τ ÷ deviation_c）、
    # need ＝ FF の要る加速度、a_meas ＝ 直近 c10_d_window_s 秒の車速の直線の傾き
    # （3 点未満は D ＝ 0）。
    # 帯（段2）の f は D に掛けない。掛ける行は段2 と同じ。
    # 根拠: 位相を進めて揺れを減衰させる。Td ＝ L はデータ由来（手順2 で車ごとに測る）。窓 0.3 s は
    # 仮の値（遅れ 0.14 s・ノイズ 0.020 km/h/s。シミュレータ。他車は車速信号のノイズで決め直す）。
    # 効く先: 定速の揺れ・IWR。決める時期: 段5 の実機。既定 false ＝ 今と完全に同じ
    c10_d_term: bool = False
    c10_d_window_s: float = 0.3
    # 2026-11-10 ProblemReport_20261109 段12c: D の実測の加速度の測り方。
    # "window" ＝ 今の窓の直線の傾き、
    # "filter" ＝ CAN 車速の後退差分を時定数 c10_d_filter_s の 1 次ローパスに通した値。
    # Td ＝ c10_d_td_coef × L。既定（"window"・0.05・1.0）＝ 今と完全に同じ
    c10_d_accel_source: str = "window"
    c10_d_filter_s: float = 0.05
    c10_d_td_coef: float = 1.0
    # 2026-11-10 ProblemReport_20261109 段9: C10 の P の加速度 dev ÷ τ だけを、
    # 手順2 の定速の保持から測った局所の効きの倍率（pkl meta local_gain_accel_cruise）で割る
    # （I・DOB は今のまま ＝ P ÷ Ti を保つのと同じ。`gain_ratio` は P＋I＋DOB 全部を割るので別）。
    # "off" ＝ 今と完全に同じ／
    # "cruise" ＝ 要る加速度の大きさ ＜ c10_p_local_gain_cruise_kmhs の行（taper まで直線で戻す）／
    # "all" ＝ 7.5 km/h 以上のアクセルの C10 の行すべて。掛ける行の範囲は段2 の帯・D と同じ
    # （`_small_dev_row`）で、アクセルの行だけ（ブレーキは対象外）。yaml では "off" を引用符で書く
    # （引用符なしだと false になる）。
    # 割る量 k ＝ max(1, 倍率 × c ÷ deviation_c)。実際の τ（＝ 設計の τ ÷ 倍率）を c × L にする。
    # c ＝ 6（B1）: 倍率で全部割る（deviation_c と同じ）。c ＝ 3（B2）: 今の約 1/2（半分データ由来:
    # 今の実際の τ ≒ 6 × L ÷ 3.5 ≒ 1.7 × L を限界とみなし、限界感度法の 0.45 Ku に当てた推定）。
    # cruise_kmhs 0.3・taper_kmhs 0.6 は仮の値（IWR の内訳の定速と同じ・境目で P の強さが段に
    # ならないための戻す幅）。効く先: 定速の揺れ（約 1 Hz）・IWR。決める時期: 段11（B1 ↔ B2）・段12
    # （定速 ↔ 加速中も）の実機。表が meta に無いと倍率 1（今と同じ）。既定 off ＝ 今と完全に同じ
    c10_p_local_gain: str = "off"
    c10_p_local_gain_c: float = 6.0
    c10_p_local_gain_cruise_kmhs: float = 0.3
    c10_p_local_gain_taper_kmhs: float = 0.6
    # 2026-11-11 ProblemReport_20261109 PDCA-8-3: 高速の定速だけ C10 の P に渡す偏差を 1 次の遅れ
    # （時定数 c10_p_lag_s [秒]）に通す（I・DOB は今の偏差のまま。帯・D を掛けたあとの最終の
    # P の偏差に掛ける）。掛ける行は帯・D・段9 と同じ定速の行（`_small_dev_row`）で、アクセルの行
    # だけ・行の車速が c10_p_lag_min_kmh 以上。根拠: 約 0.6〜1 Hz の揺れの周波数を下げる狙い。
    # 値は仮（実機の揺れの周波数で決め直す）。0.0 ＝ off ＝ 今と完全に同じ
    c10_p_lag_s: float = 0.0
    c10_p_lag_min_kmh: float = 0.0
    # 2026-11-10 ProblemReport_20261109 段10c: 割る量 k の出どころ。"cruise" ＝ 今まで（段9: 倍率
    # × c ÷ deviation_c。
    # 倍率は meta local_gain_accel_cruise）／"hf" ＝ 手順2 の定速の保持の正弦波（meta
    # local_gain_accel_hf・
    # 周波数 f_hf）から、k ＝ max(1, r(v) × 10^(G/20) ÷ (deviation_c × L_accel × 2π f_hf))。
    # G（c10_p_local_gain_gm_db）は P だけのループの f_hf での大きさを下げる目標のゲイン余裕 [dB]。
    # r が無い車速は両端の値・meta が無ければ k ＝ 1。範囲・なめらかに戻す幅は段9 と同じ。既定
    # "cruise"
    c10_p_local_gain_source: str = "cruise"
    c10_p_local_gain_gm_db: float = 10.0
    # 2026-11-10 ProblemReport_20261109 PDCA-2: FF の計画のアクセル開度の「速い成分」だけを、
    # 手順2 の保持の正弦波から測った 1 Hz 付近の倍率 r（pkl meta local_gain_accel_hf。
    # c10_p_local_gain の source "hf" と同じ表）で割る。根拠: 車は速い（約 0.3 Hz 以上）小さな
    # 開度の動きに、FF の表の傾きの 2.4〜3.4 倍効く。基準の 1 秒刻みの折れ目からできる FF の
    # 細かい動きが車を踏みすぎ、車速が基準の揺れを 0.8〜0.95 Hz で 1.3〜1.5 倍に増やす。
    # ff_hf_div: "off" ＝ 今と完全に同じ／"cruise" ＝ 要る加速度の大きさが
    # c10_p_local_gain_cruise_kmhs 未満の行だけ（taper まで直線で戻す。段9 と同じ重み）／
    # "all" ＝ 全行。yaml では "off" を引用符で書く。
    # 対象はアクセルの連続区間（開度 ＞ min かつ基準 ≧ 7.5 km/h）の中だけ。ブレーキは触らない。
    # ff_hf_sigma_s: 遅い成分を取るガウスの σ [s]。1.0 は仮の値（0.3 Hz 以上をほぼ速い側に入れる）。
    # ff_hf_div_coef β: 割る量 ＝ 1 ＋ β ×（r(v) − 1）（β ＝ 1 で r そのまま）。1.0 は仮の値。
    # r が無い（meta なし）行は割る量 1。効く先: 定速・緩い加減速の 1 Hz 付近の揺れ。
    # 決める時期: 机上（PDCA-2）の後の実機比較。既定 off ＝ 今と完全に同じ
    ff_hf_div: str = "off"
    ff_hf_sigma_s: float = 1.0
    ff_hf_div_coef: float = 1.0
    # ff_hf_fast_max_pct: 割る速い成分の大きさの上限 [%]（±）。r は小さい振れの効き（手順2 の
    # 正弦波 ±0.6 %）なので、速い成分の ±この値 までだけ割る。大きな段は今のまま。仮の値
    ff_hf_fast_max_pct: float = 1.0
    # 2026-10-23 段5-6 追加 A1: true なら、dir の発進の途中（停車保持を抜けてから計画が初めて
    # アクセルを踏むまで）のブレーキを、動き出す開度（pkl meta launch_breakaway_u_pct の大きさ。
    # min からの量）で頭打ちにする（浅くする向きだけ・(ロ) の後。meta が無い／非有限なら何もしない・
    # 余裕は足さない）。根拠: UDDS 1252 s（`074912`）で計画が 9.01% で保ったが動き出す開度は 8.53%
    # で、止まっている車が動き出さなかった。既定 false ＝ 今と完全に同じ。
    # 効く先: fwd_plan.build_plan の発進の途中のブレーキ。
    # 決める時期: 実機の組（A1・A2 あり／なし）の後
    launch_midway_brake_cap: bool = False
    # 2026-10-24 段7-b: true なら、停車からの発進のブレーキを基準が動き出す時刻に合わせて離す。
    # t0 ＝ 基準が停車速度を超える最初の行、t_go ＝ t0 − ブレーキの遅れ、bk ＝ min ＋ |meta
    # launch_breakaway_u_pct|（動き出す開度）。停車が launch_short_stop_s より長いときは停車保持の
    # 開度で待ち、t_go − launch_release_lead_s に「bk ＋ launch_release_pre_pct」へ、t_go まで
    # 直線で bk へ離す（t_go までのブレーキ・惰行の行はこの値より浅くしない）。短いときは停車の
    # 区間を bk で待つ。meta が無ければ何もしない。既定 false ＝ 今と完全に同じ。
    # 効く先: fwd_plan.build_plan の発進前のブレーキの列（plan.launch_prep が離しの行）。
    # 決める時期: 段7-b の実機の組
    launch_release_ramp: bool = False
    # 離し始めを t_go の何秒前にするか（人の運転に合わせたユーザー決定 2026-10-24。正値）
    launch_release_lead_s: float = 2.0
    # 離し始めの開度を bk の何 % 上にするか（ユーザー決定。0 以上。停車保持が浅ければそれが上限）
    launch_release_pre_pct: float = 2.0
    # この秒数以下の停車は離しの途中を作らず bk で待つ（停車保持から戻すと間に合わない。
    # ユーザー決定。0 以上）
    launch_short_stop_s: float = 5.0
    # 2026-10-24 段7-c: true なら、アクセル ⇔ ブレーキの切り替えで ensure_return_gap が戻す側の
    # 最後を惰行に削って失う速度 Δv（削った行の（要る加速度 − 惰行の加速度）×周期の合計）を、
    # 削られた行の直前の同じペダルの同じ行数に均等に上乗せして解き直す（その後すき間の確保を
    # もう一度）。
    # 新しい調整値は無い。停車保持・先置きをまたぐ切り替えは対象外。既定 false ＝ 今と完全に同じ。
    # 効く先: fwd_plan.build_plan の折れ目の前の行。決める時期: 段7-c の実機の組
    switch_gap_compensate: bool = False
    # 2026-10-25 段9-b: true なら、アクセル ⇔ ブレーキの切り替えのすき間の確保
    # （ensure_return_gap）を、前（戻す側）で c 行削る・後ろ（次のペダル）で d 行遅らせる組み合わせ
    # のうち、すき間の条件を満たし損の合計（惰行にした行の |要る加速度 − 惰行の加速度|×周期の和）
    # が最小のものにする。同点は前で削る（今まで）。後ろで遅らせた分は補償しない
    # （switch_gap_compensate は前で削った分だけ）。
    # 停車保持・先置きが絡む切り替えは今までどおり。新しい調整値は無い。
    # 既定 false ＝ 今と完全に同じ。効く先: fwd_plan.ensure_return_gap。決める時期: 段9-b の実機の組
    switch_gap_min_loss: bool = False
    # 2026-10-26 段10-2: true なら、アクセル ⇔ ブレーキの切り替え（9-b と同じ対象＝停車保持・
    # 先置きが絡まないもの）のうち、切り替え先の最初の行の惰行の加速度が負のものを、ペダルの
    # 実際の位置（下の pedal_track_*）で置き直す（案 R）。山（アクセル → ブレーキ）は、車の加速度が
    # 下がる区間の真ん中が基準の頂点に来るようにアクセルを戻し始め、ブレーキはアクセルの位置が
    # min に着いた行から。谷（ブレーキ → アクセル）は、すき間を前で取る（アクセルは遅らせない）。
    # 7-c の補償は谷の前の削りだけで、Δv は戻る途中のブレーキの効きを入れて数える。
    # switch_gap_min_loss も true なら、R の対象の切り替えは R、それ以外は 9-b。
    # 新しい調整値は下の pedal_track_*（データ由来）だけ。既定 false ＝ 今と完全に同じ。
    # 効く先: fwd_plan.ensure_return_gap。決める時期: 段10 の実機の組
    switch_gap_rule: bool = False
    # 2026-10-26 段10-1: ペダルの実際の位置の動き方（案 R・案 C のときだけ効く）。データ由来:
    # 24 件の折れ目（AMA 谷 6 か所 × 2 本・US06 山 2 か所 × 6 本）の当てはめ
    # （stage10_pedal_track.py。ProblemReport_20261026 の段1）。位置は「速さの上限 ＋ 加速度の
    # 上限」で動く（短い移動は平均が遅く、長い移動は上限の速さで頭打ち）。
    # delay は指令 → 位置の遅れ。
    # 位置は 1 周期遅れて指令へ動くので、実効の遅れは 0.02 s ＋ 1 周期（約 0.07 s）。
    # effect_lag は位置 → 車の加速度に効くまでの遅れ
    pedal_track_accel_delay_s: float = 0.02  # アクセルの指令 → 位置の遅れ [s]
    pedal_track_accel_max_rate_pct_s: float = 100.0  # アクセルの速さの上限 [%/s]
    pedal_track_accel_max_accel_pct_s2: float = 2000.0  # アクセルの加速度の上限 [%/s^2]
    pedal_track_brake_delay_s: float = 0.02  # ブレーキの指令 → 位置の遅れ [s]
    pedal_track_brake_max_rate_pct_s: float = 90.0  # ブレーキの速さの上限 [%/s]
    pedal_track_brake_max_accel_pct_s2: float = 1400.0  # ブレーキの加速度の上限 [%/s^2]
    pedal_track_accel_effect_lag_s: float = 0.10  # アクセルの位置 → 車の加速度に効くまでの遅れ [s]
    pedal_track_brake_effect_lag_s: float = 0.10  # ブレーキの位置 → 車の加速度に効くまでの遅れ [s]
    # 2026-10-26 段10-3: true なら、9-b（switch_gap_min_loss）と同じ切り替え（停車保持・先置きが
    # 絡まないもの）のすき間の取り方を、「損 Σ|要る加速度 − 惰行|」の最小から「予測した最大偏差」の
    # 最小に直す（案 C）。前（戻す側）を c 行削る・後ろ（次のペダル）を d 行遅らせる組のうち、
    # 戻す側の実際の位置（pedal_track_*）が min に着く行 ≤ 次のペダルの最初の行、を満たすものを、
    # 切り替えの前後 switch_gap_peak_window_s 秒の「予測した加速度 − 基準の傾き」を積み上げた
    # 最大の大きさで比べて選ぶ（7-c の補償を入れた列で比べる）。on のときは
    # switch_gap_min_loss の値に関係なく C の比べ方を使う。
    # switch_gap_rule（案 R）と同時に true にはできない。
    # 調整値 switch_gap_peak_window_s は仮の値（kink_cmp.predicted_err の T−2〜T+2 を流用。
    # 段3 で 1.5・3.0 と選ぶ組が変わらないか確かめる）。
    # 既定 false ＝ 今と完全に同じ。効く先: fwd_plan.ensure_return_gap。決める時期: 段10 の実機の組
    switch_gap_min_peak: bool = False
    switch_gap_peak_window_s: float = 2.0
    # 2026-10-26 段11-4: true なら R の山の戻し始めを探す範囲を、固定 2 秒
    # （fwd_plan.RULE_PEAK_RANGE_S、仮の値）でなく、基準の加速度が頂点へ下がり始める行
    # （頂点の手前の最後の極大）− (戻る行数＋効くまでの遅れ) からにする。データ由来。
    # 既定 false ＝ 今と完全に同じ。効く先: R の山。決める時期: 段11-7 の実機
    switch_gap_peak_from_corner: bool = False
    # 2026-10-27 段12: true なら R の山の採点だけを変える（候補の s の選び方は同じ）。
    # 戻す前の加速中に
    # たまった予測の片寄り（実機に無い水準のずれ）を数えないよう積み上げの数え始めを遅らせ（案 Y）、
    # ペダルが効くまでの遅れを fwd_plan.PEAK_ROBUST_LAG_ROWS 行ずらした 3 通りの積み上がりの最大で
    # 選ぶ（案 X）。switch_gap_rule が true のときだけ使える。既定 false ＝ 今と完全に同じ。
    # 効く先: R の山。決める時期: 段12 の US06 実機
    switch_gap_peak_robust: bool = False
    # 2026-10-27 段12 谷: true なら R の谷の上乗せの倍率 f の決め方だけを変える。数え始めを上乗せを
    # 配る最初の行の 1 行前へ遅らせ（案 Y）、遅れを fwd_plan.PEAK_ROBUST_LAG_ROWS 行
    # ずらした 3 通りの積み上がりの最大が最小の f を、0.1 刻みで粗く見てから黄金分割で詰めて選ぶ
    # （案 X）。
    # switch_gap_rule が true のときだけ使える。既定 false ＝ 今と完全に同じ。
    # 効く先: R の谷の上乗せ。決める時期: 段12 谷の US06 実機
    switch_gap_valley_robust: bool = False
    # 2026-10-26 段11-5: true なら R が扱う踏み替え（山・谷）ごとに「R のまま」と
    # 「後ろで取る（9-最終の形: 戻す側は要る間踏み、次のペダルを戻す側の位置が min に着く行＋1 まで
    # 遅らせる）」を作り、
    # 切り替えの前後 switch_gap_peak_window_s の予測した積み上げの偏差の最大の大きさが小さい方を選ぶ
    # （同点は R）。switch_gap_rule が true のときだけ使える。既定 false ＝ 今と完全に同じ。
    # 効く先: 折れ目のすき間。決める時期: 段11-7 の実機
    switch_gap_choose: bool = False
    # 2026-10-25 段9-c: true なら、アクセルの戻しの層を学習データの範囲の中だけで使う。戻し量が
    # 表の meta accel_release_max_pct を超える点は本体の表（戻し量 0）で引き、直近 3 秒の最大 u が
    # meta accel_release_peak_max_pct（学習の戻しのあるアクセルの行の直近の最大 u の p95）を超える
    # 時刻は層を使わない。meta が無い pkl ではエラー（fwd_final add-release-peak で付ける）。
    # 新しい調整値は無い。既定 false ＝ 今と完全に同じ。効く先: fwd_plan._resolve_accel_releases。
    # 決める時期: 段9-c の実機の組
    accel_release_in_range_only: bool = False
    # 2026-10-27 段13: true なら、すき間の処理の予測（fwd_plan.predicted_accel）で、車速が
    # pkl meta stop_max_speed_kmh（無ければ 7.5）未満の行を、計画がその行で選んだ表
    # （side_accel / side_brake。発進側・停止側・それ以外は本体）で引く。
    # 根拠: 本体の表だけだと 0 km/h でブレーキ min でも惰行 −0.32 km/h/s と見て
    # クリープを知らない（予測 −0.30・実測 +0.64。発進側の表なら +0.33 で向きが合う。
    # ProblemReport_20261027 段2 の机上）。low_speed_side_rule が pedal・dir のときだけ効く
    # （legacy は側が決まらないので今まで通り）。新しい調整値は無い。
    # 既定 false ＝ 今と完全に同じ。効く先: すき間の処理（案 R・C）の予測。決める時期: 段13 の実機
    predict_low_speed_sides: bool = False
    # 2026-10-27 段13: true なら、停車からの各発進で、発進の並び（ブレーキを離す〜アクセルの
    # 立ち上がり）を 0〜fwd_plan.LAUNCH_SHIFT_MAX_ROWS 行（仮の値 8 行＝0.4 秒。0.05 秒刻み）
    # 後ろへずらした計画を作り、予測した偏差（車速を基準の動き出しの 2.0 秒前から v=0 で積む）の
    # 動き出しの 1.0 秒前〜1.5 秒後の |偏差| の最大を、効くまでの遅れ ±1 行の最悪で採点して、
    # 最小の δ を選ぶ。
    # 根拠: 強い発進 20 回すべてで車が基準より 0.25〜0.36 秒早く動き出し +0.53〜+0.78 km/h になる
    # （窓が基準の立ち上がりを先に拾い、アクセルを約 0.25 秒前に踏み、すき間でブレーキを
    # 約 0.45 秒前に min へ戻すため、クリープで先に動く。ProblemReport_20261027 段2）。
    # 予測の最大は後ろへずらすと小さくなる（1〜2 行が最良）。predict_low_speed_sides と組で使う
    # 想定（採点が低速の表で予測する）。
    # 既定 false ＝ 今と完全に同じ。効く先: 発進の計画。決める時期: 段13 の実機
    launch_shift_choose: bool = False
    # 2026-11-06 ProblemReport_20261106 段4: true なら、発進のずらし（launch_shift_choose）の δ を
    # 「効くまでの遅れ ±1 行の 3 通りの最悪」でなく「中の遅れ（ずらさない）だけ」の予測で選ぶ。
    # 根拠: 段3 の机上で予測は実機とほぼ合い（U 20 予測 +0.45・実機 +0.48）、3 通りの最悪で選ぶと
    # δ がほぼ 1 行に寄り先に出る。中の遅れで選ぶと U 20 +0.34/−0.32 の見込み
    # （遅れが 1 行ずれると −0.4〜−0.7 の恐れ）。launch_shift_choose が true のときだけ使える。
    # 効く先: 帯の無い停車からの発進の δ。決める時期: 段6 の実機。既定 false ＝ 今と完全に同じ
    launch_shift_center_lag: bool = False
    # 2026-10-31 発進のすき間（案 A。ProblemReport_20261031_発進でブレーキを離すのが早い 段1）:
    # true なら、停車からの発進のブレーキ → アクセルの踏み替えだけ、すき間（両ペダルの指令が min の
    # 行）を ReturnTime.gap_rows から 2 行（戻る時間の余裕 1 周期＋アクセルが動くまでの 1 行。
    # 形の定数）減らす。アクセルの時刻は変えず、ブレーキを離す時刻が 2 行遅くなる。
    # launch_release_ramp が必要（発進の行の印 launch_prep をそこで作る）。
    # 根拠: 発進の踏み替え 74 回でブレーキが min に着いてからアクセルが動くまで 0.15 s 空いていた
    # （UDDS `202357` ほか）。効く先: 発進でブレーキを離す時刻（fwd_plan.ensure_return_gap）。
    # 決める時期: 段2 の実機。既定 false ＝ 今と完全に同じ
    launch_gap_tight: bool = False
    # 2026-10-31 発進のブレーキの帯（案 B。ProblemReport_20261031_発進でブレーキを離すのが早い
    # 段3）:
    # true なら、停車からの発進で基準の傾きがクリープの曲線（feedforward.creep_accel_*）より下の間
    # （L 先の基準の傾き ≦ クリープの加速度。基準 < creep_speed_kmh）だけ、アクセルを使わず、
    # ブレーキを
    # 保持の上り（hold_lead_in）と同じ FF（保持の開度 − 傾き ÷ c）＋保持の場面の PI で動かす。
    # 傾きが曲線を上回る手前で今の踏み替え（すき間は ensure_return_gap。戻す深さが浅いので
    # 短くなる）。
    # 長さが「戻る時間（その区間の FF の開度）＋ブレーキの遅れ」より短い発進、上り・保持の区間と
    # 重なる発進は対象外。launch_release_ramp・hold_pi_enabled・hold_ff_enabled と
    # feedforward.creep_accel_*、pkl の meta hold_opening・hold_pi が要る（無ければ ConfigError）。
    # 根拠: UDDS 1251 s（基準の傾き 1.6）はブレーキだけの発進で最大 +0.09〜+0.33、同じ傾きの
    # 346 s は min へ離して +0.34〜+0.55（`193513`〜`202357`）。効く先: 弱い発進（UDDS 346・510・
    # 1052・1100・1196 s、US06 500・567 s）の最大偏差。決める時期: 段4 の実機。
    # 既定 false ＝ 今と完全に同じ。ログ: hold_scene ＝ 3
    launch_brake_band: bool = False
    # 2026-10-28 ProblemReport_20261027 段14 L1: true なら、すき間の処理・発進のずらしの予測
    # （fwd_plan.predicted_accel）で、両ペダルが min（位置 − min ≦ 0）かつ車速が
    # feedforward.creep_accel_speeds_kmh の最後（5.0 km/h）未満の行の加速度を、手順2 が測った
    # クリープの曲線 np.interp(v, creep_accel_speeds_kmh, creep_accel_kmhs) にする
    # （0.5 km/h 未満は先頭の値）。
    # 根拠: 発進側の表は 0 km/h・両ペダル min で +1.51 km/h/s と言うが、実測のクリープは
    # 約 2.2 km/h/s。表のままだと「早く動き出しすぎ」を小さく見て δ が小さく選ばれる
    # （US06 500 s で δ=0、実測 +0.84）。
    # predict_low_speed_sides が true のときだけ使える。新しい調整値は無い（曲線は手順2 の測定値）。
    # 既定 false ＝ 今と完全に同じ。効く先: 予測（案 R・C・発進のずらし）。決める時期: 段14 の実機
    predict_creep_curve: bool = False
    # 2026-10-23 段6 C: true なら、dir の発進の途中の行（停車保持は除く）で、FB の上乗せ（C10 の P・
    # DOB・惰行の補助の合計）がブレーキを FF の開度より深くする向きのとき 0 にする（浅くする向き・
    # アクセル側は触らない。最終のブレーキ開度 ≤ FF のブレーキ開度）。
    # legacy の表の引き方では何もしない。
    # 根拠: 段5-6 の (ロ)「発進の途中はブレーキを踏み増さない」を FB にも適用（ユーザー決定）。
    # FF の (ロ)・A1 で止まっている車を動かしても、FB がブレーキを足すと再び止める恐れ。
    # 既定 false ＝ 今と完全に同じ。効く先: mode_drive の最終指令の組み立て（発進の途中の行）。
    # 段6 で試して採否を決める（既定 off）。
    launch_midway_fb_no_deeper: bool = False
    # 2026-10-23 段5-6 追加 A2: true なら、発進側の表を引くとき（accel・invert の launch=True。
    # P・DOB の予測を含む）、車速が 0.5 km/h 以下で、ブレーキが動き出す開度より深いとき、
    # 加速度を min(表の値, 0)（invert は開度を動き出す開度で頭打ち）にする。pkl は作り直さず、
    # 引くときに掛ける。根拠: 発進側の表の 0〜1 km/h の行が 9.01% でも +0.16 km/h/s と言い、
    # 動き出す開度と食い違う（UDDS 1252 s `074912`）。既定 false ＝ 今と完全に同じ。
    # 効く先: ForwardTable.accel・invert（launch=True）。決める時期: 同上
    launch_table_breakaway_floor: bool = False
    # 2026-10-24 段8-a: true なら、発進前のブレーキを離す行・短い停車の bk の行（plan.launch_prep。
    # launch_release_ramp が必要）で、実車速が 0.05 km/h を超えて動いたら、その周期の FF で離しを
    # 止め、深くする向きだけの積分 I（I += Ki × 車速 × dt。0.05 km/h 以下なら足さず待つ）を足す。
    # Ki ＝ 1 ÷ (τ² × k)。τ ＝ deviation_c × brake_lag_s（P と同じ）、k ＝ A2 なしの発進側の表の
    # 最も低い車速の行で bk 前後のクリープの傾き [km/h/s ÷ %]（走行前に表から計算して表示）。
    # 基準が動き出した後は「止めた開度 ＋ I − bk」を、発進の途中のブレーキの行に足し、計画の
    # ブレーキが min に戻ったらやめる。発進ごとに 0 に戻す。k ≦ 0 なら働かない。
    # 根拠: 基準 0 のまま車が動き出した所で、離しが進んで待つ値が浅くなり続ける。
    # 既定 false ＝ 今と完全に同じ。ログ: launch_hold_pct。効く先: mode_drive の最終指令
    launch_move_hold: bool = False
    # 2026-10-24 段8-b: true なら P（deviation_offset_detail）と惰行の補助の表の引き直しだけ、
    # A2（動き出す開度の頭打ち）を外した表を使う（動き出した後に A2 が FB の予測を 0 に潰さない）。
    # FF の計画は今のまま A2 あり。既定 false ＝ 今と完全に同じ。効く先: mode_drive の FB の表
    fb_no_breakaway_floor: bool = False
    # 2026-10-27 段3 P3: true なら、元の基準（ぼかす前）が停車速度（ff_model.STOP_SPEED_KMH）
    # 以下の行で、FB の上乗せ（P・DOB・惰行の補助の合計）がブレーキを FF より深くする向き
    # のとき 0 にする（浅くする向きは通す）。launch_hold（段8-a）の I と、P が働かない
    # 停車保持の行は変わらない。
    # 根拠: UDDS 1250.95 s（`165424`）で、基準がまだ 0 なのに車が +0.17 km/h 動き、
    # launch_prep が切れた次の行（flag 穴埋め）で P が −9.6%（ブレーキ 8.8→18.8%）を出して
    # 車を止め、離した。既定 false ＝ 今と完全に同じ。
    # 効く先: 基準 0 の行の最終指令。決める時期: 段3 の実機
    fb_no_deeper_at_ref_zero: bool = False
    # 2026-10-27 段6 P1: true なら、車速が meta の stop_max_speed_kmh（無ければ 7.5）未満で、
    # FF がブレーキの行（ff_effort < 0）かつ FF のブレーキ開度が min 以上・停車保持未満の行で、
    # C10 の P（停C の τ 短縮後を含む）の上乗せの大きさ |delta| を cap ＝ meta の
    # launch_u_step_pct に抑える（meta に無ければ働かない）。
    # cap の根拠: 手順2 が動き出す開度を探した刻み。この幅より細かい所では車の応答が
    # 「止まる／動く」に切り替わる（半分データ由来）。
    # 背景: 動き出す開度（≈8.57%）の付近では 0.5% で「止まる／クリープ」が入れ替わり、
    # P が ±0.4〜1% を 0.7 s 周期で往復（UDDS 1251 s）、停止直前に停C の τ が 0.2 s まで縮んで
    # P がブレーキを 5.4% まで離しクリープで再加速（AMA 75 s・WLTP 386 s・986 s）。
    # 既定 false ＝ 今と完全に同じ。効く先: 低速のブレーキの行の P。決める時期: 段6 の実機
    fb_breakaway_band_cap: bool = False
    # 2026-10-27 段7 P2（停止側）: true なら、停C の区間の行（stop_end.tau_s が None でない行）で、
    # 最終のブレーキ指令（FF＋FB 後・片足ルール・安全網の前）を前の周期のブレーキ指令より
    # 浅くしない（踏み増すだけ）。区間を抜けたら（τ が None・停車保持・アクセルの行）解除。
    # 発進側は launch_midway_fb_no_deeper を使う。
    # 根拠: 停止の最後でブレーキを離す・踏むを繰り返し、止まりかけてまた進む（停止 40 回中 13 回）。
    # 人は止まる前は踏み増すだけ。既定 false ＝ 今と完全に同じ。
    # 効く先: C15 の停止まぎわ。決める時期: 段7 の実機
    stop_end_brake_monotone: bool = False
    # 2026-10-30 ProblemReport_20261030 段4: true なら、保持の場面（元の基準の t〜t＋L の傾きの
    # 大きさが
    # learning.ramp_cruise_band_g × 9.80665 × 3.6 km/h/s 以下、かつ 停車速度 < 基準 <
    # feedforward.creep_speed_kmh。L ＝ brake_lag_s）の周期で、C10 の P・DOB の上乗せ・惰行の補助・
    # midway/ref0 の切り取り・launch_move_hold の足しを止め、開度の単位の PI
    # （上乗せ ＝ Kp·偏差 ＋ I。偏差 ＝ ぼかした基準 − 実車速。Kp・Ki は pkl の
    # meta["hold_pi"]）に替える。
    # 最終の指令はブレーキの [min, 停車保持] に収め、はみ出す向きの積分は進めない。
    # 場面に入る周期で I ＝ 0、出たら捨てる。meta["hold_pi"] が無ければ走行前に ConfigError。
    # 根拠: UDDS 1251〜1256 s（基準 1.6 km/h 一定）で P と DOB の上乗せが車速の谷で跳ね、ブレーキが
    # 0.5 s 周期で往復（`073644`）。Kp・Ki は BRAKE_SEARCH の 1 次遅れ当てはめから IMC で決めた値
    # （データ由来。hold_pi.py）。既定 false ＝ 今と完全に同じ。
    # 効く先: 保持の場面の最終指令。ログ: hold_scene・hold_pi_effort_pct。
    # 決める時期: 段5 の UDDS 実機
    hold_pi_enabled: bool = False
    # 2026-10-30 段7: true なら、保持の場面の FF を meta["hold_opening"] の点（保てた点＋両端）の
    # 基準車速での線形補間に置き換える（計画の列は変えず実行時に置き換え。ログの FF 列にもこの値）。
    # meta が無ければ今の FF のまま（走行前に表示）。hold_pi_enabled が false なら場面の判定自体が
    # 無いので何も起きない。根拠: 保持に要る開度は手順13 の実測（データ由来）。
    # 既定 false ＝ 今と完全に同じ。効く先: 保持の場面の FF。決める時期: 段7 の実機
    hold_ff_enabled: bool = False
    # 2026-10-30 段8: 保持の FF のブレーキ開度に足す量 [%]（正 ＝ ブレーキを深く）。FB の頑丈さを
    # 確かめるためだけの値（±0.3 を仮値。段8 の実機）。hold_ff_enabled のときだけ効く。
    # 既定 0 ＝ 今と完全に同じ。効く先: 保持の場面の FF。決める時期: 段8 の実機の後
    hold_ff_offset_pct: float = 0.0
    # 2026-10-30 ProblemReport_20261030 段7: 保持の場面の PI の積分の不感帯 [km/h]。
    # |偏差| ≤ この値の周期は積分を進めない（P の項はそのまま）。
    # 根拠: 合成パターン `071258` で車速は 1.49〜1.50 km/h の段に落ち着き（偏差 +0.10〜+0.11）、
    # その間も積分がブレーキを約 3.4 s ごとに 1 刻み（0.011%）浅くし、
    # 5 回の跳ね上がり（1.50 → 約 3 km/h）のうち 4 回がその直後だった。
    # 0.15 は 1.49〜1.50 の段を含む値（ユーザー決定。この車の段の位置に合わせた値で、
    # 他車では 0.1〜0.15 の許容の目安として扱う）。
    # 既定 0 ＝ 不感帯なし（今と同じ）。効く先: 保持の場面の積分だけ（手順13 は 0 のまま）。
    # 決める時期: 段7 の合成パターンの再走・段9
    hold_pi_deadband_kmh: float = 0.0
    # 2026-10-30 段11（案 A）: true なら、保持の区間の直前で基準が停車速度〜クリープ車速の中にあり
    # 保持の車速へ単調に向かう行（上り）も保持の場面にする。上りの FF ＝ 保持の開度（L 先の基準）
    # − L 先の基準の傾き ÷ c（c ＝ meta hold_pi の K ÷ T）。hold_pi_enabled・hold_ff_enabled と
    # meta hold_opening が要る。既定 false ＝ 今と完全に同じ。ログ: hold_scene ＝ 2
    hold_lead_in_enabled: bool = False
    # 2026-10-30 段13（案 B）: true なら、保持の場面（上りも含む）の PI の P の偏差を
    # 「Tp 秒先の基準 −（今の車速 ＋ 実測の加速度 × Tp）」にする
    # （Tp ＝ L ＋ 窓 ÷ 2、L は meta hold_pi、窓は decel_stop.slope_window_s）。
    # 実測の加速度は直近 decel_stop.slope_window_s の CAN 車速の最小二乗の傾き
    # （G ランプの定速の保持と同じ測り方）で、
    # ±ramp_cruise_band_g の帯の中は 0（段に止まっている）。積分は今の偏差のまま（不感帯も同じ）。
    # hold_pi_enabled が要る。既定 false ＝ 今と完全に同じ。ログ: hold_accel_kmhs・hold_pred_dev_kmh
    hold_accel_pred_enabled: bool = False
    # 2026-11-03 ProblemReport_20261103 段1（案③）: true なら、基準が低速（meta hold_pi の c を
    # 測った車速 V_top 未満）でブレーキの行（停車保持の行・保持の場面を除く）の FF を、
    # 範囲に入った最初の周期の実開度 u0・実車の加速度 a0 を起点に、
    # u0 −（L 先の基準の加速度 − a0）÷ c に替える
    # （計画の表の答えを使わない。FB の C10・DOB・停C はそのまま上に足す）。
    # c ＝ meta hold_pi の K ÷ T、L ＝ ブレーキの遅れ。hold_pi_enabled が要る。
    # 既定 false ＝ 今と完全に同じ。
    # ログ: keep_active・keep_anchor_pct・keep_anchor_accel_kmhs・keep_ff_pct
    low_speed_keep_enabled: bool = False
    # true なら発進のブレーキの帯（hold_scene ＝ 3）の FF も ③ に替える（段4）。
    # 起点は車が停車速度を超えた最初の周期。low_speed_keep_enabled が要る。既定 false
    low_speed_keep_band: bool = False
    # 起点の実開度・加速度を平均する窓 [s]。仮の値（根拠なし。11-02 の机上で使った窓）。
    # 効く先: 起点のばらつき（短い）と停車の手前に間に合うか（長い）。決める時期: 段3 の実機
    low_speed_keep_window_s: float = 0.3
    # 2026-11-03 ProblemReport_20261103_停車前の這う基準 段1: true なら、L（ブレーキの遅れ）先の基準
    # （停車判定の基準）が stop_tail_kmh 未満になった行から、その停車の最初の停車保持の行の手前まで
    # 止まったものとして停車の長さで決まる開度へ直線で踏み増す（停車が launch_short_stop_s より
    # 長ければ stop_brake_opening_pct・以下なら bk（min ＋ 動き出す開度）。
    # 計画の方が深い行はそのまま・アクセル/惰行の行もブレーキ＋FB あり）。区間の C10 の上乗せは
    # ブレーキを深くする向きだけ残す。launch_release_ramp が要る（bk・停車の長さの判定を共有）。
    # 既定 false ＝ 今と完全に同じ。ログ: stop_tail_active
    stop_tail_ramp_enabled: bool = False
    # 「這う基準」のしきい値 [km/h]。根拠: 手順3 の KPI の偏差の幅 0.5 km/h（基準がこれ未満なら
    # 偏差の幅の中で止まっているのと同じ。車に依存しない）。効く先: 区間の始まり（小さいと遅い）
    stop_tail_kmh: float = 0.5
    # 2026-11-04 ProblemReport_20261103_停車前の這う基準 段5: true なら、停車へ向かう所で L 先の基準
    # （停車判定の基準）が stop_approach_no_release_kmh 以下になった行から、その停車の最初の
    # 停車保持の行の手前まで、ブレーキを戻さない。計画では FF のブレーキを前の行より浅くしない
    # （アクセル・
    # 惰行の行もブレーキにする）。走行中は FB・DOB などを足した最終のブレーキ指令を前の周期より
    # 浅くしない（区間の最初の周期は前の値を使わない）。戻してよいのは (実車速 − 基準) が
    # −stop_approach_release_dev_kmh より遅すぎで、かつ実車速が停車速度より上のときだけ。
    # 踏み増し（stop_tail）の前に掛かる。stop_tail_ramp_enabled が要る（停車の切り方を共有）。
    # 既定 false ＝ 今と完全に同じ。ログ: stop_keep_active・stop_keep_held
    stop_approach_no_release: bool = False
    # 戻しを止め始める L 先の基準の車速 [km/h]。根拠: ユーザー決定（W 386 の戻しが基準 1.1 km/h で
    # 始まる。2026-11-04）。stop_tail_kmh 以上。効く先: 区間の始まり（大きいと早い）。
    # 決める時期: 段7 の実機
    stop_approach_no_release_kmh: float = 1.0
    # 遅すぎで戻してよい境目 [km/h]。根拠: 手順3 の KPI の偏差の幅 0.5（車に依存しない）。
    # 効く先: これより遅く動いているときだけブレーキを戻せる。変えない
    stop_approach_release_dev_kmh: float = 0.5
    # 2026-11-04 ProblemReport_20261103_停車前の這う基準 段9: true なら、戻し禁止を「要る減速度
    # （基準の減速度）が、L 先の基準の車速でのクリープの加速度より弱い行」だけにする（強い行は
    # 計画のまま）。クリープの加速度は feedforward.creep_accel_*（手順2 が自動保存する車ごとの値）。
    # 根拠: U 957 型（速い減速）で戻し禁止が深い開度を保ったまま早止まりしたため。
    # stop_approach_no_release が要る。既定 false ＝ 段5 と同じ。決める時期: 段11 の実機
    stop_approach_creep_gate: bool = False
    # 2026-11-05 ProblemReport_20261103_停車前の這う基準 段15: true なら、戻し禁止の区間の中で
    # 「遅すぎのとき少しずつ戻す」。L 先の偏差の見込み（偏差 ＋ 偏差の傾き × L）が
    # −stop_approach_release_dev_kmh より遅すぎで、傾きが負、動いているとき、前の周期の指令から
    # 「−傾き ÷ 戻す側の効き（pkl meta stop_release_gain_kmhs_pct）」だけ 1 回戻し、L ＋ 0.1 s
    # 待つ（その間は指令を保つ）。待ちの後は今の保持。今の「戻してよい周期は計画の FF ＋ FB へ
    # 飛ぶ」は使わない。stop_approach_no_release が要る。pkl の meta に効きが無ければ
    # 走る前に止める。
    # 既定 false ＝ 今と完全に同じ。ログ: stop_keep_held 3（戻した）・4（待ち）
    stop_approach_step_release: bool = False
    # 2026-11-06 ProblemReport_20261106_発進で速すぎでもブレーキを戻す 段1→段8: true なら、発進の
    # ブレーキの帯（launch_brake_band。hold_scene 3）の中の保持の PI を使わず、「FF からの上乗せ
    # （＝ 出す開度 − FF）」を L 先の偏差の見込み（偏差 ＋ 偏差の傾き × L）で増やす・保つ・減らす
    # （launch_band_step.py）。出す開度 ＝ FF ＋ 上乗せ（min〜動き出す開度に収める。FF が動けば
    # 出す開度も同じだけ動く）。上乗せは帯の最初の周期で 0。見込み > +0.3 かつ傾き > 0 → 傾き ÷ 効き
    # だけ増やして待つ（上限で増えなければ保つ）・0 〜 +0.3 → 保つ・≤ 0 かつ傾き < 0 → 0 まで同じ量
    # だけ減らして待つ・< −0.3 かつ傾き < 0 → 0 より下（FF より浅く）へも減らして待つ。FF が上限
    # より深いときは FF をそのまま出す。帯の終わりの延長は無い（帯の直後は計画のまま）。
    # 根拠: 段6 実機で開度そのものを保つ形は遅すぎが増えた（−0.53〜−3.39 km/h。FF の先読みを
    # 止めていた）。上乗せにすると FF の先読みが通る（ユーザー決定 2026-11-06）。効きは停止側と同じ
    # pkl meta stop_release_gain_kmhs_pct。launch_brake_band・hold_pi_enabled が要る。pkl の meta に
    # 効き・動き出す開度が無ければ走る前に止める。既定 false ＝ 今と完全に同じ。
    # 2026-11-06 段12: 見込み > +0.3 の間だけは上乗せでなく開度そのもの（出す開度 ＝ max(前の周期の
    # 出す開度, FF)）を保つ（FF が下がっても浅くしない。傾き > 0 なら増やす。見込みが +0.3 以下に
    # 戻った周期は FF ＋（前の出す開度 − 前の FF）で段差なし）。根拠: 段10 実機 W 137 s で偏差 +0.37
    # でも上乗せを保つだけで 8.88 → 8.52% と下がり最大 +0.41（ユーザー指摘・決定 2026-11-06）。
    # ログ: launch_step_code（印 1〜5）
    launch_band_step_fb: bool = False
    # 2026-11-07 ProblemReport_20261106_発進で速すぎでもブレーキを戻す 段16（型 A。ユーザー決定
    # 2026-11-07）: true なら、帯のある発進ごとに「その場で動き出す開度」を測る。基準が停車速度以下
    # のまま CAN 車速が 0.01 km/h（launch_band_step.LAUNCH_OBS_MOVE_KMH）を超えた最初の周期の、前の
    # 周期のブレーキ実開度を u_obs とする（測れなければ今のまま）。
    # 2026-11-08 段20（ユーザー決定）で意味を直した: 測れた u_obs は帯の中の踏み増しの上限にだけ使う
    # （上限 ＝ u_obs。pkl の値との深い方にはしない）。測った開度までブレーキを深くはしない
    # （発進前の離しの行の床・帯の最初の周期の持ち上げは廃止。段18 実機で US06 48 が止まり直し・
    # U 346 が遅すぎになった原因だった）。launch_release_ramp・launch_band_step_fb が要る。
    # ログ: launch_obs_pct。既定 false ＝ 今と完全に同じ。決める時期: 段22 の実機（3 モード）
    launch_breakaway_observed: bool = False
    # 2026-11-07 同 段16（B-2。ユーザー決定 2026-11-07）: true なら、帯の発進にも発進のずらしの δ
    # （0〜8 行）を使う。帯の終わりの行から後ろ（アクセルを含む並び）だけを δ 行後ろへ移し、
    # 帯の最後のブレーキの値で埋めて帯を伸ばす（帯の始まりは動かさない）。予測は帯の終わりの行から
    # 車速 ＝ 基準で積む。launch_shift_choose・launch_brake_band が要る。実行中の帯の区間も δ 行
    # 伸ばす。既定 false ＝ 今と完全に同じ（帯の発進は δ ＝ 0）。決める時期: 段18 の実機
    launch_band_shift: bool = False
    # 2026-11-08 同 段20（B-1。ユーザー決定 2026-11-08）: true なら、帯の終わりでブレーキを
    # min へ離す時刻を、計画のアクセルまでの空きの分だけ遅くする（アクセルは遅らせない）。
    # 帯の発進ごとに、
    # 帯の終わりから実開度が min ＋ 0.05% 以下になるまでの周期数 R を走行中に測り（最大 R_max）、
    # 帯の最後の周期で、帯の終わりから計画のアクセルの最初の行までの周期数 G を数えて
    # s ＝ max(G − (R_max ＋ 1), 0) 周期だけ実行中の帯の区間を伸ばす（伸ばした周期の FF は元の
    # 最後の周期の値・帯の FB の規則はそのまま）。最初の帯の発進（まだ R が無い）は s ＝ 0。
    # ログ: band_late_rows。launch_brake_band・launch_band_step_fb が要る。既定 false ＝ 今と
    # 完全に同じ。決める時期: 段22 の実機
    launch_band_late_release: bool = False
    # 2026-11-08 ProblemReport_20261108 段1: true なら C10 の行（FF がアクセルまたはブレーキの行）の
    # 開度を、車速ごとの遊びの端（表の効き始め − preposition_margin_pct）より浅くしない。
    # 減速の場面で C10 の P が遊びを飛び越えて min まで戻る往復を止める（遊びの中では min でも
    # 減速は同じ）。FF そのものが下限より浅い行は触らない。ブレーキは 7.5 km/h 未満・保持の場面・
    # 発進のブレーキの帯・停車前の踏み増し・停C の行には掛けない。
    # 効き始めは表から「|加速度(v, u) − 加速度(v, 0)| が play_floor_rise_kmhs を超える最小の |u|」
    # （求まらなければ pkl の accel_onset_u_pct / brake_onset_u_pct）。
    # play_floor_rise_kmhs 0.05: 仮の値（11-06・11-07 の 19 本で min 付近の加速度のばらつき ±0.01 の
    # 5 倍。半分データ由来。車が変わったら決め直し）。効く先: 下限の位置（小さいほど浅い）。
    # 決める時期: 段5 の実機の結果で見直す。
    # ログ: play_floor_pct・play_floor_active。既定 false ＝ 今と完全に同じ
    c10_play_floor: bool = False
    play_floor_rise_kmhs: float = 0.05
    # 同 段2: true なら C12（惰行の補助）の入る・離すを作り変える。入る判断は先読みの偏差
    # p ＝ 偏差 ＋ 偏差の傾き × Tp が coast_on_kmh 以上
    # （Tp ＝ ペダルの遅れ ＋ decel_stop.slope_window_s ÷ 2）。
    # 入ったら惰行の区間の終わりまで保ち、離すのは (a) 次の反対のペダルまで戻る時間しかない・
    # (b) 下限にいて p が反対向きに coast_off_kmh を超えた、のどちらかだけ。入っている間の開度は
    # 「FF ＝ 表から要る加速度で引いた開度」に C10 の P・DOB・I と下限を掛けたもの（I は
    # c10_integral_coast_assist に関係なく貯める）。区間の終わりで次がアクセルの行なら I を
    # 捨てずに続ける。
    # coast_hold_coef は使わない。C10・C11・C12 の候補と c10_integral_accel/brake が要る
    # （I が無いペダルは I なしで動く）。ログ: coast_handover・coast_pred_dev_kmh。
    # 既定 false ＝ 今と完全に同じ
    coast_assist_handover: bool = False
    # 同 段3: true なら coast_assist_handover の行の P に使う偏差を先読みの偏差 p にする
    # （I・DOB は今の偏差のまま。保持の場面の段13・停C の段3 と同じ扱い）。
    # coast_assist_handover が要る。実機で on/off を比べて決める（ユーザー決定: ダメなら使わない）。
    # 既定 false ＝ P は今の偏差のまま
    coast_assist_pred_p: bool = False
    # 2026-11-09 ProblemReport_20261108 段6a: true なら handover のアクセルに下限を渡さない
    # （表を直接引いた答えが効き始めより浅ければ min。惰行の行で回生を切らない）。
    # coast_assist_handover が要る。既定 false ＝ 今と完全に同じ
    coast_assist_accel_no_floor: bool = False
    # 同 段6a: true なら handover のブレーキで、p_brake ＞ coast_off_kmh（遅れの見込み）の間は合計
    # （P・DOB・I）を下限までに切り（I はその向きへ貯めない）、(b) で min へ離さず下限で待ち、
    # p_accel ≥ coast_on_kmh になったら離してアクセルへ替える。coast_assist_handover が要る
    # （下限は handover が持つ）。既定 false ＝ 今と完全に同じ
    coast_assist_brake_wait_floor: bool = False
    # 2026-11-09 同 段6e: true なら handover のアクセルで、出す開度（P・DOB・I の合計）が効き始め
    # （min ＋ その車速での表の効き始め。余白を引かない）より浅いとき min にする（遊びの中で
    # 効き始めの手前へ半端に踏まない）。いったん min にしたら答えが効き始め ＋
    # coast_assist_accel_unpark_pct 以上になるまで min のまま。coast_assist_accel_no_floor が要る。
    # 既定 false ＝ 今と完全に同じ
    coast_assist_accel_no_play: bool = False
    # 同 段6e: coast_assist_accel_no_play で min に置いたあと戻す幅 [%]（効き始めに足す）。
    # 仮の値（下限の余白 preposition_margin_pct と同じ幅）。効き始めの上下で毎周期 min と
    # 行き来するのを止める。決める時期: 段6h
    coast_assist_accel_unpark_pct: float = 0.5
    # 同 段6e: true なら coast_fill_same_pedal の埋めの行のブレーキも、p_brake ＞ coast_off_kmh
    # （遅れの見込み）の間は合計（P・DOB・I）を下限までに切る（I はその向きへ貯めない）。
    # coast_fill_same_pedal と coast_assist_handover（p_brake を出す）が要る。
    # 既定 false ＝ 今と完全に同じ
    coast_fill_brake_wait_floor: bool = False


@dataclass
class FelSection:
    """フィードバック誤差学習 FEL（2026-10-19 段2s-2）。fel.py が補正表を作り、走行で f + c を引く。

    2026-10-19 段2s-2b: 学習用パターン（fel_pattern.py）の設定もこのセクションに置く。
    すべて全車共通の仮値。何に効くか＝補正表のマスの埋まり方、決める時期＝2s-3 の実機の手順2 の
    後の「埋まり方」の表示を見てから。
    """

    # 補正表を使うか（false または pkl に補正表なしなら今と完全に同じ）
    enabled: bool = False
    # 補正の作り方: "cell"（マスの平均）か "nn"（小さなニューラルネット）
    method: str = "cell"
    # 補正の上限 ±[km/h/s]
    c_max_kmhs: float = 0.5
    # cell で補正を出すマスの最小秒数 [s]
    min_cell_s: float = 2.0
    # マスの車速の境界 [km/h]（昇順）
    speed_edges_kmh: list[float] = field(
        default_factory=lambda: [
            0.3, 2.5, 5.0, 7.5, 10.0, 15.0, 20.0, 30.0, 40.0, 50.0, 60.0, 80.0, 100.0, 140.0,
        ]
    )
    # マスの u の幅 [%]
    accel_u_bin_pct: float = 1.0
    brake_u_bin_pct: float = 0.5
    # ── 学習用パターン（fel_pattern.py。2026-10-19 段2s-2b） ──
    stop_hold_s: float = 5.0  # 頭とトリップの間の停車 [s]
    ease_start_kmh: float = 15.0  # 停車前の形 B で G を緩め始める車速／減速の G を数える下限 [km/h]
    stop_end_window_s: float = 3.0  # 停車前の G（g_end）を数える、各停車の直前の窓 [s]
    low_trip_max_kmh: float = 60.0  # 低速の短い走りに使うトリップの最高車速の上限 [km/h]
    low_trip_count: int = 8  # 低速の短い走りの本数
    cruise_s: float = 5.0  # 各段の定速 [s]
    mid_step_kmh: float = 15.0  # 中速の車速変化の幅 ±[km/h]
    mid_round_trips: int = 3  # 中速の車速変化の往復回数
    mid_speed_min_kmh: float = 20.0  # 中速の上の車速（中央値）を数える下限 [km/h]
    high_speed_quantile: float = 0.9  # 高速の上の車速＝走っている間の基準車速のこの分位
    high_coast_s: float = 6.0  # 高速の惰行 [s]
    half_g_s: float = 3.0  # 形 C で G を半分にしている時間 [s]
    coast_s: float = 4.0  # 形 D の惰行 [s]
    accel_min_g: float = 0.02  # 加速の G の標本に入れる下限 [G]
    pattern_dt_s: float = 0.1  # 学習用パターンの基準車速の刻み [s]


@dataclass
class ResearchConfig:
    """`config_testVehicle.yaml` 全体。`source_path` は読み込み元（保存先）。"""

    source_path: Path = DEFAULT_CONFIG_PATH
    vehicle: VehicleSection = field(default_factory=VehicleSection)
    feedforward: FeedforwardSection = field(default_factory=FeedforwardSection)
    features: FeaturesSection = field(default_factory=FeaturesSection)
    forward_map: ForwardMapSection = field(default_factory=ForwardMapSection)
    fel: FelSection = field(default_factory=FelSection)
    pid: PidSection = field(default_factory=PidSection)
    arbiter: ArbiterSection = field(default_factory=ArbiterSection)
    control: ControlSection = field(default_factory=ControlSection)
    modes: ModesSection = field(default_factory=ModesSection)
    mode_drive: ModeDriveSection = field(default_factory=ModeDriveSection)
    excite: ExciteSection = field(default_factory=ExciteSection)
    tuning: TuningSection = field(default_factory=TuningSection)
    learning: LearningSection = field(default_factory=LearningSection)
    pedal_search: PedalSearchSection = field(default_factory=PedalSearchSection)
    decel_stop: DecelStopSection = field(default_factory=DecelStopSection)
    kpi: KpiSection = field(default_factory=KpiSection)
    checks: ChecksSection = field(default_factory=ChecksSection)
    buttons: ButtonsSection = field(default_factory=ButtonsSection)
    output: OutputSection = field(default_factory=OutputSection)
    hardware: HardwareSection = field(default_factory=HardwareSection)

    @property
    def stop_brake_opening_pct(self) -> float:
        """停車保持ブレーキの絶対開度 [%]（2026-10-08 段2l-7）。

        yaml は min からの量（feedforward.stop_brake_offset_pct）で持ち、ここで
        `min_brake_opening_pct ＋ 量`（max_brake_opening_pct で頭打ち）に戻す。
        FeedforwardParams.stop_brake_opening_pct 以降の内部は絶対開度のまま。
        """
        return min(
            self.vehicle.min_brake_opening_pct + self.feedforward.stop_brake_offset_pct,
            self.vehicle.max_brake_opening_pct,
        )

    @property
    def results_path(self) -> Path:
        return Path(self.output.results_dir)

    def save(self, updates: dict[str, Any]) -> list[str]:
        """ドット区切りキー → 値の辞書を、コメントを保ったまま書き戻す。

        Returns:
            実際に書き換えた行の説明（`"pid.kp: 0.0 -> 4.76"` 形式）。
        """
        return update_yaml_values(self.source_path, updates)


# YAML のトップレベルキー → セクション dataclass。`from __future__ import annotations`
# により `fields()` の型は文字列になるため、ここで明示的に対応づける。
_SECTION_TYPES: dict[str, type] = {
    "vehicle": VehicleSection,
    "feedforward": FeedforwardSection,
    "features": FeaturesSection,
    "forward_map": ForwardMapSection,
    "fel": FelSection,
    "pid": PidSection,
    "arbiter": ArbiterSection,
    "control": ControlSection,
    "modes": ModesSection,
    "mode_drive": ModeDriveSection,
    "excite": ExciteSection,
    "tuning": TuningSection,
    "learning": LearningSection,
    "pedal_search": PedalSearchSection,
    "decel_stop": DecelStopSection,
    "kpi": KpiSection,
    "checks": ChecksSection,
    "buttons": ButtonsSection,
    "output": OutputSection,
    "hardware": HardwareSection,
}
assert _SECTION_TYPES.keys() == {
    f.name for f in fields(ResearchConfig) if f.name != "source_path"
}, "_SECTION_TYPES と ResearchConfig のフィールドが不一致"


# ─────────────────────────────────────────────────────────────────────
# 読み込み
# ─────────────────────────────────────────────────────────────────────


def ensure_config(path: Path) -> Path:
    """設定ファイルが無ければ同梱の既定ファイルからコピーして作る。"""
    if path.exists():
        return path
    if path.resolve() == DEFAULT_CONFIG_PATH.resolve():
        raise ConfigError(
            f"既定の設定ファイルが見つかりません: {path}\n"
            "リポジトリから復元してください（git checkout -- "
            f"{DEFAULT_CONFIG_PATH}）。"
        )
    if not DEFAULT_CONFIG_PATH.exists():
        raise ConfigError(f"コピー元の既定ファイルがありません: {DEFAULT_CONFIG_PATH}")
    path.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(DEFAULT_CONFIG_PATH, path)
    return path


def load_config(path: Path = DEFAULT_CONFIG_PATH) -> ResearchConfig:
    """YAML を読み込んで `ResearchConfig` を返す。未知キー・型不一致は ConfigError。"""
    ensure_config(path)
    try:
        raw = yaml.safe_load(path.read_text(encoding="utf-8"))
    except yaml.YAMLError as exc:  # pragma: no cover - 構文エラーは手動確認向け
        raise ConfigError(f"YAML の構文エラー: {path}\n{exc}") from exc
    if not isinstance(raw, dict):
        raise ConfigError(f"設定ファイルの最上位がマッピングではありません: {path}")

    unknown = sorted(set(raw) - set(_SECTION_TYPES))
    if unknown:
        raise ConfigError(f"未知のセクション: {', '.join(unknown)}（{path}）")

    kwargs: dict[str, Any] = {"source_path": path}
    for name, section_type in _SECTION_TYPES.items():
        kwargs[name] = _build_section(section_type, raw.get(name) or {}, name, path)
    kwargs["vehicle"] = _apply_road_load_file(kwargs["vehicle"], path)
    return ResearchConfig(**kwargs)


_ROAD_LOAD_KEYS = (
    "test_mass_kg", "road_load_a0_n", "road_load_a1_n_per_kmh", "road_load_a2_n_per_kmh2",
    "road_load_source",
)


def _apply_road_load_file(vehicle: VehicleSection, path: Path) -> VehicleSection:
    """vehicle.road_load_file があれば、その yaml の質量・走行抵抗で上書きする（2026-11-03）。"""
    if not vehicle.road_load_file:
        return vehicle
    file = Path(vehicle.road_load_file)
    if not file.is_absolute():
        file = Path(__file__).resolve().parents[2] / file
    if not file.exists():
        return vehicle
    try:
        raw = yaml.safe_load(file.read_text(encoding="utf-8")) or {}
    except yaml.YAMLError as exc:
        raise ConfigError(f"YAML の構文エラー: {file}\n{exc}") from exc
    if not isinstance(raw, dict):
        raise ConfigError(f"走行抵抗のファイルの最上位がマッピングではありません: {file}")
    unknown = sorted(set(raw) - set(_ROAD_LOAD_KEYS))
    if unknown:
        raise ConfigError(f"走行抵抗のファイルに未知のキー: {', '.join(unknown)}（{file}）")
    merged = _build_section(
        VehicleSection, {**{k: getattr(vehicle, k) for k in _ROAD_LOAD_KEYS}, **raw},
        "vehicle", path,
    )
    return replace(vehicle, **{k: getattr(merged, k) for k in _ROAD_LOAD_KEYS})


def keys_missing_in_yaml(path: Path) -> list[str]:
    """データクラスにあって yaml に書かれていないキー（"セクション.キー"）。既定値が効いているもの。

    2026-10-23: yaml に書き忘れた設定が黙って既定値で走るのを、走行前に知らせるため。
    エラーにはしない（読めない・不正な yaml は load_config が扱うので、ここでは空を返す）。
    """
    try:
        raw = yaml.safe_load(path.read_text(encoding="utf-8"))
    except (OSError, yaml.YAMLError):
        return []
    if not isinstance(raw, dict):
        return []
    missing: list[str] = []
    for name, section_type in _SECTION_TYPES.items():
        section = raw.get(name) or {}
        if not isinstance(section, dict):
            continue
        missing.extend(f"{name}.{f.name}" for f in fields(section_type) if f.name not in section)
    return missing


#: 廃止したキー → 新しいキー（セクション別）。読み込み時に書き換えを促すエラーにする
_RENAMED_KEYS: dict[str, dict[str, str]] = {
    "feedforward": {"stop_brake_opening_pct": "stop_brake_offset_pct"},
}


#: 廃止したキー（置き換え先なし）→ 案内文（セクション別）。読み込み時に削除を促すエラーにする
_REMOVED_KEYS: dict[str, dict[str, str]] = {
    "pedal_search": {
        "brake_max_pct": "上限は vehicle.max_brake_opening_pct を使います。"
        "この行を削除してください",
    },
    "learning": {
        "ramp_rate_gain_pct_per_g_s": "G ランプは基準車速への追従になり、固定のゲインは"
        "使いません（Kp は走行中に測った感度から決まります）。この行を削除してください",
        "ramp_hold_margin_frac": "G ランプの保持幅は廃止しました（偏差の PI で動かします）。"
        "この行を削除してください",
        "ramp_hold_margin_min_g": "G ランプの保持幅は廃止しました（偏差の PI で動かします）。"
        "この行を削除してください",
    },
}


def _build_section(section_type: type, raw: Any, name: str, path: Path) -> Any:
    if not is_dataclass(section_type):  # pragma: no cover - 定義ミス防止
        raise ConfigError(f"セクション定義が不正です: {name}")
    if not isinstance(raw, dict):
        raise ConfigError(f"セクション {name} がマッピングではありません（{path}）")
    known = {f.name: f for f in fields(section_type)}
    unknown = sorted(set(raw) - set(known))
    # 2026-10-08 段2l-7: 絶対開度で持っていた旧キーは意味が変わるので読み替えず明示エラーにする
    for old, new in _RENAMED_KEYS.get(name, {}).items():
        if old in raw:
            raise ConfigError(
                f"{name}.{old} は廃止されました。{name}.{new}（min からの量 [%]）に書き換えて"
                f"ください（旧値 − 該当ペダルの min。{path}）"
            )
    # 2026-10-09: 置き換え先のない廃止キーは、未知のキーより分かる文面で知らせる
    for old, guide in _REMOVED_KEYS.get(name, {}).items():
        if old in raw:
            raise ConfigError(f"{name}.{old} は廃止されました。{guide}（{path}）")
    if unknown:
        raise ConfigError(f"未知のキー: {', '.join(f'{name}.{k}' for k in unknown)}（{path}）")
    kwargs = {k: _coerce(f"{name}.{k}", v, known[k].type) for k, v in raw.items()}
    return section_type(**kwargs)


def _coerce(dotted: str, value: Any, declared: Any) -> Any:
    """YAML の値を宣言型へ寄せる（int→float、list 要素の float 化）。"""
    if declared is bool or declared == "bool":
        if not isinstance(value, bool):
            raise ConfigError(f"{dotted} は true/false で指定してください（現在: {value!r}）")
        return value
    if declared is int or declared == "int":
        if isinstance(value, bool) or not isinstance(value, int):
            raise ConfigError(f"{dotted} は整数で指定してください（現在: {value!r}）")
        return value
    if declared is float or declared == "float":
        if isinstance(value, bool) or not isinstance(value, int | float):
            raise ConfigError(f"{dotted} は数値で指定してください（現在: {value!r}）")
        return float(value)
    if declared is str or declared == "str":
        if not isinstance(value, str):
            raise ConfigError(f"{dotted} は文字列で指定してください（現在: {value!r}）")
        return value
    if declared == "float | None":
        if value is None:
            return None
        if isinstance(value, bool) or not isinstance(value, int | float):
            raise ConfigError(f"{dotted} は数値か null で指定してください（現在: {value!r}）")
        return float(value)
    if declared == "list[float]":
        if not isinstance(value, list) or any(
            isinstance(v, bool) or not isinstance(v, int | float) for v in value
        ):
            raise ConfigError(f"{dotted} は数値のリストで指定してください（現在: {value!r}）")
        return [float(v) for v in value]
    if declared == "list[dict[str, Any]]":
        if not isinstance(value, list) or any(not isinstance(v, dict) for v in value):
            raise ConfigError(f"{dotted} はマッピングのリストで指定してください（現在: {value!r}）")
        return value
    if declared == "dict[str, dict[str, Any]]":
        if not isinstance(value, dict) or any(
            not isinstance(k, str) or not isinstance(v, dict) for k, v in value.items()
        ):
            raise ConfigError(f"{dotted} はマッピングの入れ子で指定してください（現在: {value!r}）")
        return value
    if declared == "list[str]":
        if not isinstance(value, list) or any(not isinstance(v, str) for v in value):
            raise ConfigError(f"{dotted} は文字列のリストで指定してください（現在: {value!r}）")
        return value
    return value  # pragma: no cover - 未使用の型は素通し


# ─────────────────────────────────────────────────────────────────────
# 検証
# ─────────────────────────────────────────────────────────────────────


def _check_composed_modes(composed: list[dict[str, Any]], problems: list[str]) -> None:
    """modes.composed_modes の形（name・source・windows_s）と区間の昇順・重なりなしを検証する。"""
    seen: set[str] = set()
    for i, item in enumerate(composed):
        label = f"modes.composed_modes[{i}]"
        extra = sorted(set(item) - {"name", "source", "windows_s"})
        if extra:
            problems.append(f"{label} に未知のキー: {', '.join(extra)}")
        name, source, wins = item.get("name"), item.get("source"), item.get("windows_s")
        if not (isinstance(name, str) and name.strip() and isinstance(source, str)
                and source.strip()):
            problems.append(f"{label} は name と source（空でない文字列）が必要です")
            continue
        if name in seen or name == source:
            problems.append(f"{label}: name {name!r} は重複・source と同名にできません")
        seen.add(name)
        ok = isinstance(wins, list) and bool(wins) and all(
            isinstance(w, list) and len(w) == 2
            and all(isinstance(x, int | float) and not isinstance(x, bool) for x in w)
            for w in wins
        )
        if not ok:
            problems.append(f"{label}.windows_s は [[開始秒, 終了秒], ...] で指定してください")
            continue
        flat = [float(x) for w in wins for x in w]
        if flat[0] < 0.0 or any(b <= a for a, b in zip(flat, flat[1:], strict=False)):
            problems.append(
                f"{label}.windows_s は各区間が 開始 < 終了 で、昇順・重なりなしにしてください"
            )


def validate_config(cfg: ResearchConfig) -> list[str]:
    """値域と相互整合を検証し、問題のリストを返す（空なら合格）。"""
    problems: list[str] = []

    def need(cond: bool, message: str) -> None:
        if not cond:
            problems.append(message)

    v = cfg.vehicle
    need(bool(v.name.strip()), "vehicle.name が空です")
    need(0.0 < v.max_speed_kmh <= 200.0, f"vehicle.max_speed_kmh が範囲外: {v.max_speed_kmh}")
    need(0.0 < v.max_decel_g <= 1.0, f"vehicle.max_decel_g が範囲外(0<g<=1.0): {v.max_decel_g}")
    for label, opening in (
        ("max_accel_opening_pct", v.max_accel_opening_pct),
        ("max_brake_opening_pct", v.max_brake_opening_pct),
    ):
        need(0.0 < opening <= 100.0, f"vehicle.{label} が範囲外(0<pct<=100): {opening}")
    need(
        0.0 <= v.min_accel_opening_pct < v.max_accel_opening_pct,
        f"vehicle.min_accel_opening_pct({v.min_accel_opening_pct}) は 0 以上・"
        f"max_accel_opening_pct({v.max_accel_opening_pct}) 未満",
    )
    need(
        0.0 <= v.min_brake_opening_pct < v.max_brake_opening_pct,
        f"vehicle.min_brake_opening_pct({v.min_brake_opening_pct}) は 0 以上・"
        f"max_brake_opening_pct({v.max_brake_opening_pct}) 未満",
    )
    need(v.stop_deviation_threshold_kmh > 0.0, "vehicle.stop_deviation_threshold_kmh は正値")
    need(v.stop_deviation_duration_s > 0.0, "vehicle.stop_deviation_duration_s は正値")

    ff = cfg.feedforward
    need(bool(ff.model_path.strip()), "feedforward.model_path が空です")
    need(
        ff.candidate in CANDIDATE_NAMES,
        f"feedforward.candidate が不正です: {ff.candidate!r}（{CANDIDATE_NAMES} のいずれか）",
    )
    need(ff.creep_speed_kmh >= 0.0, "feedforward.creep_speed_kmh は 0 以上")
    need(ff.engine_brake_decel_kmhs > 0.0, "feedforward.engine_brake_decel_kmhs は正値")
    need(
        ff.stop_brake_offset_pct >= 0.0,
        f"feedforward.stop_brake_offset_pct は 0 以上: {ff.stop_brake_offset_pct}",
    )
    need(
        v.min_brake_opening_pct + ff.stop_brake_offset_pct <= 100.0,
        f"vehicle.min_brake_opening_pct({v.min_brake_opening_pct}) ＋ "
        f"feedforward.stop_brake_offset_pct({ff.stop_brake_offset_pct}) が 100 を超えています",
    )
    # 段2.5（ProblemReport_20260916）: coast_decel_kmhs の先頭・creep_accel_kmhs の末尾は
    # クリープ平衡点（creep_speed_kmh。その速度でペダルを離すと加減速しない＝free_accel_at=0
    # の定義値）を意図的に 0.0 で持つ（coast_curve.estimate_coast_decel_curve /
    # creep_curve.estimate_creep_accel_curve が同じ値を置くことで free_accel_at を構造として
    # 連続にする）。この端点だけ「正値で持つ規約」の例外として 0.0 を許す
    problems += _validate_curve(
        "feedforward.coast_decel", ff.coast_decel_speeds_kmh, {"": ff.coast_decel_kmhs},
        allow_zero_at="first",
    )
    problems += _validate_curve(
        "feedforward.creep_accel", ff.creep_accel_speeds_kmh, {"": ff.creep_accel_kmhs},
        allow_zero_at="last",
    )
    need(
        0.0 <= ff.coast_band_kmhs < 5.0,
        f"feedforward.coast_band_kmhs が範囲外(0<=帯<5.0): {ff.coast_band_kmhs}",
    )
    need(
        0.0 < ff.pedal_select_center_s <= 2.0,
        f"feedforward.pedal_select_center_s が範囲外(0<L<=2.0): {ff.pedal_select_center_s}",
    )
    need(
        2.0 <= ff.pedal_select_width_s <= 6.0,
        f"feedforward.pedal_select_width_s が範囲外(2<=H<=6): {ff.pedal_select_width_s}",
    )
    need(
        ff.pedal_select_mode in ("point", "window"),
        f"feedforward.pedal_select_mode は point か window: {ff.pedal_select_mode!r}",
    )
    need(
        0.0 < ff.pedal_select_point_s <= 3.0,
        f"feedforward.pedal_select_point_s が範囲外(0<x<=3.0): {ff.pedal_select_point_s}",
    )
    lb = ff.pedal_select_brake_center_s
    need(
        lb is None or 0.0 <= lb <= 2.0,
        f"feedforward.pedal_select_brake_center_s が範囲外(0<=L_b<=2.0 か null): {lb}",
    )
    need(
        lb is None or ff.pedal_select_mode == "window",
        "feedforward.pedal_select_brake_center_s は pedal_select_mode: window のときだけ"
        "指定できます（point には効きません）",
    )
    need(
        not (ff.pedal_select_mode == "window" and ff.reach_horizons_s),
        "feedforward.pedal_select_mode: window は reach_horizons_s と併用できません",
    )
    # 段3（到達可能性判定）: ホライズンは正値・昇順（狭義単調増加）。空リストは段3 無効として合格
    need(
        all(h > 0.0 for h in ff.reach_horizons_s),
        f"feedforward.reach_horizons_s に 0 以下の値があります: {ff.reach_horizons_s}",
    )
    need(
        ff.reach_horizons_s == sorted(set(ff.reach_horizons_s)),
        f"feedforward.reach_horizons_s は昇順（狭義単調増加）である必要があります: "
        f"{ff.reach_horizons_s}",
    )
    problems += _validate_features(cfg.features)
    fm = cfg.forward_map
    need(
        fm.coast_band_kmhs >= 0.0,
        f"forward_map.coast_band_kmhs は 0 以上: {fm.coast_band_kmhs}",
    )
    need(
        fm.coast_fill_max_s >= 0.0,
        f"forward_map.coast_fill_max_s は 0 以上: {fm.coast_fill_max_s}",
    )
    need(fm.need_window_s > 0.0, f"forward_map.need_window_s は正値: {fm.need_window_s}")
    need(
        fm.low_speed_side_rule in ("legacy", "pedal", "dir"),
        f"forward_map.low_speed_side_rule は legacy・pedal・dir: {fm.low_speed_side_rule!r}",
    )
    need(
        fm.release_table_min_kmh >= 0.0,
        f"forward_map.release_table_min_kmh は 0 以上: {fm.release_table_min_kmh}",
    )
    need(
        fm.launch_release_lead_s > 0.0,
        f"forward_map.launch_release_lead_s は正値: {fm.launch_release_lead_s}",
    )
    need(
        fm.launch_release_pre_pct >= 0.0,
        f"forward_map.launch_release_pre_pct は 0 以上: {fm.launch_release_pre_pct}",
    )
    need(
        not (fm.switch_gap_rule and fm.switch_gap_min_peak),
        "forward_map.switch_gap_rule と switch_gap_min_peak は同時に true にできない",
    )
    need(
        not (fm.switch_gap_peak_robust and not fm.switch_gap_rule),
        "forward_map.switch_gap_peak_robust は switch_gap_rule が true のときだけ true にできる",
    )
    need(
        not (fm.predict_creep_curve and not fm.predict_low_speed_sides),
        "forward_map.predict_creep_curve は predict_low_speed_sides が true のときだけ"
        " true にできる",
    )
    need(
        not (fm.predict_creep_curve and not ff.creep_accel_speeds_kmh),
        "forward_map.predict_creep_curve は feedforward.creep_accel_speeds_kmh が"
        " 空でないときだけ true にできる",
    )
    need(
        not (fm.switch_gap_valley_robust and not fm.switch_gap_rule),
        "forward_map.switch_gap_valley_robust は switch_gap_rule が true のときだけ true にできる",
    )
    need(
        not (fm.switch_gap_choose and not fm.switch_gap_rule),
        "forward_map.switch_gap_choose は switch_gap_rule が true のときだけ true にできる",
    )
    need(
        fm.switch_gap_peak_window_s > 0.0,
        f"forward_map.switch_gap_peak_window_s は正値: {fm.switch_gap_peak_window_s}",
    )
    for key in (
        "accel_max_rate_pct_s", "accel_max_accel_pct_s2", "brake_max_rate_pct_s",
        "brake_max_accel_pct_s2",
    ):
        need(
            getattr(fm, f"pedal_track_{key}") > 0.0,
            f"forward_map.pedal_track_{key} は正値: {getattr(fm, f'pedal_track_{key}')}",
        )
    for key in ("accel_delay_s", "brake_delay_s", "accel_effect_lag_s", "brake_effect_lag_s"):
        need(
            getattr(fm, f"pedal_track_{key}") >= 0.0,
            f"forward_map.pedal_track_{key} は 0 以上: {getattr(fm, f'pedal_track_{key}')}",
        )
    need(
        fm.launch_short_stop_s >= 0.0,
        f"forward_map.launch_short_stop_s は 0 以上: {fm.launch_short_stop_s}",
    )
    need(
        not fm.launch_move_hold or fm.launch_release_ramp,
        "forward_map.launch_move_hold は launch_release_ramp が true のときだけ使える",
    )
    need(
        not fm.launch_shift_center_lag or fm.launch_shift_choose,
        "forward_map.launch_shift_center_lag は launch_shift_choose が true のときだけ使える",
    )
    need(
        not fm.launch_breakaway_observed
        or (fm.launch_release_ramp and fm.launch_band_step_fb),
        "forward_map.launch_breakaway_observed は launch_release_ramp・launch_band_step_fb が"
        " true のときだけ使える",
    )
    need(
        not fm.launch_band_shift or (fm.launch_shift_choose and fm.launch_brake_band),
        "forward_map.launch_band_shift は launch_shift_choose・launch_brake_band が true のときだけ"
        "使える",
    )
    need(
        not fm.launch_band_late_release
        or (fm.launch_brake_band and fm.launch_band_step_fb),
        "forward_map.launch_band_late_release は launch_brake_band・launch_band_step_fb が true の"
        "ときだけ使える",
    )
    need(
        fm.play_floor_rise_kmhs > 0.0,
        f"forward_map.play_floor_rise_kmhs は正値: {fm.play_floor_rise_kmhs}",
    )
    need(
        fm.cross_pedal_enter_dev_kmh > fm.cross_pedal_exit_dev_kmh > 0.0,
        "forward_map.cross_pedal_enter_dev_kmh > cross_pedal_exit_dev_kmh > 0 にしてください"
        f"（現在: {fm.cross_pedal_enter_dev_kmh}・{fm.cross_pedal_exit_dev_kmh}）",
    )
    need(
        not (fm.coast_assist_accel_no_floor or fm.coast_assist_brake_wait_floor)
        or fm.coast_assist_handover,
        "forward_map.coast_assist_accel_no_floor・coast_assist_brake_wait_floor は "
        "coast_assist_handover が true のときだけ使える",
    )
    need(
        not fm.coast_assist_accel_no_play or fm.coast_assist_accel_no_floor,
        "forward_map.coast_assist_accel_no_play は coast_assist_accel_no_floor が true の"
        "ときだけ使える",
    )
    need(
        fm.coast_assist_accel_unpark_pct > 0.0,
        f"forward_map.coast_assist_accel_unpark_pct は正値: {fm.coast_assist_accel_unpark_pct}",
    )
    need(
        not fm.coast_fill_brake_wait_floor
        or (fm.coast_fill_same_pedal and fm.coast_assist_handover),
        "forward_map.coast_fill_brake_wait_floor は coast_fill_same_pedal と "
        "coast_assist_handover が true のときだけ使える",
    )
    need(
        not fm.coast_fill_same_pedal or fm.coast_fill_max_s > 0.0,
        "forward_map.coast_fill_same_pedal は coast_fill_max_s が正のときだけ使える",
    )
    need(
        not fm.coast_assist_pred_p or fm.coast_assist_handover,
        "forward_map.coast_assist_pred_p は coast_assist_handover が true のときだけ使える",
    )
    need(
        not fm.launch_gap_tight or fm.launch_release_ramp,
        "forward_map.launch_gap_tight は launch_release_ramp が true のときだけ使える",
    )
    need(
        not fm.launch_brake_band
        or (fm.launch_release_ramp and fm.hold_pi_enabled and fm.hold_ff_enabled),
        "forward_map.launch_brake_band は launch_release_ramp・hold_pi_enabled・hold_ff_enabled "
        "が true のときだけ使える",
    )
    need(
        not (fm.launch_brake_band and not ff.creep_accel_speeds_kmh),
        "forward_map.launch_brake_band は feedforward.creep_accel_speeds_kmh が"
        " 空でないときだけ true にできる",
    )
    need(
        math.isfinite(fm.hold_ff_offset_pct),
        f"forward_map.hold_ff_offset_pct は有限の数: {fm.hold_ff_offset_pct}",
    )
    need(
        math.isfinite(fm.hold_pi_deadband_kmh) and fm.hold_pi_deadband_kmh >= 0.0,
        f"forward_map.hold_pi_deadband_kmh は 0 以上の有限の数: {fm.hold_pi_deadband_kmh}",
    )
    need(
        not fm.hold_lead_in_enabled or (fm.hold_pi_enabled and fm.hold_ff_enabled),
        "forward_map.hold_lead_in_enabled は hold_pi_enabled・hold_ff_enabled "
        "が true のときだけ使える",
    )
    need(
        not fm.hold_accel_pred_enabled or fm.hold_pi_enabled,
        "forward_map.hold_accel_pred_enabled は hold_pi_enabled が true のときだけ使える",
    )
    need(
        not fm.low_speed_keep_enabled or fm.hold_pi_enabled,
        "forward_map.low_speed_keep_enabled は hold_pi_enabled が true のときだけ使える",
    )
    need(
        not fm.low_speed_keep_band or fm.low_speed_keep_enabled,
        "forward_map.low_speed_keep_band は low_speed_keep_enabled が true のときだけ使える",
    )
    need(
        math.isfinite(fm.low_speed_keep_window_s) and fm.low_speed_keep_window_s > 0.0,
        f"forward_map.low_speed_keep_window_s は正の有限の数: {fm.low_speed_keep_window_s}",
    )
    need(
        math.isfinite(fm.stop_tail_kmh) and fm.stop_tail_kmh > 0.0,
        f"forward_map.stop_tail_kmh は正の有限の数: {fm.stop_tail_kmh}",
    )
    need(
        math.isfinite(fm.stop_approach_no_release_kmh) and fm.stop_approach_no_release_kmh > 0.0,
        "forward_map.stop_approach_no_release_kmh は正の有限の数: "
        f"{fm.stop_approach_no_release_kmh}",
    )
    need(
        math.isfinite(fm.stop_approach_release_dev_kmh) and fm.stop_approach_release_dev_kmh > 0.0,
        "forward_map.stop_approach_release_dev_kmh は正の有限の数: "
        f"{fm.stop_approach_release_dev_kmh}",
    )
    need(
        not (math.isfinite(fm.stop_approach_no_release_kmh) and math.isfinite(fm.stop_tail_kmh))
        or fm.stop_approach_no_release_kmh >= fm.stop_tail_kmh,
        "forward_map.stop_approach_no_release_kmh は stop_tail_kmh 以上: "
        f"{fm.stop_approach_no_release_kmh} < {fm.stop_tail_kmh}",
    )
    need(
        not fm.stop_approach_creep_gate or fm.stop_approach_no_release,
        "forward_map.stop_approach_creep_gate は stop_approach_no_release が true のときだけ使える",
    )
    need(
        not fm.stop_approach_step_release or fm.stop_approach_no_release,
        "forward_map.stop_approach_step_release は stop_approach_no_release が true のときだけ"
        "使える",
    )
    need(
        not fm.launch_band_step_fb or (fm.launch_brake_band and fm.hold_pi_enabled),
        "forward_map.launch_band_step_fb は launch_brake_band・hold_pi_enabled が true のときだけ"
        "使える",
    )
    need(
        not fm.stop_approach_no_release or fm.stop_tail_ramp_enabled,
        "forward_map.stop_approach_no_release は stop_tail_ramp_enabled が true のときだけ使える",
    )
    need(
        not fm.stop_tail_ramp_enabled or fm.launch_release_ramp,
        "forward_map.stop_tail_ramp_enabled は launch_release_ramp が true のときだけ使える",
    )
    for label, lag in (("accel_lag_s", fm.accel_lag_s), ("brake_lag_s", fm.brake_lag_s)):
        need(lag is None or lag >= 0.0, f"forward_map.{label} は 0 以上か null: {lag}")
    need(fm.deviation_c >= 0.0, f"forward_map.deviation_c は 0 以上: {fm.deviation_c}")
    fe = cfg.fel  # 2026-10-19 段2s-2
    need(fe.method in ("cell", "nn"), f"fel.method は cell か nn: {fe.method!r}")
    need(fe.c_max_kmhs > 0.0, f"fel.c_max_kmhs は正値: {fe.c_max_kmhs}")
    need(fe.min_cell_s > 0.0, f"fel.min_cell_s は正値: {fe.min_cell_s}")
    need(fe.accel_u_bin_pct > 0.0, f"fel.accel_u_bin_pct は正値: {fe.accel_u_bin_pct}")
    need(fe.brake_u_bin_pct > 0.0, f"fel.brake_u_bin_pct は正値: {fe.brake_u_bin_pct}")
    edges = fe.speed_edges_kmh
    need(
        len(edges) >= 2
        and edges[0] > 0.0
        and all(b > a for a, b in zip(edges, edges[1:], strict=False)),
        f"fel.speed_edges_kmh は 2 個以上・正値・厳密に昇順: {edges}",
    )
    for label in (
        "stop_hold_s", "ease_start_kmh", "stop_end_window_s", "low_trip_max_kmh", "cruise_s",
        "mid_step_kmh", "mid_speed_min_kmh", "high_coast_s", "half_g_s", "coast_s", "accel_min_g",
        "pattern_dt_s",
    ):
        need(getattr(fe, label) > 0.0, f"fel.{label} は正値: {getattr(fe, label)}")
    need(fe.low_trip_count >= 1, f"fel.low_trip_count は 1 以上: {fe.low_trip_count}")
    need(fe.mid_round_trips >= 1, f"fel.mid_round_trips は 1 以上: {fe.mid_round_trips}")
    need(
        0.0 < fe.high_speed_quantile <= 1.0,
        f"fel.high_speed_quantile は 0 より大きく 1 以下: {fe.high_speed_quantile}",
    )
    need(fm.dob_tq_coef > 0.0, f"forward_map.dob_tq_coef は正値: {fm.dob_tq_coef}")
    need(
        0.0 < fm.dob_fast_tq_coef < fm.dob_tq_coef,
        "forward_map.dob_fast_tq_coef は正値で dob_tq_coef 未満: "
        f"{fm.dob_fast_tq_coef}（dob_tq_coef {fm.dob_tq_coef}）",
    )
    need(
        fm.dob_fast_need_kmhs > 0.0,
        f"forward_map.dob_fast_need_kmhs は正値: {fm.dob_fast_need_kmhs}",
    )
    need(
        not fm.dob_split_low_speed or (fm.dob_low_speed_fade and fm.dob_low_speed_align),
        "forward_map.dob_split_low_speed は dob_low_speed_fade と dob_low_speed_align が"
        "両方 true のときだけ使える",
    )
    need(
        0.0 < fm.dob_split_blend_lo_kmh < fm.dob_split_blend_hi_kmh,
        "forward_map.dob_split_blend_lo_kmh は正値で dob_split_blend_hi_kmh 未満: "
        f"{fm.dob_split_blend_lo_kmh}（hi {fm.dob_split_blend_hi_kmh}）",
    )
    need(
        fm.c10_integral_ti_coef > 0.0,
        f"forward_map.c10_integral_ti_coef は正値: {fm.c10_integral_ti_coef}",
    )
    need(
        fm.c10_small_dev_e_kmh > 0.0,
        f"forward_map.c10_small_dev_e_kmh は正値: {fm.c10_small_dev_e_kmh}",
    )
    need(
        0.0 < fm.c10_small_dev_r <= 1.0,
        f"forward_map.c10_small_dev_r は 0 より大きく 1 以下: {fm.c10_small_dev_r}",
    )
    need(
        fm.c10_p_local_gain in ("off", "cruise", "all"),
        f"forward_map.c10_p_local_gain は off / cruise / all: {fm.c10_p_local_gain!r}",
    )
    need(
        fm.c10_p_local_gain_c > 0.0,
        f"forward_map.c10_p_local_gain_c は正値: {fm.c10_p_local_gain_c}",
    )
    need(
        fm.c10_p_local_gain_source in ("cruise", "hf"),
        f"forward_map.c10_p_local_gain_source は cruise / hf: {fm.c10_p_local_gain_source!r}",
    )
    need(
        fm.c10_p_local_gain_gm_db >= 0.0,
        f"forward_map.c10_p_local_gain_gm_db は 0 以上: {fm.c10_p_local_gain_gm_db}",
    )
    need(
        0.0 < fm.c10_p_local_gain_cruise_kmhs < fm.c10_p_local_gain_taper_kmhs,
        "forward_map.c10_p_local_gain_cruise_kmhs は正値で c10_p_local_gain_taper_kmhs 未満: "
        f"{fm.c10_p_local_gain_cruise_kmhs}（taper {fm.c10_p_local_gain_taper_kmhs}）",
    )
    need(
        fm.c10_p_lag_s >= 0.0,
        f"forward_map.c10_p_lag_s は 0 以上: {fm.c10_p_lag_s}",
    )
    need(
        fm.c10_p_lag_min_kmh >= 0.0,
        f"forward_map.c10_p_lag_min_kmh は 0 以上: {fm.c10_p_lag_min_kmh}",
    )
    need(
        fm.ff_hf_div in ("off", "cruise", "all"),
        f"forward_map.ff_hf_div は off / cruise / all: {fm.ff_hf_div!r}",
    )
    need(
        0.1 <= fm.ff_hf_sigma_s <= 5.0,
        f"forward_map.ff_hf_sigma_s は 0.1〜5.0: {fm.ff_hf_sigma_s}",
    )
    need(
        0.0 < fm.ff_hf_div_coef <= 2.0,
        f"forward_map.ff_hf_div_coef は 0 より大きく 2 以下: {fm.ff_hf_div_coef}",
    )
    need(
        0.0 < fm.ff_hf_fast_max_pct <= 5.0,
        f"forward_map.ff_hf_fast_max_pct は 0 より大きく 5 以下: {fm.ff_hf_fast_max_pct}",
    )
    need(
        fm.c10_d_window_s > 0.0,
        f"forward_map.c10_d_window_s は正値: {fm.c10_d_window_s}",
    )
    need(
        fm.c10_d_accel_source in ("window", "filter"),
        f"forward_map.c10_d_accel_source は window / filter: {fm.c10_d_accel_source!r}",
    )
    need(
        0.0 < fm.c10_d_filter_s <= 1.0,
        f"forward_map.c10_d_filter_s は 0 より大きく 1.0 以下: {fm.c10_d_filter_s}",
    )
    need(
        0.0 < fm.c10_d_td_coef <= 5.0,
        f"forward_map.c10_d_td_coef は 0 より大きく 5.0 以下: {fm.c10_d_td_coef}",
    )
    need(
        fm.c10_integral_low_speed in ("off", "hold", "accumulate"),
        "forward_map.c10_integral_low_speed は off / hold / accumulate: "
        f"{fm.c10_integral_low_speed!r}",
    )
    need(
        fm.low_speed_release_anchor in ("body", "stop"),
        "forward_map.low_speed_release_anchor は body / stop: "
        f"{fm.low_speed_release_anchor!r}",
    )
    need(fm.coast_on_kmh > 0.0, f"forward_map.coast_on_kmh は正値: {fm.coast_on_kmh}")
    need(
        0.0 <= fm.coast_off_kmh < fm.coast_on_kmh,
        f"forward_map.coast_off_kmh は 0 以上 coast_on_kmh 未満: {fm.coast_off_kmh}"
        f"（coast_on_kmh={fm.coast_on_kmh}）",
    )
    need(fm.coast_hold_coef > 0.0, f"forward_map.coast_hold_coef は正値: {fm.coast_hold_coef}")
    for label, val in (
        ("speed_filter_q", fm.speed_filter_q), ("speed_filter_r", fm.speed_filter_r),
    ):
        need(
            val is None or val > 0.0,
            f"forward_map.{label} は null か正値: {val}",
        )
    need(
        fm.speed_filter_r_floor > 0.0,
        f"forward_map.speed_filter_r_floor は正値: {fm.speed_filter_r_floor}",
    )
    need(
        fm.creep_floor_lead_s > 0.0,
        f"forward_map.creep_floor_lead_s は正値: {fm.creep_floor_lead_s}",
    )
    need(
        fm.speed_filter_accel_sigma > 0.0,
        f"forward_map.speed_filter_accel_sigma は正値: {fm.speed_filter_accel_sigma}",
    )
    need(
        fm.deviation_row in DEVIATION_ROWS,
        f"forward_map.deviation_row が不正です: {fm.deviation_row!r}"
        f"（{DEVIATION_ROWS} のいずれか）",
    )
    for label, val in (
        ("preposition_margin_pct", fm.preposition_margin_pct),
        ("preposition_lead_s", fm.preposition_lead_s),
    ):
        need(val >= 0.0, f"forward_map.{label} は 0 以上: {val}")
    need(
        0.0 < ff.reach_step_s <= 0.5,
        f"feedforward.reach_step_s が範囲外(0<刻み<=0.5): {ff.reach_step_s}",
    )
    problems += _validate_curve(
        "feedforward.pedal_gain",
        ff.pedal_gain_speeds_kmh,
        {"accel_gain_kmhs_per_pct": ff.accel_gain_kmhs_per_pct,
         "brake_gain_kmhs_per_pct": ff.brake_gain_kmhs_per_pct},
    )

    p = cfg.pid
    for label, gain in (("kp", p.kp), ("ki", p.ki), ("kd", p.kd)):
        need(gain >= 0.0, f"pid.{label} は 0 以上（負値は正のフィードバックになる）: {gain}")
    need(0.0 < p.output_limit_pct <= 100.0, f"pid.output_limit_pct が範囲外: {p.output_limit_pct}")

    a = cfg.arbiter
    need(a.switch_hysteresis_pct >= 0.0, "arbiter.switch_hysteresis_pct は 0 以上")
    need(a.accel_rate_limit_pct_s > 0.0, "arbiter.accel_rate_limit_pct_s は正値")
    need(a.brake_rate_limit_pct_s > 0.0, "arbiter.brake_rate_limit_pct_s は正値")
    need(a.accel_reengage_dwell_s >= 0.0, "arbiter.accel_reengage_dwell_s は 0 以上")
    need(a.accel_release_rate_pct_s > 0.0, "arbiter.accel_release_rate_pct_s は正値")
    need(a.accel_min_step_pct >= 0.0, "arbiter.accel_min_step_pct は 0 以上")
    need(a.accel_band_horizon_s > 0.0, "arbiter.accel_band_horizon_s は正値")
    need(a.accel_band_kmhs > 0.0, "arbiter.accel_band_kmhs は正値")
    need(a.accel_band_dev_escape_kmh > 0.0, "arbiter.accel_band_dev_escape_kmh は正値")
    need(a.accel_band_open_escape_pct > 0.0, "arbiter.accel_band_open_escape_pct は正値")
    need(
        a.accel_direction_hysteresis_pct > 0.0,
        "arbiter.accel_direction_hysteresis_pct は正値",
    )

    c = cfg.control
    need(c.loop_interval_ms > 0, "control.loop_interval_ms は正値")
    need(c.log_interval_ms > 0, "control.log_interval_ms は正値")
    need(
        c.log_interval_ms % c.loop_interval_ms == 0,
        f"control.log_interval_ms({c.log_interval_ms}) は "
        f"loop_interval_ms({c.loop_interval_ms}) の整数倍にしてください",
    )
    need(c.can_max_speed_age_s > 0.0, "control.can_max_speed_age_s は正値")

    need(bool(cfg.modes.wltp_mode_name.strip()), "modes.wltp_mode_name が空です")
    need(bool(cfg.modes.tuning_mode_name.strip()), "modes.tuning_mode_name が空です")
    need(
        0.0 <= ff.ref_smooth_sigma_s <= 2.0,
        f"feedforward.ref_smooth_sigma_s は 0〜2 秒（0 ＝ ぼかさない）: {ff.ref_smooth_sigma_s}",
    )
    need(
        0.0 <= ff.ref_smooth_max_kmh <= 5.0,
        f"feedforward.ref_smooth_max_kmh は 0〜5 km/h（0 ＝ 上限なし）: {ff.ref_smooth_max_kmh}",
    )
    need(
        ff.ref_smooth_brake_from_kmhs == 0.0
        or 0.0 < ff.ref_smooth_brake_from_kmhs < ff.ref_smooth_brake_to_kmhs <= 10.0,
        "feedforward.ref_smooth_brake_from_kmhs / _to_kmhs は 0 ＜ from ＜ to ≦ 10 km/h/s"
        f"（from が 0 なら使わない）: {ff.ref_smooth_brake_from_kmhs}, "
        f"{ff.ref_smooth_brake_to_kmhs}",
    )
    need(
        ff.ref_smooth_brake_from_kmhs > 0.0 or ff.ref_smooth_brake_to_kmhs == 0.0,
        "feedforward.ref_smooth_brake_to_kmhs は from が 0 のとき 0 にしてください: "
        f"{ff.ref_smooth_brake_from_kmhs}, {ff.ref_smooth_brake_to_kmhs}",
    )
    need(
        ff.ref_smooth_brake_side in ("both", "upper"),
        f"feedforward.ref_smooth_brake_side は both か upper: {ff.ref_smooth_brake_side!r}",
    )
    _check_composed_modes(cfg.modes.composed_modes, problems)
    names = cfg.modes.coverage_mode_names
    need(
        bool(names) and all(n.strip() for n in names) and len(set(names)) == len(names),
        f"modes.coverage_mode_names は空でなく、空名・重複なし（現在: {names}）",
    )
    m = cfg.modes
    need(
        bool(m.segment_names)
        and len(m.segment_bounds_s) == len(m.segment_names) - 1
        and all(a < b for a, b in zip(m.segment_bounds_s, m.segment_bounds_s[1:], strict=False)),
        f"modes.segment_bounds_s（{m.segment_bounds_s}）は昇順で、segment_names"
        f"（{m.segment_names}）より 1 つ少なくしてください",
    )
    need(
        cfg.mode_drive.governor_reduce_step_pct > 0.0,
        "mode_drive.governor_reduce_step_pct は正値",
    )
    need(
        0.0 <= cfg.mode_drive.governor_release_frac < 1.0,
        "mode_drive.governor_release_frac は 0 以上 1 未満"
        f"（現在: {cfg.mode_drive.governor_release_frac}）",
    )
    need(
        cfg.mode_drive.governor_raise_step_pct > 0.0,
        "mode_drive.governor_raise_step_pct は正値",
    )

    ex = cfg.excite
    need(
        bool(ex.speeds_kmh) and all(s > 0.0 for s in ex.speeds_kmh),
        f"excite.speeds_kmh は空でなく全て正: {ex.speeds_kmh}",
    )
    need(
        all(s <= v.max_speed_kmh for s in ex.speeds_kmh),
        f"excite.speeds_kmh は vehicle.max_speed_kmh({v.max_speed_kmh}) 以下にしてください: "
        f"{ex.speeds_kmh}",
    )
    need(
        bool(ex.frequencies_hz) and all(f > 0.0 for f in ex.frequencies_hz),
        f"excite.frequencies_hz は空でなく全て正: {ex.frequencies_hz}",
    )
    # サンプリング（制御周期）に対して十分低い周波数だけを許す: Nyquist（1/(2·loop_interval_s)）
    # の 1/4 以下（DFT で拾えるだけでなく、正弦波の 1 周期が数サイクルに潰れないようにする余裕）
    nyquist_quarter_hz = 1.0 / (8.0 * cfg.control.loop_interval_s)
    need(
        not ex.frequencies_hz or max(ex.frequencies_hz) <= nyquist_quarter_hz,
        f"excite.frequencies_hz の最大({max(ex.frequencies_hz) if ex.frequencies_hz else 0:g}Hz) は"
        f" control.loop_interval_s に対して高すぎます"
        f"（Nyquist の 1/4 = {nyquist_quarter_hz:g}Hz 以下にしてください）",
    )
    need(
        0.0 < ex.amplitude_pct <= 1.0,
        f"excite.amplitude_pct が範囲外(0<pct<=1.0): {ex.amplitude_pct}",
    )
    need(ex.hold_s > 0.0, "excite.hold_s は正値")
    need(
        0.0 <= ex.analysis_skip_s < ex.hold_s,
        f"excite.analysis_skip_s は 0 以上 hold_s({ex.hold_s}) 未満: {ex.analysis_skip_s}",
    )
    need(ex.approach_timeout_s > 0.0, "excite.approach_timeout_s は正値")
    need(ex.approach_band_kmh > 0.0, "excite.approach_band_kmh は正値")
    need(ex.approach_settle_s > 0.0, "excite.approach_settle_s は正値")
    need(ex.approach_kp_pct_per_kmh > 0.0, "excite.approach_kp_pct_per_kmh は正値")
    need(ex.approach_ki_pct_per_kmh_s >= 0.0, "excite.approach_ki_pct_per_kmh_s は 0 以上")
    need(ex.approach_max_rate_pct_s > 0.0, "excite.approach_max_rate_pct_s は正値")
    need(ex.approach_initial_offset_pct >= 0.0, "excite.approach_initial_offset_pct は 0 以上")
    need(ex.trim_gain_pct_per_kmh_s > 0.0, "excite.trim_gain_pct_per_kmh_s は正値")
    need(ex.speed_lpf_tau_s > 0.0, "excite.speed_lpf_tau_s は正値")
    need(ex.abort_band_kmh > 0.0, "excite.abort_band_kmh は正値")
    need(ex.min_periods >= 1, "excite.min_periods は 1 以上")
    if ex.brake_enabled:
        need(
            bool(ex.brake_frequencies_hz) and all(f > 0.0 for f in ex.brake_frequencies_hz)
            and max(ex.brake_frequencies_hz) <= nyquist_quarter_hz,
            f"excite.brake_frequencies_hz は空でなく全て正で Nyquist の 1/4 以下: "
            f"{ex.brake_frequencies_hz}",
        )
        need(
            0.0 < ex.brake_amplitude_pct <= 1.0,
            f"excite.brake_amplitude_pct が範囲外(0<pct<=1.0): {ex.brake_amplitude_pct}",
        )
        need(ex.brake_extra_decel_kmhs > 0.0, "excite.brake_extra_decel_kmhs は正値")
        need(ex.brake_start_offset_kmh >= 0.0, "excite.brake_start_offset_kmh は 0 以上")
        need(
            max(ex.speeds_kmh) + ex.brake_start_offset_kmh <= v.max_speed_kmh,
            "excite.speeds_kmh の最大 + brake_start_offset_kmh は vehicle.max_speed_kmh 以下",
        )
        need(ex.brake_coast_s >= 2.0, "excite.brake_coast_s は 2 以上（減速の測定窓が 2 秒）")
        need(ex.brake_ramp_pct_s > 0.0, "excite.brake_ramp_pct_s は正値")
        need(ex.brake_ramp_max_pct > 0.0, "excite.brake_ramp_max_pct は正値")
        need(ex.brake_response_lag_s >= 0.0, "excite.brake_response_lag_s は 0 以上")
        need(
            0.0 <= ex.brake_band_margin_kmh < 2.0 * ex.abort_band_kmh,
            "excite.brake_band_margin_kmh は 0 以上 abort_band_kmh の 2 倍未満",
        )
        need(ex.brake_decel_cutoff_ratio > 1.0, "excite.brake_decel_cutoff_ratio は 1 より大きい")

    t = cfg.tuning
    need(t.max_runs >= 1, f"tuning.max_runs は 1 以上: {t.max_runs}")
    need(
        t.select_metric in {"p95_kmh", "max_abs_kmh"},
        f"tuning.select_metric は p95_kmh / max_abs_kmh のいずれか: {t.select_metric}",
    )

    need(cfg.learning.timeout_s > 0.0, "learning.timeout_s は正値")
    need(
        cfg.learning.side_table_opening_source in ("cmd", "actual"),
        f"learning.side_table_opening_source は cmd か actual: "
        f"{cfg.learning.side_table_opening_source!r}",
    )
    move_kmh = cfg.learning.launch_breakaway_move_kmh
    need(
        move_kmh is None or move_kmh > 0.0,
        f"learning.launch_breakaway_move_kmh は null か正値: "
        f"{cfg.learning.launch_breakaway_move_kmh!r}",
    )
    need(
        cfg.learning.launch_accel_side_source in ("extrapolate", "measured"),
        f"learning.launch_accel_side_source は extrapolate か measured: "
        f"{cfg.learning.launch_accel_side_source!r}",
    )
    need(
        cfg.learning.side_table_accel_window_s > 0.0,
        f"learning.side_table_accel_window_s は正値: {cfg.learning.side_table_accel_window_s}",
    )
    need(
        cfg.learning.side_row_speed_rep in ("grid", "data"),
        f"learning.side_row_speed_rep は grid か data: {cfg.learning.side_row_speed_rep!r}",
    )
    need(cfg.learning.coast_timeout_s > 0.0, "learning.coast_timeout_s は正値")
    rg = cfg.learning.ramp_g_levels
    need(
        len(rg) > 0
        and all(g > 0.0 for g in rg)
        and all(a < b for a, b in zip(rg, rg[1:], strict=False))
        and rg[-1] <= cfg.vehicle.max_decel_g,
        f"learning.ramp_g_levels は空でなく、すべて正・厳密に昇順・最大が "
        f"vehicle.max_decel_g({cfg.vehicle.max_decel_g}) 以下: {rg}",
    )
    need(cfg.learning.ramp_mode_min_s > 0.0, "learning.ramp_mode_min_s は正値")
    need(cfg.learning.ramp_top_margin_kmh >= 0.0, "learning.ramp_top_margin_kmh は 0 以上")
    need(cfg.learning.ramp_time_budget_s > 0.0, "learning.ramp_time_budget_s は正値")
    need(cfg.learning.ramp_max_passes >= 1, "learning.ramp_max_passes は 1 以上")
    need(cfg.learning.ramp_settle_time_s > 0.0, "learning.ramp_settle_time_s は正値")
    need(cfg.learning.ramp_launch_time_s >= 0.0, "learning.ramp_launch_time_s は 0 以上")
    need(cfg.learning.ramp_turn_time_s >= 0.0, "learning.ramp_turn_time_s は 0 以上")
    need(cfg.learning.ramp_stop_time_s >= 0.0, "learning.ramp_stop_time_s は 0 以上")
    need(cfg.learning.ramp_edge_g >= 0.0, "learning.ramp_edge_g は 0 以上")
    need(
        cfg.learning.ramp_launch_fast_rate_pctps > 0.0,
        "learning.ramp_launch_fast_rate_pctps は正値",
    )
    need(
        cfg.learning.ramp_launch_release_margin_pct >= 0.0,
        "learning.ramp_launch_release_margin_pct は 0 以上",
    )
    need(
        len(cfg.learning.ramp_launch_slow_rates_pctps) > 0
        and all(v > 0.0 for v in cfg.learning.ramp_launch_slow_rates_pctps),
        "learning.ramp_launch_slow_rates_pctps は空でなく、すべて正値",
    )
    need(cfg.learning.ramp_hold_time_s >= 0.0, "learning.ramp_hold_time_s は 0 以上")
    need(cfg.learning.ramp_cruise_band_g > 0.0, "learning.ramp_cruise_band_g は正値")
    need(cfg.learning.ramp_cruise_hold_s >= 0.0, "learning.ramp_cruise_hold_s は 0 以上")
    need(cfg.learning.ramp_cruise_sine_hz > 0.0, "learning.ramp_cruise_sine_hz は正値")
    need(
        cfg.learning.ramp_cruise_sine_amplitude_pct > 0.0,
        "learning.ramp_cruise_sine_amplitude_pct は正値",
    )
    need(
        cfg.learning.ramp_cruise_sine_periods >= 2,
        "learning.ramp_cruise_sine_periods は 2 以上（最初の 1 周期は過渡として捨てる）",
    )
    need(
        all(v > 0.0 for v in cfg.learning.ramp_lag_speeds_kmh),
        f"learning.ramp_lag_speeds_kmh はすべて正（空なら遅れの測定をしない）: "
        f"{cfg.learning.ramp_lag_speeds_kmh}",
    )
    need(cfg.learning.ramp_lag_step_g > 0.0, "learning.ramp_lag_step_g は正値")
    need(cfg.learning.ramp_lag_step_hold_s > 0.0, "learning.ramp_lag_step_hold_s は正値")
    need(cfg.learning.ramp_lag_approach_g > 0.0, "learning.ramp_lag_approach_g は正値")
    need(cfg.learning.ramp_cruise_timeout_s >= 0.0, "learning.ramp_cruise_timeout_s は 0 以上")
    need(
        cfg.learning.ramp_cruise_fine_max_kmh > 0.0,
        "learning.ramp_cruise_fine_max_kmh は正値",
    )
    need(
        cfg.learning.ramp_cruise_coarse_step_kmh > 0.0,
        "learning.ramp_cruise_coarse_step_kmh は正値",
    )
    rel_f = cfg.learning.ramp_release_fracs
    rel_h = cfg.learning.ramp_release_hold_s
    need(
        len(rel_f) == len(rel_h)
        and all(0.0 <= f < 1.0 for f in rel_f)
        and all(a > b for a, b in zip(rel_f, rel_f[1:], strict=False))
        and all(h >= 0.0 for h in rel_h),
        f"learning.ramp_release_fracs は 0 以上 1 未満の降順、ramp_release_hold_s は同じ長さで"
        f" 0 以上（空なら戻しを入れない）: {rel_f} / {rel_h}",
    )
    need(cfg.learning.ramp_release_move_s > 0.0, "learning.ramp_release_move_s は正値")
    need(
        cfg.learning.ramp_release_sweep_rate_pct_s > 0.0
        and cfg.learning.ramp_release_sweep_time_s > 0.0
        and cfg.learning.ramp_release_sweep_timeout_s > 0.0
        and cfg.learning.ramp_release_sweep_est_s >= 0.0
        and cfg.learning.ramp_release_sweep_levels >= 1,
        "learning.ramp_release_sweep_rate_pct_s・_time_s・_timeout_s は正値、"
        "_est_s は 0 以上、_levels は 1 以上",
    )
    # 2026-10-23 段5-8: 停止前の戻し B-1・停車まぎわ除外
    lr8 = cfg.learning
    need(lr8.stop_release_start_kmh > 0.0, "learning.stop_release_start_kmh は正値")
    need(
        len(lr8.stop_release_fracs) > 0 and all(0.0 < f <= 1.0 for f in lr8.stop_release_fracs),
        "learning.stop_release_fracs は空でなく、各値が 0 より大きく 1 以下",
    )
    need(lr8.stop_release_rate_pct_s > 0.0, "learning.stop_release_rate_pct_s は正値")
    need(lr8.stop_release_escape_s > 0.0, "learning.stop_release_escape_s は正値")
    need(
        lr8.stop_release_escape_decel_kmhs >= 0.0,
        "learning.stop_release_escape_decel_kmhs は 0 以上",
    )
    need(lr8.stop_release_max_g > 0.0, "learning.stop_release_max_g は正値")
    # 2026-10-31 段2: 停止の手前の測定（昇順でなくてよい。max_g 以下）
    sa_lv, sa_n = lr8.stop_approach_g_levels, lr8.stop_approach_counts
    need(lr8.stop_approach_max_g > 0.0, "learning.stop_approach_max_g は正値")
    need(
        len(sa_lv) > 0 and len(sa_lv) == len(sa_n)
        and all(g > 0.0 for g in sa_lv) and all(n > 0 for n in sa_n),
        f"learning.stop_approach_g_levels と stop_approach_counts は空でなく同じ長さで、"
        f"g は正・本数は 1 以上: {sa_lv} / {sa_n}",
    )
    need(
        all(g <= lr8.stop_approach_max_g + 1e-9 for g in sa_lv),
        f"learning.stop_approach_g_levels は stop_approach_max_g（{lr8.stop_approach_max_g}）"
        f"以下: {sa_lv}",
    )
    need(
        0.0 < lr8.stop_approach_accel_g <= lr8.stop_approach_max_g + 1e-9,
        f"learning.stop_approach_accel_g は正で stop_approach_max_g"
        f"（{lr8.stop_approach_max_g}）以下: {lr8.stop_approach_accel_g}",
    )
    need(lr8.stop_approach_hold_s >= 0.0, "learning.stop_approach_hold_s は 0 以上")
    need(lr8.stop_approach_settle_s >= 0.0, "learning.stop_approach_settle_s は 0 以上")
    need(
        lr8.stop_approach_exclusion in ("depth", "window", "none"),
        "learning.stop_approach_exclusion は depth か window か none",
    )
    # 2026-10-28 段2: 効き始めの少し先での小さな動き
    need(
        all(v > 0.0 for v in lr8.ramp_dither_brake_speeds_kmh)
        and all(
            a > b for a, b in zip(
                lr8.ramp_dither_brake_speeds_kmh, lr8.ramp_dither_brake_speeds_kmh[1:],
                strict=False,
            )
        ),
        "learning.ramp_dither_brake_speeds_kmh は正値の降順（空なら ブレーキの dither なし）: "
        f"{lr8.ramp_dither_brake_speeds_kmh}",
    )
    need(
        len(lr8.ramp_dither_deltas_pct) > 0 and all(d > 0.0 for d in lr8.ramp_dither_deltas_pct),
        "learning.ramp_dither_deltas_pct は空でなく、各値が正",
    )
    need(lr8.ramp_dither_hold_s > 0.0, "learning.ramp_dither_hold_s は正値")
    need(
        len(lr8.ramp_dither_brake_u0_from_onset_pct) > 0
        and all(d >= 0.0 for d in lr8.ramp_dither_brake_u0_from_onset_pct),
        "learning.ramp_dither_brake_u0_from_onset_pct は空でなく、各値が 0 以上",
    )
    need(lr8.ramp_dither_max_g > 0.0, "learning.ramp_dither_max_g は正値")
    need(lr8.ramp_dither_accel_band_pct > 0.0, "learning.ramp_dither_accel_band_pct は正値")
    need(lr8.ramp_dither_accel_max_n >= 0, "learning.ramp_dither_accel_max_n は 0 以上")
    need(cfg.learning.ramp_min_at_g_s >= 0.0, "learning.ramp_min_at_g_s は 0 以上")
    need(
        cfg.learning.ramp_launch_g_rate_gps >= 0.0, "learning.ramp_launch_g_rate_gps は 0 以上"
    )
    need(
        cfg.learning.ramp_launch_blend_min_s >= 0.0, "learning.ramp_launch_blend_min_s は 0 以上"
    )
    need(cfg.learning.ramp_dev_deadband_kmh >= 0.0, "learning.ramp_dev_deadband_kmh は 0 以上")
    need(
        cfg.learning.ramp_actuator_lag_tol_pct > 0.0,
        "learning.ramp_actuator_lag_tol_pct は正値",
    )
    need(
        0.0 < cfg.learning.gov_soft_frac <= 1.0,
        f"learning.gov_soft_frac は 0 より大きく 1 以下: {cfg.learning.gov_soft_frac}",
    )
    lr = cfg.learning
    for label, offset in (
        ("accel_gain_min_offset_pct", lr.accel_gain_min_offset_pct),
        ("brake_gain_min_offset_pct", lr.brake_gain_min_offset_pct),
    ):
        need(offset > 0.0, f"learning.{label} は正値: {offset}")

    need(lr.creep_launch_settle_kmhs > 0.0, "learning.creep_launch_settle_kmhs は正値")
    need(lr.creep_launch_settle_s > 0.0, "learning.creep_launch_settle_s は正値")
    need(lr.creep_curve_bin_kmh > 0.0, "learning.creep_curve_bin_kmh は正値")
    need(
        lr.creep_curve_min_bin_samples >= 1,
        f"learning.creep_curve_min_bin_samples は 1 以上: {lr.creep_curve_min_bin_samples}",
    )
    need(lr.coast_curve_low_bin_kmh > 0.0, "learning.coast_curve_low_bin_kmh は正値")
    need(
        lr.coast_curve_low_max_kmh >= COAST_CURVE_BIN_KMH,
        f"learning.coast_curve_low_max_kmh は COAST_CURVE_BIN_KMH（{COAST_CURVE_BIN_KMH}）以上: "
        f"{lr.coast_curve_low_max_kmh}",
    )
    need(
        lr.coast_curve_low_min_bin_samples >= 1,
        f"learning.coast_curve_low_min_bin_samples は 1 以上: {lr.coast_curve_low_min_bin_samples}",
    )
    need(
        lr.stop_brake_floor_start_tol_kmh > 0.0, "learning.stop_brake_floor_start_tol_kmh は正値"
    )
    need(lr.stop_brake_floor_min_float_s > 0.0, "learning.stop_brake_floor_min_float_s は正値")
    need(
        lr.stop_brake_floor_opening_tol_pct > 0.0,
        "learning.stop_brake_floor_opening_tol_pct は正値",
    )
    need(lr.grid_settle_tol_kmh > 0.0, "learning.grid_settle_tol_kmh は正値")

    ps = cfg.pedal_search
    need(0.0 < ps.step_mm <= 5.0, f"pedal_search.step_mm が範囲外(0<mm<=5): {ps.step_mm}")
    need(ps.dwell_s > 0.0, "pedal_search.dwell_s は正値")
    need(ps.onset_margin_kmh > 0.0, "pedal_search.onset_margin_kmh は正値")
    need(ps.creep_window_s > 0.0, "pedal_search.creep_window_s は正値")
    need(ps.creep_settle_kmhs > 0.0, "pedal_search.creep_settle_kmhs は正値")
    need(ps.creep_settle_min_s >= 0.0, "pedal_search.creep_settle_min_s は 0 以上")
    need(ps.creep_min_speed_kmh >= 0.0, "pedal_search.creep_min_speed_kmh は 0 以上")
    need(ps.creep_timeout_s > 0.0, "pedal_search.creep_timeout_s は正値")
    need(ps.stop_hold_margin_pct >= 0.0, "pedal_search.stop_hold_margin_pct は 0 以上")
    need(ps.stop_confirm_max_wait_s > 0.0, "pedal_search.stop_confirm_max_wait_s は正値")
    # 0.01mm = 1 pulse（PCON-CBの位置指令単位）が機械的な下限
    need(
        0.01 <= ps.brake_step_mm <= 5.0,
        f"pedal_search.brake_step_mm が範囲外(0.01<=mm<=5): {ps.brake_step_mm}",
    )

    need(ps.low_stair_step_pct > 0.0, "pedal_search.low_stair_step_pct は正値")
    need(ps.low_stair_hold_s > 0.0, "pedal_search.low_stair_hold_s は正値")
    need(ps.low_stair_max_steps >= 1, "pedal_search.low_stair_max_steps は 1 以上")
    need(ps.low_stair_press_max_steps >= 1, "pedal_search.low_stair_press_max_steps は 1 以上")
    need(ps.low_stair_repeats >= 1, "pedal_search.low_stair_repeats は 1 以上")
    need(
        ps.low_stair_creep_margin_kmh > 0.0,
        "pedal_search.low_stair_creep_margin_kmh は正値",
    )
    need(
        all(isinstance(x, (int, float)) and 0.0 < x < 1.0 for x in ps.hold_points_fractions),
        "pedal_search.hold_points_fractions は 0 より大きく 1 より小さい数のリスト",
    )
    need(
        all(isinstance(x, (int, float)) and x > 0.0 for x in ps.hold_points_extra_kmh),
        "pedal_search.hold_points_extra_kmh は正の数のリスト",
    )

    ds = cfg.decel_stop
    need(
        0.0 < ds.press_margin_g < ds.target_decel_g,
        f"decel_stop.press_margin_g({ds.press_margin_g}) は 0 超・target_decel_g"
        f"({ds.target_decel_g}) 未満",
    )
    need(
        ds.target_decel_g < ds.release_above_g <= v.max_decel_g,
        f"decel_stop は target_decel_g({ds.target_decel_g}) < release_above_g"
        f"({ds.release_above_g}) <= vehicle.max_decel_g({v.max_decel_g}) にしてください",
    )
    need(0.0 < ds.step_mm <= 5.0, f"decel_stop.step_mm が範囲外(0<mm<=5): {ds.step_mm}")
    need(ds.dwell_s > 0.0, "decel_stop.dwell_s は正値")
    need(ds.slope_window_s > 0.0, "decel_stop.slope_window_s は正値")
    need(ds.approach_margin_pct >= 0.0, "decel_stop.approach_margin_pct は 0 以上")
    need(ds.timeout_s > 0.0, "decel_stop.timeout_s は正値")
    need(ds.pi_slope_window_s > 0.0, "decel_stop.pi_slope_window_s は正値")
    need(0.0 < ds.p_fraction <= 1.0, f"decel_stop.p_fraction は 0 超 1 以下: {ds.p_fraction}")
    need(
        ds.default_local_gain_g_per_pct > 0.0,
        "decel_stop.default_local_gain_g_per_pct は正値",
    )
    need(ds.default_lag_s > 0.0, "decel_stop.default_lag_s は正値")
    need(ds.ti_lag_multiple > 0.0, "decel_stop.ti_lag_multiple は正値")

    k = cfg.kpi
    need(k.max_abs_deviation_kmh > 0.0, "kpi.max_abs_deviation_kmh は正値")
    need(k.p95_deviation_kmh > 0.0, "kpi.p95_deviation_kmh は正値")
    need(
        k.p95_deviation_kmh <= k.max_abs_deviation_kmh,
        f"kpi.p95_deviation_kmh({k.p95_deviation_kmh}) が "
        f"max_abs_deviation_kmh({k.max_abs_deviation_kmh}) を超えています",
    )
    need(k.reversal_band_kmh > 0.0, "kpi.reversal_band_kmh は正値")
    need(k.reversal_window_s > 0.0, "kpi.reversal_window_s は正値")
    need(k.reversal_limit_per_window > 0.0, "kpi.reversal_limit_per_window は正値")
    need(k.pedal_reversal_hyst_pct > 0.0, "kpi.pedal_reversal_hyst_pct は正値")
    need(k.pedal_reversal_limit_per_s > 0.0, "kpi.pedal_reversal_limit_per_s は正値")
    need(k.pedal_reversal_window_s > 0.0, "kpi.pedal_reversal_window_s は正値")
    need(
        k.pedal_reversal_window_limit_per_s >= k.pedal_reversal_limit_per_s,
        f"kpi.pedal_reversal_window_limit_per_s({k.pedal_reversal_window_limit_per_s}) が "
        f"pedal_reversal_limit_per_s({k.pedal_reversal_limit_per_s}) を下回っています",
    )
    need(
        0.0 <= k.pedal_reversal_min_window_s <= k.pedal_reversal_window_s,
        "kpi.pedal_reversal_min_window_s は 0 以上・pedal_reversal_window_s 以下",
    )
    need(k.pedal_overlap_margin_pct >= 0.0, "kpi.pedal_overlap_margin_pct は 0 以上")

    o = cfg.output
    need(bool(o.results_dir.strip()), "output.results_dir が空です")
    need(o.csv_interval_s > 0.0, "output.csv_interval_s は正値")
    need(
        o.csv_interval_s >= cfg.control.log_interval_ms / 1000.0,
        f"output.csv_interval_s({o.csv_interval_s}s) が制御ログ周期"
        f"({cfg.control.log_interval_ms}ms)より短く、補間しないと埋められません",
    )
    need(o.print_interval_s > 0.0, "output.print_interval_s は正値")

    need(bool(cfg.hardware.settings_path.strip()), "hardware.settings_path が空です")

    chk = cfg.checks
    need(
        not (chk.pre_ups and not chk.init_ups),
        "checks.pre_ups が true なのに checks.init_ups が false です"
        "（UPS 監視を開始しないため残量が取得できません。両方 true か両方 false にしてください）",
    )

    bt = cfg.buttons
    for name in (
        "start_short_press_s", "start_long_press_s", "shift_press_s", "after_press_wait_s",
        "accel_tap_on_s", "accel_tap_off_s", "n_hold_gap_s", "d_press_at_s", "no_speed_abort_s",
        "no_speed_kmh",
    ):
        need(getattr(bt, name) > 0.0, f"buttons.{name} は正値")
    need(bt.accel_tap_opening_pct > 0.0, "buttons.accel_tap_opening_pct は正値")
    need(bt.maintenance_tap_count >= 1, "buttons.maintenance_tap_count は 1 以上")
    # 2 s 未満は RLY-OFF に届かず、5 s 以上は IGN-OFF まで進む（資料の表 2 の区切り）
    need(
        2.0 <= bt.start_long_press_s < 5.0,
        f"buttons.start_long_press_s が範囲外(2<=s<5): {bt.start_long_press_s}",
    )
    _validate_servo_map(bt, problems)
    return problems


def _validate_servo_map(bt: ButtonsSection, problems: list[str]) -> None:
    """buttons.servo_map（ボタン → ch・基準からの角度）の形と値域。"""
    keys = ("start", "P", "N", "D")
    rest = bt.servo_rest_angle_deg
    if not 0.0 <= rest <= 180.0:
        problems.append(f"buttons.servo_rest_angle_deg が範囲外(0<=deg<=180): {rest}")
    missing = [k for k in keys if k not in bt.servo_map]
    extra = sorted(set(bt.servo_map) - set(keys))
    if missing:
        problems.append(f"buttons.servo_map に {', '.join(missing)} がありません")
    if extra:
        problems.append(f"buttons.servo_map に未知のボタン: {', '.join(extra)}")
    seen: dict[tuple[int, float], str] = {}
    for key in keys:
        item = bt.servo_map.get(key)
        if item is None:
            continue
        label = f"buttons.servo_map.{key}"
        ch, off = item.get("channel"), item.get("offset_deg")
        if set(item) - {"channel", "offset_deg"}:
            problems.append(f"{label} に未知のキー（channel・offset_deg だけ）")
            continue
        if isinstance(ch, bool) or not isinstance(ch, int) or not 0 <= ch <= 15:
            problems.append(f"{label}.channel は 0〜15 の整数: {ch!r}")
            continue
        if isinstance(off, bool) or not isinstance(off, int | float):
            problems.append(f"{label}.offset_deg は数値: {off!r}")
            continue
        if off == 0:
            problems.append(f"{label}.offset_deg は 0 以外（基準のままでは押せない）")
        angle = rest + float(off)
        if not 0.0 <= angle <= 180.0:
            problems.append(f"{label}: 基準＋角度が 0〜180° の外: {angle:g}")
        prev = seen.get((ch, angle))
        if prev is not None:
            problems.append(f"{label} は {prev} と同じ ch・同じ角度")
        seen[(ch, angle)] = key


def _validate_features(ft: FeaturesSection) -> list[str]:
    """features の値域（yaml に残るのは h0_s だけ）。"""
    problems: list[str] = []
    if ft.h0_s <= 0.0:
        problems.append("features.h0_s は 0 より大きい値にしてください")
    return problems


def _validate_curve(
    label: str,
    speeds: list[float],
    values: dict[str, list[float]],
    *,
    allow_zero_at: str | None = None,
) -> list[str]:
    """速度グリッドと値列の長さ・単調性を検証する。空（未同定）は合格。

    値は正値で持つ規約だが、`allow_zero_at`（"first" または "last"）を指定すると、その
    端点だけ厳密に 0.0 のときに限り例外として許す（負値はどの位置でも不正のまま）。
    段2.5（ProblemReport_20260916）: coast_decel_kmhs の先頭・creep_accel_kmhs の末尾は
    クリープ平衡点（free_accel_at=0 の定義値）として意図的に 0.0 を置くための例外
    （呼び出し側のコメント参照）。それ以外の値列（pedal_gain 等）には渡さない。
    """
    problems: list[str] = []
    if not speeds and not any(values.values()):
        return problems
    if speeds != sorted(speeds):
        problems.append(f"{label}_speeds_kmh が昇順ではありません: {speeds}")
    for name, vals in values.items():
        suffix = f".{name}" if name else "_kmhs"
        if len(vals) != len(speeds):
            problems.append(
                f"{label}{suffix} の点数({len(vals)}) が速度グリッド({len(speeds)}) と不一致"
            )
        checked = list(vals)
        if allow_zero_at == "first" and checked and checked[0] == 0.0:
            checked = checked[1:]  # 先頭の平衡点（厳密に 0.0）だけ検査から除く
        elif allow_zero_at == "last" and checked and checked[-1] == 0.0:
            checked = checked[:-1]  # 末尾の平衡点（厳密に 0.0）だけ検査から除く
        if any(v <= 0.0 for v in checked):
            note = "（正値で持つ規約。端点の 0.0 は平衡点として例外）" if allow_zero_at else (
                "（正値で持つ規約）"
            )
            problems.append(f"{label}{suffix} に 0 以下の値があります{note}")
    return problems


# ─────────────────────────────────────────────────────────────────────
# コメントを保った書き戻し
# ─────────────────────────────────────────────────────────────────────

_KEY_RE = re.compile(r"^(?P<indent>[ ]*)(?P<key>[A-Za-z_][A-Za-z0-9_]*):(?P<rest>.*)$")


def update_yaml_values(path: Path, updates: dict[str, Any]) -> list[str]:
    """`{"pid.kp": 4.76}` のドット区切りキーで、対象行の値だけを書き換える。

    行の並び・インデント・コメントはそのまま残す。対象キーが見つからない、
    またはブロック形式のリスト（`- 1.0`）だった場合は ConfigError。
    書き込み後に読み直して値が一致することを確認する。
    """
    if not updates:
        return []
    lines = path.read_text(encoding="utf-8").splitlines(keepends=True)
    stack: list[tuple[int, str]] = []
    remaining = dict(updates)
    changed: list[str] = []

    for i, line in enumerate(lines):
        m = _KEY_RE.match(line.rstrip("\n"))
        if m is None:
            continue
        indent = len(m.group("indent"))
        while stack and stack[-1][0] >= indent:
            stack.pop()
        dotted = ".".join([k for _, k in stack] + [m.group("key")])
        stack.append((indent, m.group("key")))
        if dotted not in remaining:
            continue
        value_text, comment = _split_comment(m.group("rest"))
        if not value_text.strip():
            raise ConfigError(f"{dotted} は入れ子のマッピングで、値を書き換えられません")
        new_value = _format_value(remaining.pop(dotted))
        newline = "\n" if line.endswith("\n") else ""
        lines[i] = f"{m.group('indent')}{m.group('key')}: {new_value}{comment}{newline}"
        changed.append(f"{dotted}: {value_text.strip()} -> {new_value}")

    if remaining:
        raise ConfigError(
            "設定ファイルに次のキーが見つかりません（ブロック形式のリストは非対応）: "
            + ", ".join(sorted(remaining))
        )

    path.write_text("".join(lines), encoding="utf-8")
    _verify_written(path, updates)
    return changed


def _split_comment(rest: str) -> tuple[str, str]:
    """`" 1.0  # コメント"` を `(" 1.0", "  # コメント")` に分ける。

    引用符・角括弧の内側の `#` はコメント開始とみなさない。
    """
    depth = 0
    quote: str | None = None
    for i, ch in enumerate(rest):
        if quote is not None:
            if ch == quote:
                quote = None
            continue
        if ch in "\"'":
            quote = ch
        elif ch in "[{":
            depth += 1
        elif ch in "]}":
            depth -= 1
        elif ch == "#" and depth == 0 and (i == 0 or rest[i - 1] in " \t"):
            return rest[:i].rstrip(), "  " + rest[i:].rstrip()
    return rest.rstrip(), ""


def _format_value(value: Any) -> str:
    """YAML の 1 行値として書ける形へ整形する（リストは flow 形式）。"""
    if isinstance(value, bool):
        return "true" if value else "false"
    if isinstance(value, int):
        return str(value)
    if isinstance(value, float):
        return _format_float(value)
    if isinstance(value, str):
        return _format_str(value)
    if isinstance(value, list | tuple):
        return "[" + ", ".join(_format_value(v) for v in value) + "]"
    if value is None:
        return "null"
    raise ConfigError(f"YAML の 1 行値へ整形できない型です: {type(value).__name__}")


def _format_float(value: float) -> str:
    """有効桁 6 桁に丸め、必ず小数点を含む表記にする（int と誤読させない）。"""
    text = f"{value:.6g}"
    if "e" in text or "E" in text or "inf" in text or "nan" in text:
        return repr(value)
    if "." not in text:
        text += ".0"
    return text


def _format_str(value: str) -> str:
    """カンマ・コロン・`#` を含む文字列は二重引用符で囲む。"""
    if value == "" or any(ch in value for ch in ",:#[]{}\"'\n") or value.strip() != value:
        escaped = value.replace("\\", "\\\\").replace('"', '\\"')
        return f'"{escaped}"'
    return value


def _verify_written(path: Path, updates: dict[str, Any]) -> None:
    """書き込んだ値が読み直しで一致するか確認する（整形バグの早期検出）。"""
    raw = yaml.safe_load(path.read_text(encoding="utf-8"))
    for dotted, expected in updates.items():
        node: Any = raw
        for part in dotted.split("."):
            node = node[part]
        if isinstance(expected, float) and isinstance(node, int | float):
            # _format_float は有効 6 桁に丸めるので、相対 1e-5 までは丸め誤差として許す
            if abs(float(node) - expected) > max(1e-9, abs(expected) * 1e-5):
                raise ConfigError(f"書き戻し検証に失敗: {dotted} = {node} (期待 {expected})")
        elif isinstance(expected, list | tuple):
            if len(node) != len(expected):
                raise ConfigError(f"書き戻し検証に失敗: {dotted} の点数不一致")
        elif node != expected:
            raise ConfigError(f"書き戻し検証に失敗: {dotted} = {node!r} (期待 {expected!r})")
