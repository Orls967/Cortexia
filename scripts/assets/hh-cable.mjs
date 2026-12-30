// Axon and dendrite with Hodgkin–Huxley channels: Crank–Nicolson for the cable, exact exponential steps for the gates.
// Units: mV, ms, cm, mS/cm², µF/cm², µA/cm². `site(x)` returns { g: channel density factor, C, gL } at position x (cm).
const ex = (x, y) => (Math.abs(x / y) < 1e-6 ? y * (1 - x / y / 2) : x / (Math.exp(x / y) - 1));
const rates = (V, q) => { const u = V + 65; return [[q * 0.1 * ex(25 - u, 10), q * 4 * Math.exp(-u / 18)], [q * 0.07 * Math.exp(-u / 20), q / (Math.exp((30 - u) / 10) + 1)], [q * 0.01 * ex(10 - u, 10), q * 0.125 * Math.exp(-u / 80)]]; };
export function cable({ length, dx, diameter, Ri = 0.1, temperature = 6.3, site = () => ({ g: 1, C: 1, gL: 0.3 }), stim = { at: 0, amp: 100, ms: 1, width: 0.05 }, dt = 0.01, ms = 20, every = 5 }) {
  const n = Math.round(length / dx) + 1, q = 3 ** ((temperature - 6.3) / 10), S = Array.from({ length: n }, (_, i) => site(i * dx)), D = (i) => { const s = S[i]; return s.d ?? diameter; };
  // Axial conductance per membrane area between neighbours (mS/cm²); Ri in kΩ·cm.
  const right = S.map((_, i) => (i < n - 1 ? ((D(i) + D(i + 1)) / 2) ** 2 / (4 * Ri * dx * dx * D(i)) : 0)), left = S.map((_, i) => (i ? ((D(i) + D(i - 1)) / 2) ** 2 / (4 * Ri * dx * dx * D(i)) : 0));
  let V = new Float64Array(n).fill(-65); const G = [0.05293, 0.59612, 0.31768].map((g) => new Float64Array(n).fill(g)), rec = [], t = [], peak = new Float64Array(n).fill(-1e9), cross = new Float64Array(n).fill(NaN);
  const a = new Float64Array(n), b = new Float64Array(n), c = new Float64Array(n), r = new Float64Array(n);
  for (let k = 0; k * dt <= ms; k++) {
    const T = k * dt; if (k % every === 0) { rec.push(V.slice()); t.push(T); }
    for (let i = 0; i < n; i++) {
      const R = rates(V[i], q); for (let j = 0; j < 3; j++) { const s = R[j][0] + R[j][1]; G[j][i] = R[j][0] / s + (G[j][i] - R[j][0] / s) * Math.exp(-dt * s); }
      const s = S[i], gNa = 120 * s.g * G[0][i] ** 3 * G[1][i], gK = 36 * s.g * G[2][i] ** 4, gT = gNa + gK + s.gL, I = T < stim.ms && Math.abs(i * dx - stim.at) <= stim.width ? stim.amp : 0, h = dt / s.C / 2;
      a[i] = -h * left[i]; c[i] = -h * right[i]; b[i] = 1 + h * (left[i] + right[i] + gT);
      r[i] = V[i] + 2 * h * (gNa * 50 - gK * 77 - s.gL * (s.g ? 54.387 : 65) + I) - h * gT * V[i] + h * (left[i] * ((V[i - 1] ?? V[i]) - V[i]) + right[i] * ((V[i + 1] ?? V[i]) - V[i]));
    }
    for (let i = 1; i < n; i++) { const w = a[i] / b[i - 1]; b[i] -= w * c[i - 1]; r[i] -= w * r[i - 1]; }
    const N = new Float64Array(n); N[n - 1] = r[n - 1] / b[n - 1]; for (let i = n - 2; i >= 0; i--) N[i] = (r[i] - c[i] * N[i + 1]) / b[i];
    for (let i = 0; i < n; i++) { if (N[i] > peak[i]) peak[i] = N[i]; if (Number.isNaN(cross[i]) && V[i] < -20 && N[i] >= -20) cross[i] = T + (dt * (-20 - V[i])) / (N[i] - V[i]); }
    V = N;
  }
  return { t, V: rec, peak, cross, x: S.map((_, i) => i * dx) };
}
/** Speed in m/s between two positions (cm). */
export const speed = (o, dx, a, b) => ((b - a) / (o.cross[Math.round(b / dx)] - o.cross[Math.round(a / dx)])) * 10;
