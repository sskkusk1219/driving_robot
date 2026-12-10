#!/usr/bin/env bash
# Local launcher (run directly on the Pi, no SSH). Equivalent of scripts/raspi5_webui_real_hw.bat.
# Starts the production WebUI with real hardware (actuators, CAN, GPIO).
# Runs inside tmux: keeps running even if this terminal window is closed.
# If session "robot" already exists, reattach to it instead of starting a second instance (-A).
# Also opens the WebUI in the default browser once the server is up (disable: NO_BROWSER=1).
# Stop: Ctrl+C  /  Detach (keep running): press Ctrl+b, release, then d

PROJECT_DIR="$(cd "$(dirname "$(readlink -f "$0")")/.." && pwd)"
URL="http://localhost:8080/static/index.html"

# Open the browser in the background once the server responds (waits up to 60 s).
# Skipped when there is no desktop (e.g. SSH) or when NO_BROWSER=1.
if [ -n "${DISPLAY}${WAYLAND_DISPLAY}" ] && [ "${NO_BROWSER:-0}" != "1" ]; then
    setsid bash -c 'for _ in $(seq 60); do
        if curl -s -o /dev/null "$1"; then exec xdg-open "$1"; fi
        sleep 1
    done' _ "$URL" >/dev/null 2>&1 < /dev/null &
fi

tmux new-session -A -s robot "set -- \$(hostname -I); echo; echo Open in browser:; echo   http://localhost:8080/static/index.html; echo   http://raspi5-16gb.local:8080/static/index.html; echo   http://\$1:8080/static/index.html; echo; cd '$PROJECT_DIR' && DRIVING_ROBOT_USE_REAL_HW=1 DATABASE_URL=postgresql://localhost/driving_robot .venv/bin/uvicorn src.web.app:app --host 0.0.0.0 --port 8080; echo; echo Stopped. Press Enter to close.; read _"
