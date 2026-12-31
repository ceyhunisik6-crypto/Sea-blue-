from pathlib import Path
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[2]
PATCH = ROOT / "miras-android" / "patches" / "yerin_alti_story.py"

with tempfile.TemporaryDirectory() as temp:
    fixture = Path(temp) / "index.html"
    fixture.write_text(
        '<html><head><title>test</title></head><body><script>init3D(); menu();</script></body></html>',
        encoding="utf-8",
    )
    result = subprocess.run(
        [sys.executable, str(PATCH), str(fixture)],
        capture_output=True,
        text=True,
        check=False,
    )
    if result.returncode != 0:
        raise SystemExit(
            "YERİN ALTI story patch must complete on a valid HTML fixture.\n"
            + result.stdout
            + result.stderr
        )
    output = fixture.read_text(encoding="utf-8")
    assert "YERIN ALTI STORY AND WORLD ENGINE V1" in output
    assert "yerinNav" in output
    print("PASS: YERİN ALTI story patch completes and injects its engine")
