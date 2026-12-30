"""ANALYTIC-018: Characteristic Path Length, Global Efficiency & Small-Worldness (sigma_SW).

Recomputes the method with NumPy/SciPy on the test data of the CORTEXIA library
and compares the result with the values from the app's own TypeScript kernel.

Usage: python analytic_018.py [gt-analytic-018.json]
"""
import json
import sys
from pathlib import Path

import numpy as np
from scipy.sparse.csgraph import shortest_path


def compute(d):
    a = (np.array(d["weights"]) != 0).astype(float)
    n, off = len(a), ~np.eye(len(a), dtype=bool)

    def measures(m):
        k, tri = m.sum(axis=1), np.diag(m @ m @ m)
        dist = shortest_path(m, unweighted=True)[off]
        return np.mean(np.divide(tri, k * (k - 1), out=np.zeros(n), where=k > 1)), dist[np.isfinite(dist)].mean(), np.mean(1 / dist)

    c, length, eff = measures(a)
    rng, cs, ls = np.random.default_rng(1), [], []
    for _ in range(40):
        r = a.copy()
        for _ in range(10 * int(a.sum() / 2)):  # degree-preserving edge swaps
            edges = np.argwhere(np.triu(r))
            (p, q), (s, t) = edges[rng.choice(len(edges), 2, replace=False)]
            if rng.random() < 0.5:
                s, t = t, s
            if len({p, q, s, t}) == 4 and not r[p, t] and not r[s, q]:
                r[p, q] = r[q, p] = r[s, t] = r[t, s] = 0
                r[p, t] = r[t, p] = r[s, q] = r[q, s] = 1
        cr, lr, _ = measures(r)
        cs.append(cr)
        ls.append(lr)
    return {"pathLength": length, "globalEfficiency": eff, "smallWorldSigma": (c / np.mean(cs)) / (length / np.mean(ls))}


def main():
    default = Path(__file__).resolve().parents[2] / "samples" / "analytics-groundtruth" / "gt-analytic-018.json"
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
