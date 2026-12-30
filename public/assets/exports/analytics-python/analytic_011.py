"""ANALYTIC-011: Fano Factor Spike-Count Variability Analysis.

Recomputes the method with NumPy/SciPy on the test data of the CORTEXIA library
and compares the result with the values from the app's own TypeScript kernel.

Usage: python analytic_011.py [gt-analytic-011.json]
"""
import json
import sys
from pathlib import Path

import numpy as np


def compute(d):
    out = {}
    for w in d["windowsMs"]:
        n = int(d["durationMs"] // w)
        c, _ = np.histogram(d["spikeTimesMs"], np.arange(n + 1) * w)
        out[f"fano{w}ms"] = c.var(ddof=1) / c.mean()
    return out


def main():
    default = Path(__file__).resolve().parents[2] / "samples" / "analytics-groundtruth" / "gt-analytic-011.json"
    case = json.loads(Path(sys.argv[1] if len(sys.argv) > 1 else default).read_text())
    result, failed = compute(case["input"]), 0
    for key, want in case["expected"].items():
        got, ref = np.asarray(result[key], float), np.asarray(want["value"], float)
        scale = max(np.abs(ref).max(), 1e-6)
        ok = got.shape == ref.shape and np.abs(got - ref).max() <= want["relativeTolerance"] * scale
        failed += not ok
        shown = f"{got:.6g} (app: {ref:.6g})" if got.ndim == 0 else f"{got.size} values, largest difference {np.abs(got - ref).max():.2g}"
        print(f"{'ok  ' if ok else 'FAIL'} {key}: {shown}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
