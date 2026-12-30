"""ANALYTIC-006: Complex Morlet Wavelet Time-Frequency Decomposition.

Recomputes the method with NumPy/SciPy on the test data of the CORTEXIA library
and compares the result with the values from the app's own TypeScript kernel.

Usage: python analytic_006.py [gt-analytic-006.json]
"""
import json
import sys
from pathlib import Path

import numpy as np


def compute(d):
    x, fs = np.array(d["signal"]), d["samplingRateHz"]
    n = x.size
    nfft = 2 ** int(np.ceil(np.log2(2 * n)))
    spectrum, f = np.fft.fft(x - x.mean(), nfft), np.arange(nfft) * fs / nfft
    out = []
    for f0 in d["frequenciesHz"]:
        g = np.where(f <= fs / 2, 2 * np.exp(-((f - f0) ** 2) / (2 * (f0 / d["cycles"]) ** 2)), 0)
        out.append(np.mean(np.abs(np.fft.ifft(spectrum * g)[n // 4:3 * n // 4]) ** 2))
    return {"meanPower": out, "bestFrequencyHz": d["frequenciesHz"][int(np.argmax(out))]}


def main():
    default = Path(__file__).resolve().parents[2] / "samples" / "analytics-groundtruth" / "gt-analytic-006.json"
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
