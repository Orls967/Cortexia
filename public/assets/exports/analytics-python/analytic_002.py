"""ANALYTIC-002: Linear-Phase Windowed-Sinc FIR Digital Filter.

Recomputes the method with NumPy/SciPy on the test data of the CORTEXIA library
and compares the result with the values from the app's own TypeScript kernel.

Usage: python analytic_002.py [gt-analytic-002.json]
"""
import json
import sys
from pathlib import Path

import numpy as np
from scipy import signal


def compute(d):
    x, fs, m = np.array(d["signal"]), d["samplingRateHz"], d["taps"]
    lowpass = lambda fc: signal.firwin(m, fc, window="hamming", fs=fs)
    # firwin uses a symmetric Hamming window; the band-pass is the difference of two low-pass filters.
    h = lowpass(d["highHz"]) - lowpass(d["lowHz"])
    y = np.convolve(np.pad(x, m // 2, mode="reflect"), h, mode="valid")
    return {"filtered": y[::16], "gainAtCentre": abs(np.sum(h * np.exp(-2j * np.pi * d["centreHz"] / fs * np.arange(m))))}


def main():
    default = Path(__file__).resolve().parents[2] / "samples" / "analytics-groundtruth" / "gt-analytic-002.json"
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
