"""ANALYTIC-016: Node Degree, In/Out Strength & Density Distribution.

Recomputes the method with NumPy/SciPy on the test data of the CORTEXIA library
and compares the result with the values from the app's own TypeScript kernel.

Usage: python analytic_016.py [gt-analytic-016.json]
"""
import json
import sys
from pathlib import Path

import numpy as np


def compute(d):
    w = np.array(d["weights"])
    a, n = w != 0, len(w)
    # Entry [i, j] is the connection from node j to node i.
    return {"inDegree": a.sum(axis=1), "outDegree": a.sum(axis=0), "inStrength": w.sum(axis=1), "density": a.sum() / (n * (n - 1))}


def main():
    default = Path(__file__).resolve().parents[2] / "samples" / "analytics-groundtruth" / "gt-analytic-016.json"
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
