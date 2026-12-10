#!/usr/bin/env bash
# Creates double-clickable launchers on the desktop. Run once: bash launchers/install_desktop.sh
set -e
LAUNCHER_DIR="$(cd "$(dirname "$(readlink -f "$0")")" && pwd)"
DESKTOP_DIR="$(xdg-user-dir DESKTOP 2>/dev/null || echo "$HOME/Desktop")"
mkdir -p "$DESKTOP_DIR"
chmod +x "$LAUNCHER_DIR/run_webui.sh" "$LAUNCHER_DIR/stop_webui.sh"

make_entry() {  # $1=file name, $2=display name, $3=script
    local path="$DESKTOP_DIR/$1.desktop"
    cat > "$path" <<ENTRY
[Desktop Entry]
Type=Application
Name=$2
Exec=$LAUNCHER_DIR/$3
Terminal=true
Icon=utilities-terminal
ENTRY
    chmod +x "$path"
    gio set "$path" metadata::trusted true 2>/dev/null || true
    echo "created: $path"
}

make_entry Robot_WebUI      "Driving Robot WebUI (real HW)" run_webui.sh
make_entry Robot_WebUI_stop "Driving Robot WebUI STOP"      stop_webui.sh
