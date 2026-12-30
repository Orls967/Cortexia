"""ANALYTIC-010: Inter-Spike Interval (ISI) Histogram, CV_ISI & Local CV2.

Recomputes the method with NumPy/SciPy on the test data of the CORTEXIA library
and compares the result with the values from the app's own TypeScript kernel.

Usage: python analytic_010.py [gt-analytic-010.json]
"""
import json
import sys
from pathlib import Path

import numpy as np


def compute(d):
    isi = np.diff(d["spikeTimesMs"])
    return {"meanMs": isi.mean(), "cv": isi.std(ddof=1) / isi.mean(), "cv2": np.mean(2 * np.abs(np.diff(isi)) / (isi[1:] + isi[:-1]))}


def main():
    default = Path(__file__).resolve().parents[2] / "samples" / "analytics-groundtruth" / "gt-analytic-010.json"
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
