#!/usr/bin/env bash
# scripts/setup_ups_udev.sh
#
# UPS の USB シリアル変換器（Prolific PL2303）がつながった（つなぎ直された）ときに、
# NUT のドライバ nut-driver@apcups を自動で再起動する udev ルールを入れる。
# NUT の apcsmart は USB をつなぎ直すと古いポートを握ったまま復帰せず、upsc が
# "Data stale" になり、WebUI の初期化が UPS 通信チェックで止まる（2026-12-10 に 2 回）。
#
# 使い方: sudo bash scripts/setup_ups_udev.sh
set -euo pipefail

RULE=/etc/udev/rules.d/99-driving-robot-ups.rules
cat > "$RULE" <<'RULE_EOF'
# UPS (APC Smart-UPS) の PL2303 USB シリアルがつながったら NUT ドライバを再起動する（driving_robot scripts/setup_ups_udev.sh）
ACTION=="add", SUBSYSTEM=="tty", ATTRS{idVendor}=="067b", ATTRS{idProduct}=="2303", RUN+="/usr/bin/systemctl --no-block restart nut-driver@apcups.service"
RULE_EOF
udevadm control --reload-rules
echo "installed: $RULE"
