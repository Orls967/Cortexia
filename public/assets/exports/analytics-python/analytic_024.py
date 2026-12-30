"""ANALYTIC-024: Two-Sample Permutation Test & Benjamini-Hochberg FDR Correction.

Recomputes the method with NumPy/SciPy on the test data of the CORTEXIA library
and compares the result with the values from the app's own TypeScript kernel.

Usage: python analytic_024.py [gt-analytic-024.json]
"""
import json
import sys
from pathlib import Path

import numpy as np
from scipy import stats


def compute(d):
    a, b = np.array(d["groupA"]), np.array(d["groupB"])
    rng = np.random.default_rng(42)
    pool, n, obs = np.concatenate([a, b]), a.size, a.mean() - b.mean()
    perm = np.array([(lambda s: s[:n].mean() - s[n:].mean())(rng.permutation(pool)) for _ in range(20000)])
    p = np.array(d["pValues"])
    order = np.argsort(p)
    q = np.minimum.accumulate((p[order] * p.size / np.arange(1, p.size + 1))[::-1])[::-1]
    adjusted = np.empty_like(q)
    adjusted[order] = np.minimum(q, 1)
    return {"meanDifference": obs, "permutationP": (np.sum(np.abs(perm) >= abs(obs) - 1e-12) + 1) / 20001, "welchT": stats.ttest_ind(a, b, equal_var=False)[0], "adjustedP": adjusted, "discoveries": int(np.sum(adjusted <= 0.05))}


def main():
    default = Path(__file__).resolve().parents[2] / "samples" / "analytics-groundtruth" / "gt-analytic-024.json"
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
