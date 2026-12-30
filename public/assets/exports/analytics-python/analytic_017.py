"""ANALYTIC-017: Clustering Coefficient, Triangles & Node Betweenness Centrality.

Recomputes the method with NumPy/SciPy on the test data of the CORTEXIA library
and compares the result with the values from the app's own TypeScript kernel.

Usage: python analytic_017.py [gt-analytic-017.json]
"""
import json
import sys
from pathlib import Path

import numpy as np


def compute(d):
    a = (np.array(d["weights"]) != 0).astype(float)
    n, k = len(a), a.sum(axis=1)
    triangles = np.diag(a @ a @ a) / 2
    c = np.divide(2 * triangles, k * (k - 1), out=np.zeros(n), where=k > 1)
    # Betweenness from shortest-path counts: a path s-v-t is shortest if d(s,v) + d(v,t) = d(s,t).
    dist, paths, power = np.where(np.eye(n) > 0, 0, np.inf), np.eye(n), np.eye(n)
    for length in range(1, n):
        power = power @ a
        new = np.isinf(dist) & (power > 0)
        dist[new], paths[new] = length, power[new]
    b = np.zeros(n)
    for v in range(n):
        for s in range(n):
            for t in range(n):
                if len({s, v, t}) == 3 and np.isfinite(dist[s, t]) and dist[s, v] + dist[v, t] == dist[s, t]:
                    b[v] += paths[s, v] * paths[v, t] / paths[s, t]
    return {"meanClustering": c.mean(), "triangles": triangles, "betweenness": b / ((n - 1) * (n - 2))}


def main():
    default = Path(__file__).resolve().parents[2] / "samples" / "analytics-groundtruth" / "gt-analytic-017.json"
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
