// Test data with expected results from the app's analysis kernels, and standalone Python scripts that recompute them.
// Usage: node scripts/assets/gen-analytics.mjs && python3 public/assets/exports/analytics-python/analytic_001.py
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ASSETS, ROOT, withKernels } from './kernels.mjs';
import { PY } from './analytics-python.mjs';

export function random(seed) {
  let a = seed >>> 0; const u = () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  return { u, n: () => Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(2 * Math.PI * u()), e: (m) => -m * Math.log(1 - u()) };
}
const R6 = (a) => Array.from(a, (v) => +v.toPrecision(7)), seq = (n, f) => Array.from({ length: n }, (_, i) => f(i));

await withKernels(async (K) => {
  const A = async (f) => K.load(`/src/kernels/analytics/${f}.ts`);
  const [F, W, S, P, G, D] = await Promise.all(['filters', 'fft', 'spectral', 'spikes', 'graph', 'stats'].map(A)), graphs = await K.load('/src/kernels/models/graphs.ts');
  const raw = JSON.parse(readFileSync(join(ROOT, 'registries/analysis-methods/analysis-methods.json'), 'utf8')), methods = Array.isArray(raw) ? raw : raw.items;
  const fs = 256, r = random(42), sine = (n, parts, noise = 0) => R6(seq(n, (i) => parts.reduce((s, [f, a, p = 0]) => s + a * Math.sin((2 * Math.PI * f * i) / fs + p), 0) + noise * r.n()));
  const poisson = (rate, T, rr = r) => { const o = []; for (let t = rr.e(1000 / rate); t < T; t += rr.e(1000 / rate)) o.push(+t.toFixed(3)); return o; };
  const mat = (w, n) => seq(n, (i) => Array.from(w.slice(i * n, (i + 1) * n), (v) => +v.toPrecision(6))), flat = (m) => Float64Array.from(m.flat());
  const sw = (() => { const n = 20, w = graphs.ringLattice(n, 4).slice(); const cut = (i, j, k) => { w[i * n + j] = w[j * n + i] = 0; w[i * n + k] = w[k * n + i] = 1; }; cut(0, 1, 10); cut(5, 6, 15); cut(12, 13, 3); return { n, w }; })();
  const mod = (() => { const n = 12, w = new Float64Array(n * n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const same = Math.floor(i / 4) === Math.floor(j / 4), v = same ? 0.6 + 0.4 * r.u() : r.u() < 0.2 ? 0.2 * r.u() : 0; w[i * n + j] = w[j * n + i] = +v.toPrecision(4); } return { n, w }; })();

  const CASES = {
    1: () => { const d = { samplingRateHz: fs, lowHz: 8, highHz: 12, signal: sine(1024, [[10, 1], [2, 0.8], [40, 0.5]], 0.2) }, y = F.butterworthFilter(d.signal, fs, { kind: 'bandpass', f1: 8, f2: 12, order: 4 }); return [d, { filtered: y.filter((_, i) => i % 16 === 0), rms: Math.sqrt(y.reduce((s, v) => s + v * v, 0) / y.length) }, 1e-5]; },
    2: () => { const d = { samplingRateHz: fs, lowHz: 8, highHz: 12, centreHz: 10, taps: 101, signal: sine(1024, [[10, 1], [30, 0.8]], 0.1) }, h = F.designFir({ kind: 'bandpass', f1: 8, f2: 12 }, fs, 101), y = F.firFilter(d.signal, h); let a = 0, b = 0; h.forEach((v, i) => { const p = (2 * Math.PI * 10 * i) / fs; a += v * Math.cos(p); b += v * Math.sin(p); }); return [d, { filtered: y.filter((_, i) => i % 16 === 0), gainAtCentre: Math.hypot(a, b) }, 1e-5]; },
    3: () => { const d = { samplingRateHz: fs, signal: sine(1024, [[12, 2], [31, 0.7]]) }, s = W.amplitudeSpectrum(d.signal, fs), k = s.amplitude.indexOf(Math.max(...s.amplitude)); return [d, { peakFrequencyHz: s.freq[k], peakAmplitude: s.amplitude[k] }, 1e-5]; },
    4: () => { const d = { samplingRateHz: fs, segmentLength: 256, signal: sine(2048, [[10, 1]], 0.7) }, p = W.welchPsd(d.signal, fs, 256); return [d, { peakFrequencyHz: W.peakFrequency(p), alphaPower: W.bandPower(p, 8, 12) }, 1e-5]; },
    5: () => { const d = { samplingRateHz: fs, windowLength: 128, hop: 128, signal: R6(seq(1024, (i) => Math.sin(2 * Math.PI * (5 * (i / fs) + 5 * (i / fs) ** 2)))) }, s = S.stft(d.signal, fs, 128, 128); return [d, { windows: s.cols, peakFrequencyHz: seq(s.cols, (c) => { let b = 0; for (let k = 1; k < s.rows; k++) if (s.power[k * s.cols + c] > s.power[b * s.cols + c]) b = k; return s.freqs[b]; }) }, 1e-9]; },
    6: () => { const d = { samplingRateHz: fs, cycles: 7, frequenciesHz: [6, 10, 20, 40], signal: sine(1024, [[20, 1.5], [6, 0.6]], 0.2) }, m = S.morletTransform(d.signal, fs, d.frequenciesHz, 7), n = 1024, p = d.frequenciesHz.map((_, q) => { let s = 0; for (let i = n / 4; i < (3 * n) / 4; i++) s += m.power[q * m.cols + i]; return s / (n / 2); }); return [d, { meanPower: p, bestFrequencyHz: d.frequenciesHz[p.indexOf(Math.max(...p))] }, 1e-5]; },
    7: () => { const tr = seq(24, (i) => 100 + i * 180), x = R6(seq(4500, (i) => { let v = 1.2 * r.n(); for (const t of tr) { const m = ((i - t) * 1000) / fs; v += 5 * Math.exp(-(((m - 100) / 25) ** 2)); } return v; })), d = { samplingRateHz: fs, preMs: 100, postMs: 400, triggerSamples: tr, signal: x }, e = S.erpAverage(x, fs, tr, 100, 400), k = e.mean.indexOf(Math.max(...e.mean)); return [d, { trials: e.trials, peakLatencyMs: e.time[k], peakAmplitude: e.mean[k], semAtPeak: e.sem[k] }, 1e-5]; },
    8: () => { const common = sine(512, [[50, 20]]), ch = seq(4, (c) => R6(common.map((v, i) => v + 10 * Math.sin((2 * Math.PI * (6 + c) * i) / fs) + 0.05 * i * c + (c === 0 && i > 200 && i < 215 ? 300 : 0)))), d = { samplingRateHz: fs, artifactThreshold: 150, channels: ch }, car = F.commonAverageReference(ch), dt = F.detrendLinear(ch[1]); return [d, { meanAfterReference: 0, rejectedSamples: F.detectArtifacts(ch[0], 150).rejectedSamples, channel2Reference: car[1].filter((_, i) => i % 16 === 0), detrendedSd: D.describe(dt).sd }, 1e-5]; },
    9: () => { const t = seq(20, () => [...poisson(8, 1000), ...(r.u() < 0.9 ? [+(500 + 5 * r.n()).toFixed(3)] : [])]).flat().sort((a, b) => a - b), d = { neurons: 20, durationMs: 1000, sigmaMs: 5, spikeTimesMs: t }, p = P.populationRate(t, 20, 1000, 5, 1), k = p.rate.indexOf(Math.max(...p.rate)); return [d, { meanRateHz: (t.length * 1000) / 20000, peakRateHz: p.rate[k], peakTimeMs: p.t[k] }, 1e-5]; },
    10: () => { const d = { durationMs: 20000, spikeTimesMs: poisson(20, 20000) }, i = P.isiAnalysis([d.spikeTimesMs]); return [d, { meanMs: i.mean, cv: i.cv, cv2: i.cv2 }, 1e-6]; },
    11: () => { const d = { durationMs: 40000, windowsMs: [50, 200, 1000], spikeTimesMs: poisson(20, 40000) }; return [d, Object.fromEntries(d.windowsMs.map((w) => [`fano${w}ms`, P.fanoFactor(d.spikeTimesMs, 40000, w).fano])), 1e-6]; },
    12: () => { const tr = seq(40, (i) => 500 + 700 * i), t = [...poisson(5, 29000), ...tr.flatMap((q) => (r.u() < 0.8 ? [+(q + 52 + 6 * r.n()).toFixed(3)] : []))].sort((a, b) => a - b), d = { triggersMs: tr, preMs: 100, postMs: 300, binMs: 10, spikeTimesMs: t }, p = P.psth(t, tr, 100, 300, 10); return [d, { rateHz: p.rate, peakTimeMs: p.t[p.rate.indexOf(Math.max(...p.rate))] }, 1e-6]; },
    13: () => { const s = R6(seq(8000, () => r.n())), t = []; let v = 0; for (let i = 0; i < 8000; i++) { v += -v / 10 + s[i] / 3; if (v > 1.2) { t.push(i); v = 0; } } const d = { samplingRateHz: 1000, windowMs: 40, spikeTimesMs: t, stimulus: s }, q = P.spikeTriggeredAverage(s, 1000, t, 40); return [d, { sta: q.sta, peakLagMs: q.lagMs[q.sta.indexOf(Math.max(...q.sta))], spikesUsed: q.spikesUsed }, 1e-5]; },
    14: () => { const b = poisson(15, 20000), a = [...b.filter(() => r.u() < 0.6).map((t) => +(t + 2 + 0.3 * r.n()).toFixed(3)), ...poisson(6, 20000)].sort((p, q) => p - q), d = { durationMs: 20000, maxLagMs: 20, binMs: 1, trainAMs: a, trainBMs: b }, c = P.crossCorrelogram(a, b, 20000, 20, 1); return [d, { peakLagMs: c.peakLagMs, peakValue: Math.max(...c.ccg), chanceLevel: c.chanceLevel }, 1e-6]; },
    15: () => { const d = { samplingRateHz: fs, segmentLength: 256, x: sine(2048, [[10, 1]], 0.4), y: sine(2048, [[10, 0.8, 0.9]], 0.4) }, c = P.coherence(d.x, d.y, fs, 256); return [d, { plv: P.phaseLockingValue(d.x, d.y).plv, coherenceAt10Hz: c.coherence[10], chi: P.synchronyChi([d.x, d.y]) }, 1e-5]; },
    16: () => { const n = 12, w = new Float64Array(n * n); for (let i = 0; i < n * n; i++) if (Math.floor(i / n) !== i % n && r.u() < 0.3) w[i] = +(0.1 + r.u()).toPrecision(4); const g = G.degreeMetrics(w, n); return [{ nodeCount: n, weights: mat(w, n) }, { inDegree: g.inDegree, outDegree: g.outDegree, inStrength: g.inStrength, density: g.density }, 1e-6]; },
    17: () => { const { n, w } = sw, c = G.clusteringCoefficient(w, n); return [{ nodeCount: n, weights: mat(w, n) }, { meanClustering: c.mean, triangles: c.triangles, betweenness: G.betweennessCentrality(w, n) }, 1e-6]; },
    18: () => { const { n, w } = sw, p = G.pathMetrics(G.distanceMatrix(w, n), n), s = G.smallWorldness(w, n, 1, 200); return [{ nodeCount: n, weights: mat(w, n) }, { pathLength: p.charPathLength, globalEfficiency: p.globalEfficiency, smallWorldSigma: s.sigma }, 1e-6, { smallWorldSigma: 0.12 }]; },
    19: () => { const { n, w } = mod, l = G.louvain(w, n, 1), c = Array.from(l.communities); return [{ nodeCount: n, weights: mat(w, n), communities: c }, { modularityQ: G.modularityQ(w, n, c), communityCount: l.count }, 1e-6]; },
    20: () => { const v = R6(seq(120, () => Math.exp(2 + 0.5 * r.n()))), s = D.describe(v), f = D.fitDistribution(v, 'lognormal'); return [{ values: v }, { mean: s.mean, sd: s.sd, median: s.median, iqr: s.iqr, skewness: s.skewness, lognormalMu: f.params.mu, lognormalSigma: f.params.sigma, lognormalAic: f.aic }, 1e-6]; },
    21: () => { const x = R6(seq(60, () => r.n())), y = R6(x.map((v) => 0.6 * v + 0.8 * r.n())), p = D.pearson(x, y); return [{ x, y }, { pearsonR: p.r, pearsonP: p.p, spearmanRho: D.spearman(x, y).r }, 1e-6]; },
    22: () => { const x = R6(seq(50, (i) => i * 0.2)), y = R6(x.map((v) => 1.5 + 0.8 * v + 0.5 * r.n())), q = D.polynomialRegression(x, y, 1); return [{ x, y }, { intercept: q.coefficients[0], slope: q.coefficients[1], slopeStandardError: q.standardErrors[1], rSquared: q.r2, durbinWatson: q.durbinWatson }, 1e-6]; },
    23: () => { const v = R6(seq(40, () => r.e(10))), b = D.bootstrapCI(v, (s) => s.reduce((a, c) => a + c, 0) / s.length, 20000, 42); return [{ values: v }, { estimate: b.estimate, standardError: b.standardError, ciLow: b.ciLow, ciHigh: b.ciHigh }, 1e-6, { standardError: 0.03, ciLow: 0.03, ciHigh: 0.03 }]; },
    24: () => { const a = R6(seq(24, () => 10 + 2 * r.n())), b = R6(seq(24, () => 11.2 + 2 * r.n())), p = [0.001, 0.008, 0.012, 0.03, 0.041, 0.2, 0.35, 0.6, 0.74, 0.9], t = D.permutationTest(a, b, 20000, 42), q = D.benjaminiHochberg(p); return [{ groupA: a, groupB: b, pValues: p }, { meanDifference: t.observed, permutationP: t.p, welchT: D.welchTTest(a, b).t, adjustedP: q.adjusted, discoveries: q.discoveries }, 1e-6, { permutationP: 0.25 }]; },
    25: () => { const x = seq(40, (i) => i * 1.5), y = R6(x.map((t) => 2.5 * Math.exp(-t / 14) + 0.03 * r.n())), f = D.fitCurve(x, y, (t, p) => p[0] * Math.exp(-t / p[1]), [1, 10]), l = { restMv: -70, resetMv: -70, thresholdMv: -55, tauMs: 20, refractoryMs: 2, resistanceMohm: 100, currentPa: 250 }, rate = (Rm) => { const v = l.restMv + Rm * l.currentPa * 1e-3; return 1000 / (l.refractoryMs + l.tauMs * Math.log((v - l.resetMv) / (v - l.thresholdMv))); }; return [{ timeMs: x, response: y, lif: l }, { amplitude: f.params[0], tauMs: f.params[1], rateHz: rate(100), sensitivityToR: D.sensitivityIndex(rate, 100).index }, 1e-6, { amplitude: 1e-3, tauMs: 1e-3 }]; },
    26: () => { const x = R6(seq(40, (i) => -2 + i * 0.1)), y = R6(x.map((v) => 1 + 0.5 * v - 0.7 * v * v + 0.3 * r.n())), m = [1, 2, 3].map((k) => { const q = D.polynomialRegression(x, y, k); return D.informationCriteria(q.logLikelihood, q.k, q.n); }), b = m.map((q) => q.bic); return [{ x, y }, { aic: m.map((q) => q.aic), bic: b, akaikeWeights: D.akaikeWeights(m.map((q) => q.aic)), bestDegree: b.indexOf(Math.min(...b)) + 1 }, 1e-5]; },
  };
  for (const m of methods) {
    const i = Number(m.id.slice(-3)), id3 = m.id.slice(-3), [input, expected, tol, special = {}] = CASES[i](), [imp, body] = PY[i], name = m.canonicalName ?? m.name ?? m.title;
    const exp = Object.fromEntries(Object.entries(expected).map(([k, v]) => [k, { value: typeof v === 'number' ? +v.toPrecision(9) : Array.from(v, (q) => +q.toPrecision(9)), relativeTolerance: special[k] ?? tol }]));
    writeFileSync(join(ASSETS, `samples/analytics-groundtruth/gt-analytic-${id3}.json`), `${JSON.stringify({ schemaVersion: '1.1.0', artifactType: 'CORTEXIA_ANALYTICS_TEST_CASE', analyticId: m.id, name, provenance: 'Synthetic input (seed 42). Expected values were computed by the CORTEXIA analysis kernel.', input, expected: exp })}\n`);
    writeFileSync(join(ASSETS, `exports/analytics-python/analytic_${id3}.py`), `"""${m.id}: ${name}.

Recomputes the method with NumPy/SciPy on the test data of the CORTEXIA library
and compares the result with the values from the app's own TypeScript kernel.

Usage: python analytic_${id3}.py [gt-analytic-${id3}.json]
"""
import json
import sys
from pathlib import Path

import numpy as np
${imp ? `${imp}\n` : ''}

def compute(d):
    ${body}


def main():
    default = Path(__file__).resolve().parents[2] / "samples" / "analytics-groundtruth" / "gt-analytic-${id3}.json"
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
`);
  }
});
