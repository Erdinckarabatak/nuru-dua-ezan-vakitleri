#!/usr/bin/env python3
"""Test a Nur-u Dua APK on a disposable Android virtual device.

Usage: python3 scripts/test-android-install.py path/to/app-debug.apk --build 53
Defaults to the Android 37.0 Google Play arm64 image on an Apple Silicon Mac.
Only the virtual hardware settings are read from the named template.
No personal data, saved state, account, or permission grant is copied.
"""

import argparse
import os
from pathlib import Path
import re
import subprocess
import tempfile
import time
import uuid


PACKAGE = "com.nurudua.ezanvakitleri"
SERVICES = ("activity", "package", "alarm", "notification", "window",
            "connectivity", "location", "phone")


def require(condition, detail):
    if not condition:
        raise RuntimeError(detail)


def prepare_device(sdk, template, folder, name):
    # Only copy hardware settings. Never inherit disk or snapshot paths.
    source = Path(os.environ.get("ANDROID_AVD_HOME", Path.home() / ".android/avd"))
    ini = (source / (template + ".ini")).read_text()
    path = Path(re.search(r"^path=(.+)$", ini, re.M).group(1))
    config = dict(line.split("=", 1) for line in (path / "config.ini").read_text().splitlines()
                  if "=" in line)
    image = Path(config["image.sysdir.1"])
    require(not image.is_absolute() and ".." not in image.parts and
            (sdk / image / "system.img").is_file(), "Android system image unavailable")
    allowed = ("hw.", "abi.", "tag.", "image.sysdir.", "PlayStore.", "skin.")
    settings = {k: v for k, v in config.items() if k.startswith(allowed)
                and not v.startswith("/") and ".." not in Path(v).parts
                and not k.lower().endswith(".path")}
    settings.update({"AvdId": name, "avd.ini.displayname": name,
                     "hw.cpu.ncore": "3", "hw.ramSize": "3072",
                     "disk.dataPartition.size": "10G"})
    device = folder / (name + ".avd")
    device.mkdir()
    (device / "config.ini").write_text("".join(f"{k}={v}\n" for k, v in settings.items()))
    target = re.search(r"^target=(.+)$", ini, re.M).group(1)
    (folder / (name + ".ini")).write_text(
        f"avd.ini.encoding=UTF-8\npath={device}\ntarget={target}\n")


def test(args, sdk, folder):
    name = "NurTest" + uuid.uuid4().hex[:10]
    prepare_device(sdk, args.template, folder, name)
    serial = "emulator-" + str(args.port)
    adb = sdk / "platform-tools/adb"
    connected = subprocess.check_output([adb, "devices"], text=True)
    require(serial not in connected, f"{serial} is already in use")

    def device(*command, strict=True, timeout=45):
        result = subprocess.run([adb, "-s", serial, *command], timeout=timeout,
                                text=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
        if strict and result.returncode:
            raise RuntimeError(result.stdout[-800:])
        return result.stdout.strip()

    def shell(*command, **options):
        return device("shell", *command, **options)

    def stable(stage):
        require(shell("pidof", "system_server") == server, f"{stage}: system_server restarted")
        for service in SERVICES:
            status = shell("service", "check", service)
            require(status == f"Service {service}: found", f"{stage}: {status}")
        crashes = device("logcat", "-b", "crash", "-d")
        require(not crashes, crashes[:500])
        records = shell("dumpsys", "dropbox")
        incidents = [line for line in records.splitlines() if re.search(
            r"system_server_(?:crash|watchdog|anr)|SYSTEM_RESTART|data_app_(?:crash|anr)", line)]
        require(not incidents, str(incidents[:5]))
        print(f"{stage} OK (system_server {server}, {len(SERVICES)} services)", flush=True)

    def ready(previous_boot=None):
        device("wait-for-device", timeout=150)
        require(device("emu", "avd", "name").splitlines()[0] == name, "Wrong emulator")
        deadline = time.monotonic() + 180
        while time.monotonic() < deadline:
            if shell("getprop", "sys.boot_completed", strict=False) == "1":
                boot = shell("cat", "/proc/sys/kernel/random/boot_id")
                if boot and boot != previous_boot:
                    break
            time.sleep(2)
        else:
            raise TimeoutError("Emulator failed to finish booting")
        pid = shell("pidof", "system_server")
        require(pid.isdigit(), "No stable system_server PID")
        # Boot completion can precede service registration and package scanning.
        time.sleep(20)
        return boot, pid

    def launch(stage):
        info = shell("dumpsys", "package", PACKAGE)
        require(f"versionCode={args.build} " in info, "Unexpected installed build")
        result = shell("am", "start", "-W", "-n", PACKAGE + "/.MainActivity")
        require("Status: ok" in result, result[:400])
        time.sleep(7)
        require(shell("pidof", PACKAGE).isdigit(), "App exited")
        stable(stage)

    environment = dict(os.environ, ANDROID_AVD_HOME=str(folder), ANDROID_SDK_ROOT=str(sdk))
    with (folder / "emulator.log").open("wb") as log:
        process = subprocess.Popen(
            [sdk / "emulator/emulator", "-avd", name, "-port", str(args.port),
             "-no-window", "-no-audio", "-no-boot-anim", "-no-snapshot",
             "-cores", "3", "-memory", "3072", "-gpu", "auto"],
            env=environment, stdout=log, stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL)
        try:
            boot, server = ready()
            stable("Ready")
            require("package:" not in shell("pm", "path", PACKAGE, strict=False),
                    "Expected an empty virtual device")
            for mode, option in [("Clean install", "--no-streaming"), ("Reinstall", "-r")]:
                result = device("install", option, str(args.apk), timeout=180)
                require("Success" in result, result[-400:])
                stable(mode)
                launch(mode + " launch")
                shell("am", "force-stop", PACKAGE)
                launch(mode + " cold start")
            device("reboot")
            time.sleep(8)
            _, server = ready(boot)
            stable("Reboot")
            launch("Launch after reboot")
            print("PASS: installation and service stability only. Audio needs a separate test.")
        finally:
            # This process owns one temporary AVD. Never stop the shared adb server.
            if process.poll() is None:
                process.terminate()
                try:
                    process.wait(timeout=20)
                except subprocess.TimeoutExpired:
                    process.kill()
                    process.wait()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("apk", type=Path)
    parser.add_argument("--build", required=True, type=int)
    parser.add_argument("--template", default="Medium_Phone_API_37.0")
    parser.add_argument("--port", type=int, default=5578)
    options = parser.parse_args()
    require(options.apk.is_file() and options.apk.suffix == ".apk", "Specify an APK")
    require(5554 <= options.port <= 5682 and options.port % 2 == 0, "Invalid emulator port")
    android_sdk = Path(os.environ.get("ANDROID_HOME") or os.environ.get("ANDROID_SDK_ROOT")
                       or Path.home() / "Library/Android/sdk")
    with tempfile.TemporaryDirectory(prefix="nur-test-") as temporary:
        test(options, android_sdk, Path(temporary))
