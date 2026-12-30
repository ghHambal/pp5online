"""Run teacher feedback SQL regression tests in a disposable local PostgreSQL cluster (never production)."""
from pathlib import Path
import os
import shutil
import subprocess
import tempfile


def pg_bin(name: str) -> str:
    return shutil.which(name) or f"/opt/homebrew/bin/{name}"


def run(args):
    env = {**os.environ, "LC_ALL": "C"}
    result = subprocess.run(args, text=True, capture_output=True, check=False, env=env)
    if result.returncode:
        raise RuntimeError(result.stdout + "\n" + result.stderr)
    return result.stdout


with tempfile.TemporaryDirectory(prefix="tfb-", dir="/tmp") as root:
    data = root + "/data"
    log_path = root + "/postgres.log"
    run([pg_bin("initdb"), "-D", data, "-A", "trust", "--no-locale", "-E", "UTF8"])
    try:
        run([pg_bin("pg_ctl"), "-D", data, "-l", log_path, "-o",
             f"-k {root} -p 55441 -c listen_addresses=", "-w", "start"])
    except RuntimeError as exc:
        log_text = Path(log_path).read_text() if Path(log_path).exists() else ""
        raise RuntimeError(f"{exc}\n--- postgres.log ---\n{log_text}") from exc
    try:
        output = run([pg_bin("psql"), "-h", root, "-p", "55441", "-d", "postgres", "-X",
                      "-v", "ON_ERROR_STOP=1", "-f",
                      str(Path(__file__).with_name("teacher-feedback.sql"))])
        print(output[-1200:])
    finally:
        run([pg_bin("pg_ctl"), "-D", data, "-m", "fast", "-w", "stop"])
