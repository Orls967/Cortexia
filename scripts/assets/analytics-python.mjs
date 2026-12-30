// NumPy/SciPy counterpart of each analysis method: [imports, body of compute(d)].
const S = 'from scipy import signal', T = 'from scipy import stats';
export const PY = {
1: [S, `x, fs = np.array(d["signal"]), d["samplingRateHz"]
    # Band-pass as a high-pass followed by a low-pass, run forward and backward (zero phase).
    sos = np.vstack([signal.butter(4, d["lowHz"], "highpass", fs=fs, output="sos"), signal.butter(4, d["highHz"], "lowpass", fs=fs, output="sos")])
    y = signal.sosfiltfilt(sos, x, padtype="odd", padlen=192)
    return {"filtered": y[::16], "rms": np.sqrt(np.mean(y**2))}`],
2: [S, `x, fs, m = np.array(d["signal"]), d["samplingRateHz"], d["taps"]
    lowpass = lambda fc: signal.firwin(m, fc, window="hamming", fs=fs)
    # firwin uses a symmetric Hamming window; the band-pass is the difference of two low-pass filters.
    h = lowpass(d["highHz"]) - lowpass(d["lowHz"])
    y = np.convolve(np.pad(x, m // 2, mode="reflect"), h, mode="valid")
    return {"filtered": y[::16], "gainAtCentre": abs(np.sum(h * np.exp(-2j * np.pi * d["centreHz"] / fs * np.arange(m))))}`],
3: ['', `x, fs = np.array(d["signal"]), d["samplingRateHz"]
    w = np.hanning(x.size)
    amp = 2 * np.abs(np.fft.rfft((x - x.mean()) * w)) / w.sum()
    f = np.fft.rfftfreq(x.size, 1 / fs)
    order = np.argsort(amp)[::-1]
    return {"peakFrequencyHz": f[order[0]], "peakAmplitude": amp[order[0]]}`],
4: [S, `x, fs, n = np.array(d["signal"]), d["samplingRateHz"], d["segmentLength"]
    f, p = signal.welch(x, fs, window=np.hanning(n), nperseg=n, noverlap=n // 2, detrend="constant")
    band = (f >= 8) & (f <= 12)
    return {"peakFrequencyHz": f[np.argmax(p)], "alphaPower": np.trapezoid(p[band], f[band]) if hasattr(np, "trapezoid") else np.trapz(p[band], f[band])}`],
5: ['', `x, fs, n, hop = np.array(d["signal"]), d["samplingRateHz"], d["windowLength"], d["hop"]
    w = np.hanning(n)
    starts = np.arange(0, x.size - n + 1, hop)
    f = np.fft.rfftfreq(n, 1 / fs)
    # The signal is a chirp, so the peak frequency of successive windows rises.
    peaks = [f[np.argmax(np.abs(np.fft.rfft((x[s:s + n] - x[s:s + n].mean()) * w))**2)] for s in starts]
    return {"windows": len(starts), "peakFrequencyHz": peaks}`],
6: ['', `x, fs = np.array(d["signal"]), d["samplingRateHz"]
    n = x.size
    nfft = 2 ** int(np.ceil(np.log2(2 * n)))
    spectrum, f = np.fft.fft(x - x.mean(), nfft), np.arange(nfft) * fs / nfft
    out = []
    for f0 in d["frequenciesHz"]:
        g = np.where(f <= fs / 2, 2 * np.exp(-((f - f0) ** 2) / (2 * (f0 / d["cycles"]) ** 2)), 0)
        out.append(np.mean(np.abs(np.fft.ifft(spectrum * g)[n // 4:3 * n // 4]) ** 2))
    return {"meanPower": out, "bestFrequencyHz": d["frequenciesHz"][int(np.argmax(out))]}`],
7: ['', `x, fs = np.array(d["signal"]), d["samplingRateHz"]
    pre, post = round(d["preMs"] * fs / 1000), round(d["postMs"] * fs / 1000)
    trials = np.array([x[t - pre:t + post + 1] - x[t - pre:t + 1].mean() for t in d["triggerSamples"]])
    mean = trials.mean(axis=0)
    sem = trials.std(axis=0, ddof=1) / np.sqrt(len(trials))
    peak = int(np.argmax(mean))
    return {"trials": len(trials), "peakLatencyMs": (peak - pre) * 1000 / fs, "peakAmplitude": mean[peak], "semAtPeak": sem[peak]}`],
8: ['', `x = np.array(d["channels"])
    car = x - x.mean(axis=0)
    bad = np.abs(x[0]) > d["artifactThreshold"]
    t = np.arange(x.shape[1])
    detrended = x[1] - np.polyval(np.polyfit(t, x[1], 1), t)
    return {"meanAfterReference": np.abs(car.mean(axis=0)).max(), "rejectedSamples": int(bad.sum()), "channel2Reference": car[1][::16], "detrendedSd": detrended.std(ddof=1)}`],
9: ['', `edges = np.arange(0, d["durationMs"] + 1)
    counts, _ = np.histogram(d["spikeTimesMs"], edges)
    s = d["sigmaMs"]
    k = np.arange(-4 * s, 4 * s + 1)
    kernel = np.exp(-0.5 * (k / s) ** 2)
    rate = 1000 * np.convolve(counts, kernel / kernel.sum(), mode="same") / d["neurons"]
    return {"meanRateHz": len(d["spikeTimesMs"]) * 1000 / (d["neurons"] * d["durationMs"]), "peakRateHz": rate.max(), "peakTimeMs": np.argmax(rate) + 0.5}`],
10: ['', `isi = np.diff(d["spikeTimesMs"])
    return {"meanMs": isi.mean(), "cv": isi.std(ddof=1) / isi.mean(), "cv2": np.mean(2 * np.abs(np.diff(isi)) / (isi[1:] + isi[:-1]))}`],
11: ['', `out = {}
    for w in d["windowsMs"]:
        n = int(d["durationMs"] // w)
        c, _ = np.histogram(d["spikeTimesMs"], np.arange(n + 1) * w)
        out[f"fano{w}ms"] = c.var(ddof=1) / c.mean()
    return out`],
12: ['', `spikes, b = np.array(d["spikeTimesMs"]), d["binMs"]
    n = round((d["preMs"] + d["postMs"]) / b)
    counts = np.zeros(n)
    for t in d["triggersMs"]:
        k = np.floor((spikes - t + d["preMs"]) / b).astype(int)
        np.add.at(counts, k[(k >= 0) & (k < n)], 1)
    rate = counts * 1000 / (len(d["triggersMs"]) * b)
    return {"rateHz": rate, "peakTimeMs": -d["preMs"] + (np.argmax(rate) + 0.5) * b}`],
13: ['', `s, fs = np.array(d["stimulus"]), d["samplingRateHz"]
    n = round(d["windowMs"] * fs / 1000)
    idx = np.floor(np.array(d["spikeTimesMs"]) * fs / 1000 + 0.5).astype(int)
    idx = idx[(idx >= n) & (idx < s.size)]
    sta = np.mean([s[i - n:i + 1][::-1] for i in idx], axis=0)
    return {"sta": sta, "peakLagMs": np.argmax(sta) * 1000 / fs, "spikesUsed": idx.size}`],
14: ['', `a, b, h, m = np.array(d["trainAMs"]), np.array(d["trainBMs"]), d["binMs"], d["maxLagMs"]
    lag = np.floor(((a[:, None] - b[None, :]).ravel() + m + h / 2) / h).astype(int)
    n = 2 * round(m / h) + 1
    counts = np.bincount(lag[(lag >= 0) & (lag < n)], minlength=n)
    ccg = counts / (d["durationMs"] * np.sqrt(a.size * b.size) / d["durationMs"])
    return {"peakLagMs": (np.argmax(ccg) - n // 2) * h, "peakValue": ccg.max(), "chanceLevel": h * np.sqrt(a.size * b.size) / d["durationMs"]}`],
15: [S, `x, y, fs = np.array(d["x"]), np.array(d["y"]), d["samplingRateHz"]
    dphi = np.angle(signal.hilbert(x)) - np.angle(signal.hilbert(y))
    trim = int(x.size * 0.05)
    plv = abs(np.mean(np.exp(1j * dphi[trim:x.size - trim])))
    n = d["segmentLength"]
    f, c = signal.coherence(x, y, fs, window=np.hanning(n), nperseg=n, noverlap=n // 2, detrend="constant")
    both = np.array([x, y])
    chi = np.sqrt(both.mean(axis=0).var() / both.var(axis=1).mean())
    return {"plv": plv, "coherenceAt10Hz": c[np.argmin(abs(f - 10))], "chi": chi}`],
16: ['', `w = np.array(d["weights"])
    a, n = w != 0, len(w)
    # Entry [i, j] is the connection from node j to node i.
    return {"inDegree": a.sum(axis=1), "outDegree": a.sum(axis=0), "inStrength": w.sum(axis=1), "density": a.sum() / (n * (n - 1))}`],
17: ['', `a = (np.array(d["weights"]) != 0).astype(float)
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
    return {"meanClustering": c.mean(), "triangles": triangles, "betweenness": b / ((n - 1) * (n - 2))}`],
18: ['from scipy.sparse.csgraph import shortest_path', `a = (np.array(d["weights"]) != 0).astype(float)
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
    return {"pathLength": length, "globalEfficiency": eff, "smallWorldSigma": (c / np.mean(cs)) / (length / np.mean(ls))}`],
19: ['', `w, g = np.array(d["weights"]), np.array(d["communities"])
    k, two_m = w.sum(axis=1), w.sum()
    same = g[:, None] == g[None, :]
    return {"modularityQ": np.sum((w - np.outer(k, k) / two_m) * same) / two_m, "communityCount": len(set(g.tolist()))}`],
20: [T, `x = np.array(d["values"])
    mu, sigma = np.log(x).mean(), np.log(x).std()
    q1, median, q3 = np.quantile(x, [0.25, 0.5, 0.75])
    ll = stats.lognorm.logpdf(x, sigma, scale=np.exp(mu)).sum()
    return {"mean": x.mean(), "sd": x.std(ddof=1), "median": median, "iqr": q3 - q1, "skewness": stats.skew(x), "lognormalMu": mu, "lognormalSigma": sigma, "lognormalAic": 4 - 2 * ll}`],
21: [T, `x, y = np.array(d["x"]), np.array(d["y"])
    r, p = stats.pearsonr(x, y)
    return {"pearsonR": r, "pearsonP": p, "spearmanRho": stats.spearmanr(x, y)[0]}`],
22: [T, `x, y = np.array(d["x"]), np.array(d["y"])
    fit = stats.linregress(x, y)
    e = y - fit.intercept - fit.slope * x
    return {"intercept": fit.intercept, "slope": fit.slope, "slopeStandardError": fit.stderr, "rSquared": fit.rvalue**2, "durbinWatson": np.sum(np.diff(e) ** 2) / np.sum(e**2)}`],
23: ['', `x = np.array(d["values"])
    rng = np.random.default_rng(42)
    # Resampling uses another random generator than the app, so the limits agree only within sampling error.
    boot = np.sort(rng.choice(x, (20000, x.size)).mean(axis=1))
    return {"estimate": x.mean(), "standardError": boot.std(ddof=1), "ciLow": np.quantile(boot, 0.025), "ciHigh": np.quantile(boot, 0.975)}`],
24: [T, `a, b = np.array(d["groupA"]), np.array(d["groupB"])
    rng = np.random.default_rng(42)
    pool, n, obs = np.concatenate([a, b]), a.size, a.mean() - b.mean()
    perm = np.array([(lambda s: s[:n].mean() - s[n:].mean())(rng.permutation(pool)) for _ in range(20000)])
    p = np.array(d["pValues"])
    order = np.argsort(p)
    q = np.minimum.accumulate((p[order] * p.size / np.arange(1, p.size + 1))[::-1])[::-1]
    adjusted = np.empty_like(q)
    adjusted[order] = np.minimum(q, 1)
    return {"meanDifference": obs, "permutationP": (np.sum(np.abs(perm) >= abs(obs) - 1e-12) + 1) / 20001, "welchT": stats.ttest_ind(a, b, equal_var=False)[0], "adjustedP": adjusted, "discoveries": int(np.sum(adjusted <= 0.05))}`],
25: ['from scipy.optimize import curve_fit', `x, y = np.array(d["timeMs"]), np.array(d["response"])
    (amplitude, tau), _ = curve_fit(lambda t, a, tau: a * np.exp(-t / tau), x, y, p0=[1, 10])

    def rate(R):  # closed-form firing rate of the leaky integrate-and-fire neuron
        c = d["lif"]
        drive = c["restMv"] + R * c["currentPa"] * 1e-3
        return 1000 / (c["refractoryMs"] + c["tauMs"] * np.log((drive - c["resetMv"]) / (drive - c["thresholdMv"])))

    R0 = d["lif"]["resistanceMohm"]
    return {"amplitude": amplitude, "tauMs": tau, "rateHz": rate(R0), "sensitivityToR": R0 / rate(R0) * (rate(1.05 * R0) - rate(0.95 * R0)) / (0.1 * R0)}`],
26: ['', `x, y = np.array(d["x"]), np.array(d["y"])
    n, aic, bic = x.size, [], []
    for degree in (1, 2, 3):
        sse = np.sum((y - np.polyval(np.polyfit(x, y, degree), x)) ** 2)
        ll, k = -0.5 * n * (np.log(2 * np.pi * sse / n) + 1), degree + 2  # coefficients plus the noise variance
        aic.append(2 * k - 2 * ll)
        bic.append(k * np.log(n) - 2 * ll)
    w = np.exp(-0.5 * (np.array(aic) - min(aic)))
    return {"aic": aic, "bic": bic, "akaikeWeights": w / w.sum(), "bestDegree": int(np.argmin(bic)) + 1}`],
};
