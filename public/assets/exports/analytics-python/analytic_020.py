"""ANALYTIC-020: Descriptive Statistics, Quantiles & Parametric Distribution Fitting.

Recomputes the method with NumPy/SciPy on the test data of the CORTEXIA library
and compares the result with the values from the app's own TypeScript kernel.

Usage: python analytic_020.py [gt-analytic-020.json]
"""
import json
import sys
from pathlib import Path

import numpy as np
from scipy import stats


def compute(d):
    x = np.array(d["values"])
    mu, sigma = np.log(x).mean(), np.log(x).std()
    q1, median, q3 = np.quantile(x, [0.25, 0.5, 0.75])
    ll = stats.lognorm.logpdf(x, sigma, scale=np.exp(mu)).sum()
    return {"mean": x.mean(), "sd": x.std(ddof=1), "median": median, "iqr": q3 - q1, "skewness": stats.skew(x), "lognormalMu": mu, "lognormalSigma": sigma, "lognormalAic": 4 - 2 * ll}


def main():
    default = Path(__file__).resolve().parents[2] / "samples" / "analytics-groundtruth" / "gt-analytic-020.json"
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
