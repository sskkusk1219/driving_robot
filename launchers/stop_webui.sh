#!/usr/bin/env bash
# Stops the WebUI running in tmux session "robot" (mouse-only alternative to Ctrl+C).
# 1) sends Ctrl+C so uvicorn shuts down normally, 2) closes the tmux session.
SESSION="${ROBOT_SESSION:-robot}"
if ! tmux has-session -t "$SESSION" 2>/dev/null; then
    echo "WebUI is not running."
    sleep 2
    exit 0
fi
echo "Stopping WebUI..."
tmux send-keys -t "$SESSION" C-c
sleep 3
tmux kill-session -t "$SESSION" 2>/dev/null
echo "Stopped."
sleep 2
