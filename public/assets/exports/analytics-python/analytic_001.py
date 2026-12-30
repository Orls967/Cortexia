"""ANALYTIC-001: Zero-Phase Butterworth IIR Bandpass/Lowpass/Highpass/Notch Filter.

Recomputes the method with NumPy/SciPy on the test data of the CORTEXIA library
and compares the result with the values from the app's own TypeScript kernel.

Usage: python analytic_001.py [gt-analytic-001.json]
"""
import json
import sys
from pathlib import Path

import numpy as np
from scipy import signal


def compute(d):
    x, fs = np.array(d["signal"]), d["samplingRateHz"]
    # Band-pass as a high-pass followed by a low-pass, run forward and backward (zero phase).
    sos = np.vstack([signal.butter(4, d["lowHz"], "highpass", fs=fs, output="sos"), signal.butter(4, d["highHz"], "lowpass", fs=fs, output="sos")])
    y = signal.sosfiltfilt(sos, x, padtype="odd", padlen=192)
    return {"filtered": y[::16], "rms": np.sqrt(np.mean(y**2))}


def main():
    default = Path(__file__).resolve().parents[2] / "samples" / "analytics-groundtruth" / "gt-analytic-001.json"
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
