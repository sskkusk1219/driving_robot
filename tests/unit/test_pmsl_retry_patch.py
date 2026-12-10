"""差し替え 13（patches.install_pmsl_retry）: PMSL の応答遅れをやり直す。"""

from __future__ import annotations

import asyncio
import logging

import pytest
from pymodbus.exceptions import ModbusIOException

from src.robot import patches
from src.robot.core.actuator_driver import ActuatorDriver


class _Fake:
    _axis_name = "brake"

    def __init__(self, fail_times: int, exc: BaseException | None = None) -> None:
        self.fail_times = fail_times
        self.exc = exc
        self.calls = 0
        self.flushes = 0

    def _flush_input_buffer(self) -> None:
        self.flushes += 1


@pytest.fixture
def wrapped(monkeypatch: pytest.MonkeyPatch):
    orig = ActuatorDriver.__dict__["enable_modbus_control"]

    async def fake_orig(self: _Fake) -> None:
        self.calls += 1
        if self.exc is not None:
            raise self.exc
        if self.calls <= self.fail_times:
            raise ModbusIOException("No response received after 3 retries")

    monkeypatch.setattr(ActuatorDriver, "enable_modbus_control", fake_orig)

    async def no_sleep(_s: float) -> None:
        return None

    monkeypatch.setattr(patches.asyncio, "sleep", no_sleep)
    patches.install_pmsl_retry()
    yield ActuatorDriver.enable_modbus_control
    ActuatorDriver.enable_modbus_control = orig  # type: ignore[method-assign]


async def test_retry_succeeds_second_time(wrapped, caplog: pytest.LogCaptureFixture) -> None:
    fake = _Fake(fail_times=1)
    with caplog.at_level(logging.WARNING, logger=patches.__name__):
        await wrapped(fake)
    assert fake.calls == 2
    assert fake.flushes == 1
    msgs = [r.getMessage() for r in caplog.records if r.levelno == logging.WARNING]
    assert len(msgs) == 2
    assert "やり直します" in msgs[0]
    assert "軸 brake" in msgs[0]
    assert "1 回目で通りました" in msgs[1]


async def test_all_fail_raises(wrapped) -> None:
    fake = _Fake(fail_times=99)
    with pytest.raises(ModbusIOException):
        await wrapped(fake)
    assert fake.calls == 1 + patches.PMSL_RETRY_MAX


async def test_cancelled_error_propagates_immediately(wrapped) -> None:
    fake = _Fake(fail_times=0, exc=asyncio.CancelledError())
    with pytest.raises(asyncio.CancelledError):
        await wrapped(fake)
    assert fake.calls == 1


def test_install_is_idempotent(wrapped) -> None:
    first = ActuatorDriver.enable_modbus_control
    patches.install_pmsl_retry()
    assert ActuatorDriver.enable_modbus_control is first
