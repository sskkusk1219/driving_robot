"""WebUI の事前変換（src/web/static/dist/）が js/ と食い違っていないことを見張る。

画面の js を直したら `node scripts/build_frontend.js` を実行して dist も更新する。
"""

import shutil
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[2]


@pytest.mark.skipif(shutil.which("node") is None, reason="node が無い")
def test_dist_is_up_to_date() -> None:
    result = subprocess.run(
        ["node", "scripts/build_frontend.js", "--check"],
        cwd=ROOT,
        capture_output=True,
        text=True,
        timeout=120,
    )
    assert result.returncode == 0, result.stderr + result.stdout
