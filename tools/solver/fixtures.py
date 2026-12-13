"""Extract only scalar regression values from the archived Python audit.

No wall times, local paths, user identifiers or research project files are copied.
Run only if you have the authorized original audit. The checked-in fixture is
sufficient for the public JavaScript tests.
"""
import argparse, json
from pathlib import Path

WEB = Path(__file__).resolve().parents[2]
p = argparse.ArgumentParser(description=__doc__)
p.add_argument("audit", type=Path, help="Original six-mirror physics verification.json")
p.add_argument("--out", type=Path, default=WEB / "tests/solver/checkpoints.json")
args = p.parse_args()
data = json.loads(args.audit.read_text(encoding="utf-8"))
assert data["all_checks_passed"] and len(data["cases"]) == 13
h = json.loads((WEB / "data/solver/manifest.json").read_text(encoding="utf-8"))
assert data["model_version"] == h["model"]
assert h["weights_sha256"] in data["sources_sha256"].values()
capture = {}
for name, row in data["cases"].items():
    mirrors = [{k: v[k] for k in ("id", "peak_dT_K", "surface_peak_dT_K", "normal_pv_nm",
                                  "fluid_dT_K", "absorbed_W", "liquid_removal_W")}
               for v in row["mirrors"]]
    fields = [{k: v[k] for k in ("field_mm", "rms_nm", "centroid_nm", "cd_nm", "roots",
                                 "contrast_loss", "score", "passed")}
              for v in row["fields"]]
    capture[name] = dict(time_s=row["t_s"], score=row["score"], passed=row["passed"],
                         mirrors=mirrors, fields=fields)
args.out.write_text(json.dumps(capture, ensure_ascii=False, allow_nan=False, indent=2) + "\n", encoding="utf8", newline="\n")
print("Exported", len(capture), "frozen scalar checkpoints.")
