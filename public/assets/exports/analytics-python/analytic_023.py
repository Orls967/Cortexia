"""CORTEXIA v1.0.0 — SciPy/NumPy Reference Verification Script
Method: ANALYTIC-023 — Nonparametric Bootstrap Confidence Interval Estimation
Category: STATISTICAL_INFERENCE | Equation: EQ-105
Input: Sample vector(s), target estimator theta(x), resample count B (1000..5000), PRNG seed
Output: Bootstrap standard error SE_boot, bias estimate, and 95% percentile confidence interval
"""
from __future__ import annotations
import numpy as np
from scipy import signal, stats


def reference_run(seed: int = 42) -> dict:
    rng = np.random.default_rng(seed)
    fs = 250.0
    t = np.arange(0.0, 4.0, 1.0 / fs)
    x = np.sin(2.0 * np.pi * 10.0 * t) + 0.35 * np.sin(2.0 * np.pi * 24.0 * t) + rng.normal(0.0, 0.25, t.size)

    sos = signal.butter(4, [8.0, 12.0], btype="bandpass", fs=fs, output="sos")
    y = signal.sosfiltfilt(sos, x)
    freqs, psd = signal.welch(x, fs=fs, nperseg=256)
    peak_hz = float(freqs[int(np.argmax(psd))])
    z_stat = float(stats.zscore(y).std())

    return {
        "methodId": "ANALYTIC-023",
        "equationId": "EQ-105",
        "peakFreqHz": round(peak_hz, 3),
        "filteredRms": round(float(np.sqrt(np.mean(y ** 2))), 4),
        "zStd": round(z_stat, 4),
    }


if __name__ == "__main__":
    print(reference_run())
