"""ANALYTIC-025: Nonlinear Least-Squares Parameter Estimation & Local Sensitivity Index.

Recomputes the method with NumPy/SciPy on the test data of the CORTEXIA library
and compares the result with the values from the app's own TypeScript kernel.

Usage: python analytic_025.py [gt-analytic-025.json]
"""
import json
import sys
from pathlib import Path

import numpy as np
from scipy.optimize import curve_fit


def compute(d):
    x, y = np.array(d["timeMs"]), np.array(d["response"])
    (amplitude, tau), _ = curve_fit(lambda t, a, tau: a * np.exp(-t / tau), x, y, p0=[1, 10])

    def rate(R):  # closed-form firing rate of the leaky integrate-and-fire neuron
        c = d["lif"]
        drive = c["restMv"] + R * c["currentPa"] * 1e-3
        return 1000 / (c["refractoryMs"] + c["tauMs"] * np.log((drive - c["resetMv"]) / (drive - c["thresholdMv"])))

    R0 = d["lif"]["resistanceMohm"]
    return {"amplitude": amplitude, "tauMs": tau, "rateHz": rate(R0), "sensitivityToR": R0 / rate(R0) * (rate(1.05 * R0) - rate(0.95 * R0)) / (0.1 * R0)}


def main():
    default = Path(__file__).resolve().parents[2] / "samples" / "analytics-groundtruth" / "gt-analytic-025.json"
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
