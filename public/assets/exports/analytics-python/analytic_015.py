"""ANALYTIC-015: Population Synchrony (chi), Phase-Locking Value (PLV) & Coherence.

Recomputes the method with NumPy/SciPy on the test data of the CORTEXIA library
and compares the result with the values from the app's own TypeScript kernel.

Usage: python analytic_015.py [gt-analytic-015.json]
"""
import json
import sys
from pathlib import Path

import numpy as np
from scipy import signal


def compute(d):
    x, y, fs = np.array(d["x"]), np.array(d["y"]), d["samplingRateHz"]
    dphi = np.angle(signal.hilbert(x)) - np.angle(signal.hilbert(y))
    trim = int(x.size * 0.05)
    plv = abs(np.mean(np.exp(1j * dphi[trim:x.size - trim])))
    n = d["segmentLength"]
    f, c = signal.coherence(x, y, fs, window=np.hanning(n), nperseg=n, noverlap=n // 2, detrend="constant")
    both = np.array([x, y])
    chi = np.sqrt(both.mean(axis=0).var() / both.var(axis=1).mean())
    return {"plv": plv, "coherenceAt10Hz": c[np.argmin(abs(f - 10))], "chi": chi}


def main():
    default = Path(__file__).resolve().parents[2] / "samples" / "analytics-groundtruth" / "gt-analytic-015.json"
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
