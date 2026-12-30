"""ANALYTIC-005: Short-Time Fourier Transform (STFT) Time-Frequency Spectrogram.

Recomputes the method with NumPy/SciPy on the test data of the CORTEXIA library
and compares the result with the values from the app's own TypeScript kernel.

Usage: python analytic_005.py [gt-analytic-005.json]
"""
import json
import sys
from pathlib import Path

import numpy as np


def compute(d):
    x, fs, n, hop = np.array(d["signal"]), d["samplingRateHz"], d["windowLength"], d["hop"]
    w = np.hanning(n)
    starts = np.arange(0, x.size - n + 1, hop)
    f = np.fft.rfftfreq(n, 1 / fs)
    # The signal is a chirp, so the peak frequency of successive windows rises.
    peaks = [f[np.argmax(np.abs(np.fft.rfft((x[s:s + n] - x[s:s + n].mean()) * w))**2)] for s in starts]
    return {"windows": len(starts), "peakFrequencyHz": peaks}


def main():
    default = Path(__file__).resolve().parents[2] / "samples" / "analytics-groundtruth" / "gt-analytic-005.json"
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
