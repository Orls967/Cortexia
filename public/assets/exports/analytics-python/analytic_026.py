"""ANALYTIC-026: Akaike & Bayesian Information Criterion (AIC / BIC) Model Selection.

Recomputes the method with NumPy/SciPy on the test data of the CORTEXIA library
and compares the result with the values from the app's own TypeScript kernel.

Usage: python analytic_026.py [gt-analytic-026.json]
"""
import json
import sys
from pathlib import Path

import numpy as np


def compute(d):
    x, y = np.array(d["x"]), np.array(d["y"])
    n, aic, bic = x.size, [], []
    for degree in (1, 2, 3):
        sse = np.sum((y - np.polyval(np.polyfit(x, y, degree), x)) ** 2)
        ll, k = -0.5 * n * (np.log(2 * np.pi * sse / n) + 1), degree + 2  # coefficients plus the noise variance
        aic.append(2 * k - 2 * ll)
        bic.append(k * np.log(n) - 2 * ll)
    w = np.exp(-0.5 * (np.array(aic) - min(aic)))
    return {"aic": aic, "bic": bic, "akaikeWeights": w / w.sum(), "bestDegree": int(np.argmin(bic)) + 1}


def main():
    default = Path(__file__).resolve().parents[2] / "samples" / "analytics-groundtruth" / "gt-analytic-026.json"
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
