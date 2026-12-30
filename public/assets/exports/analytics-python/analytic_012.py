"""ANALYTIC-012: Peri-Stimulus Time Histogram (PSTH).

Recomputes the method with NumPy/SciPy on the test data of the CORTEXIA library
and compares the result with the values from the app's own TypeScript kernel.

Usage: python analytic_012.py [gt-analytic-012.json]
"""
import json
import sys
from pathlib import Path

import numpy as np


def compute(d):
    spikes, b = np.array(d["spikeTimesMs"]), d["binMs"]
    n = round((d["preMs"] + d["postMs"]) / b)
    counts = np.zeros(n)
    for t in d["triggersMs"]:
        k = np.floor((spikes - t + d["preMs"]) / b).astype(int)
        np.add.at(counts, k[(k >= 0) & (k < n)], 1)
    rate = counts * 1000 / (len(d["triggersMs"]) * b)
    return {"rateHz": rate, "peakTimeMs": -d["preMs"] + (np.argmax(rate) + 0.5) * b}


def main():
    default = Path(__file__).resolve().parents[2] / "samples" / "analytics-groundtruth" / "gt-analytic-012.json"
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
