"""ANALYTIC-007: Event-Related Potential (ERP) Time-Locked Trial Averaging.

Recomputes the method with NumPy/SciPy on the test data of the CORTEXIA library
and compares the result with the values from the app's own TypeScript kernel.

Usage: python analytic_007.py [gt-analytic-007.json]
"""
import json
import sys
from pathlib import Path

import numpy as np


def compute(d):
    x, fs = np.array(d["signal"]), d["samplingRateHz"]
    pre, post = round(d["preMs"] * fs / 1000), round(d["postMs"] * fs / 1000)
    trials = np.array([x[t - pre:t + post + 1] - x[t - pre:t + 1].mean() for t in d["triggerSamples"]])
    mean = trials.mean(axis=0)
    sem = trials.std(axis=0, ddof=1) / np.sqrt(len(trials))
    peak = int(np.argmax(mean))
    return {"trials": len(trials), "peakLatencyMs": (peak - pre) * 1000 / fs, "peakAmplitude": mean[peak], "semAtPeak": sem[peak]}


def main():
    default = Path(__file__).resolve().parents[2] / "samples" / "analytics-groundtruth" / "gt-analytic-007.json"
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
