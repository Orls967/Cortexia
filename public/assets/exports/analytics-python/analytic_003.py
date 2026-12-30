"""ANALYTIC-003: Discrete Fourier Transform (DFT / Radix-2 FFT).

Recomputes the method with NumPy/SciPy on the test data of the CORTEXIA library
and compares the result with the values from the app's own TypeScript kernel.

Usage: python analytic_003.py [gt-analytic-003.json]
"""
import json
import sys
from pathlib import Path

import numpy as np


def compute(d):
    x, fs = np.array(d["signal"]), d["samplingRateHz"]
    w = np.hanning(x.size)
    amp = 2 * np.abs(np.fft.rfft((x - x.mean()) * w)) / w.sum()
    f = np.fft.rfftfreq(x.size, 1 / fs)
    order = np.argsort(amp)[::-1]
    return {"peakFrequencyHz": f[order[0]], "peakAmplitude": amp[order[0]]}


def main():
    default = Path(__file__).resolve().parents[2] / "samples" / "analytics-groundtruth" / "gt-analytic-003.json"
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
