// Rebuilds public/assets/montages/eeg: 8 montage files with electrode positions of the 10-20 / 10-10 system on a sphere, and 8 pictures.
// Positions follow the standard construction: rows are arcs through the midline, the left and right ends lie on the circle through Fpz, T7, Oz and T8.
import { writeFileSync } from 'node:fs';
import { DARK as T, figure, r, ramp, text } from './svg.mjs';
import { line } from './plates.mjs';

const OUT = 'public/assets/montages/eeg', D = Math.PI / 180, unit = (v) => { const l = Math.hypot(...v); return v.map((q) => q / l); }, dotp = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
/** Point on the great circle from a to b, a fraction t of the way. */
const slerp = (a, b, t) => { const w = Math.acos(Math.max(-1, Math.min(1, dotp(a, b)))); return w < 1e-9 ? a : a.map((q, i) => (Math.sin((1 - t) * w) * q + Math.sin(t * w) * b[i]) / Math.sin(w)); };
// x to the right ear, y to the nose, z up. Midline sites are 18° apart (10 % of nasion to inion), the ring sits 72° below the vertex.
const mid = (deg) => [0, Math.sin(deg * D), Math.cos(deg * D)], ring = (deg) => { const e = 72 * D; return [Math.sin(e) * Math.sin(deg * D), Math.sin(e) * Math.cos(deg * D), Math.cos(e)]; };
/** Sphere point on the circle through three sites, at fraction t from the middle to the side. */
const pos = {}; const rows = [['AF', 54, 36], ['F', 36, 54], ['FC', 18, 72], ['C', 0, 90], ['CP', -18, 108], ['P', -36, 126], ['PO', -54, 144]];
pos.Nz = mid(90); pos.Fpz = mid(72); pos.Oz = mid(-72); pos.Iz = mid(-90); pos.Fp1 = ring(-18); pos.Fp2 = ring(18); pos.O1 = ring(-162); pos.O2 = ring(162);
for (const [k, m, a] of rows) {
  pos[`${k}z`] = mid(m); const end = { FC: 'FT', C: 'T', CP: 'TP' }[k] ?? k;
  for (const side of [-1, 1]) { const tip = ring(side * a); for (const [i, n] of [[1, 1], [2, 3], [3, 5], [4, 7]]) { const name = `${n === 7 ? end : k}${side < 0 ? n : n + 1}`; pos[name] = unit(slerp(pos[`${k}z`], tip, i / 4)); } }
}
const low = (deg, e = 94) => [Math.sin(e * D) * Math.sin(deg * D), Math.sin(e * D) * Math.cos(deg * D), Math.cos(e * D)]; pos.P9 = low(-126); pos.P10 = low(126); pos.TP9 = low(-108); pos.TP10 = low(108); pos.A1 = low(-97, 108); pos.A2 = low(97, 108); pos.E1 = low(-24, 98); pos.E2 = low(24, 98); pos.Chin1 = low(-10, 135); pos.Chin2 = low(10, 135);
const NAME = { 'Fp': 'Frontal pole', AF: 'Between frontal pole and frontal', F: 'Frontal', FC: 'Between frontal and central', FT: 'Between frontal and temporal', C: 'Central', T: 'Temporal', CP: 'Between central and parietal', TP: 'Between temporal and parietal', P: 'Parietal', PO: 'Between parietal and occipital', O: 'Occipital', I: 'Inion', N: 'Nasion' };
const kindOf = (n) => (/^E\d/.test(n) ? 'EOG' : /^Chin/.test(n) ? 'EMG' : /^A\d/.test(n) ? 'reference' : 'EEG');
// The picture is an azimuthal equidistant map: the distance from the centre is the angle from the vertex, 90° lies on the outline.
const flat = (n) => { const [x, y, z] = pos[n], a = Math.acos(z) / (Math.PI / 2), h = Math.hypot(x, y) || 1; return [(x / h) * a, (y / h) * a]; };
const S19 = 'Fp1 Fp2 F7 F3 Fz F4 F8 T7 C3 Cz C4 T8 P7 P3 Pz P4 P8 O1 O2'.split(' ');
const S32 = 'Fp1 Fp2 F7 F3 Fz F4 F8 FC5 FC1 FC2 FC6 T7 C3 Cz C4 T8 TP9 CP5 CP1 CP2 CP6 TP10 P7 P3 Pz P4 P8 PO3 PO4 O1 Oz O2'.split(' ');
const S64 = 'Fp1 Fpz Fp2 AF7 AF3 AFz AF4 AF8 F7 F5 F3 F1 Fz F2 F4 F6 F8 FT7 FC5 FC3 FC1 FCz FC2 FC4 FC6 FT8 T7 C5 C3 C1 Cz C2 C4 C6 T8 TP7 CP5 CP3 CP1 CPz CP2 CP4 CP6 TP8 P9 P7 P5 P3 P1 Pz P2 P4 P6 P8 P10 PO7 PO3 POz PO4 PO8 O1 Oz O2 Iz'.split(' ');
const chains = [['Fp1-F7', 'F7-T7', 'T7-P7', 'P7-O1'], ['Fp1-F3', 'F3-C3', 'C3-P3', 'P3-O1'], ['Fz-Cz', 'Cz-Pz'], ['Fp2-F4', 'F4-C4', 'C4-P4', 'P4-O2'], ['Fp2-F8', 'F8-T8', 'T8-P8', 'P8-O2']];
const el = (n) => { const k = n.replace(/[z\d]+$/, ''), p = flat(n), c = pos[n]; return { name: n, kind: kindOf(n), region: kindOf(n) === 'EEG' ? (NAME[k] ?? k) : { EOG: 'Beside the eye', EMG: 'Chin muscle', reference: 'Ear lobe' }[kindOf(n)], side: /z$/.test(n) ? 'middle' : +n.match(/\d+/)[0] % 2 ? 'left' : 'right', x2d: +p[0].toFixed(4), y2d: +p[1].toFixed(4), sphere: c.map((v) => +v.toFixed(4)) }; };
const put = (id, title, names, note, x = {}) => writeFileSync(`${OUT}/${id}.json`, `${JSON.stringify({ montageId: id, title, channelCount: names.length, note, coordinateFrame: 'Unit sphere: x right ear, y nose, z vertex. x2d and y2d: angle from the vertex divided by 90°.', ...x, electrodes: names.map(el), schemaVersion: '1.1.0' }, null, 1)}\n`);
put('montage-10-20-19ch', '10-20 system, 19 channels', S19, 'The standard clinical layout. Odd numbers are left, even numbers right, z is the midline.');
put('montage-10-20-21ch', '10-20 system with ear references, 21 channels', [...S19, 'A1', 'A2'], 'A1 and A2 on the ear lobes serve as the reference.');
put('montage-10-10-32ch', '10-10 system, 32 channels', S32, 'A common layout of 32-channel caps.');
put('montage-10-10-64ch', '10-10 system, 64 channels', S64.filter((n) => !['P9', 'P10', 'Iz'].includes(n)).concat(['TP9', 'TP10', 'Iz']), 'All rows of the 10-10 system with three extra sites below the ring.');
put('montage-biosemi-64ch', 'BioSemi 64-channel cap', S64, 'The channel names of the 64-channel BioSemi cap. Positions are the ideal 10-10 sites on a sphere, not a measured cap.');
put('montage-avg-reference-weights', 'Average reference, 19 channels', S19, 'Each new channel is the old one minus the mean of all 19.', { weights: { diagonal: +(1 - 1 / 19).toFixed(6), offDiagonal: +(-1 / 19).toFixed(6) } });
put('montage-bipolar-double-banana', 'Longitudinal bipolar montage (double banana)', S19, 'Each trace is the difference of two neighbours. A local event shows as traces pointing towards or away from each other.', { bipolarChains: chains });
put('montage-eog-emg-polysomnography', 'Sleep recording: EEG, eyes and chin', ['F3', 'F4', 'C3', 'C4', 'O1', 'O2', 'A1', 'A2', 'E1', 'E2', 'Chin1', 'Chin2'], 'The channels needed to score sleep stages: brain waves, eye movements and muscle tone.', { derivations: ['F4-A1', 'C4-A1', 'O2-A1', 'E1-A2', 'E2-A2', 'Chin1-Chin2'] });

/* ---- pictures ---- */
const R = 150, W = 440;
function head(cx, cy, names, { value, links, size = 12, legend } = {}) {
  const at = (n) => { const p = flat(n); return [cx + p[0] * R, cy - p[1] * R]; }; let s = line(`M${cx - 18} ${cy - R + 2}L${cx} ${cy - R - 20}L${cx + 18} ${cy - R + 2}`, T.muted, 2) + [-1, 1].map((k) => `<ellipse cx="${cx + k * (R + 7)}" cy="${cy}" rx="9" ry="26" fill="${T.panel}" stroke="${T.muted}" stroke-width="2"/>`).join('') + `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${T.panel}"/>`;
  if (value) { const st = 5; for (let y = -R; y < R; y += st) for (let x = -R; x < R; x += st) { const u = (x + st / 2) / R, v = -(y + st / 2) / R, a = Math.hypot(u, v); if (a > 0.985) continue; const z = Math.cos((a * Math.PI) / 2), k = Math.sin((a * Math.PI) / 2) / (a || 1); s += `<rect x="${r(cx + x)}" y="${r(cy + y)}" width="${st + 0.4}" height="${st + 0.4}" fill="${ramp(value.div ? 0.5 + value.f([u * k, v * k, z]) / 2 : value.f([u * k, v * k, z]), value.div)}"/>`; } }
  s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${T.muted}" stroke-width="2"/>`;
  for (const [i, c] of (links ?? []).entries()) for (const l of c) { const [a, b] = l.split('-').map(at); s += line(`M${a.map(r).join(' ')}L${b.map(r).join(' ')}`, ['#38bdf8', '#f59e0b', '#94a3b8', '#f59e0b', '#38bdf8'][i], 2.5); }
  for (const n of names) { const [x, y] = at(n); s += `<circle cx="${r(x)}" cy="${r(y)}" r="${size}" fill="${T.bg}" fill-opacity="${value ? 0.72 : 1}" stroke="${T.text}" stroke-width="1"/>` + text(x, y + size * 0.3, n, { size: size * 0.78, weight: 600, anchor: 'middle' }); }
  if (value) { const y = cy + R + 24; for (let i = 0; i < 50; i++) s += `<rect x="${cx - 100 + i * 4}" y="${y}" width="4.4" height="9" fill="${ramp(i / 49, value.div)}"/>`; s += text(cx - 108, y + 9, legend[0], { size: 11, fill: T.sub, anchor: 'end' }) + text(cx + 108, y + 9, legend[1], { size: 11, fill: T.sub }); }
  return s;
}
/** Smooth hills on the sphere: [site, height, width in degrees]. */
const hills = (list, base = 0) => ([x, y, z]) => { let v = base; for (const [n, h, w] of list) { const a = Math.acos(Math.max(-1, Math.min(1, dotp(typeof n === 'string' ? pos[n] : unit(n), [x, y, z])))) / D; v += h * Math.exp(-((a / w) ** 2) / 2); } return Math.max(-1, Math.min(1, v)); };
const pic = (id, title, sub, names, o, note = 'Seen from above, nose up, left is left.') => writeFileSync(`${OUT}/${id}.svg`, figure({ w: W, id: 'EEG', title, subtitle: sub, note, bodyH: o.value ? 372 : 336 }, (b) => head(b.x + b.w / 2, b.y + 26 + R, names, o)));
const DEMO = 'Drawn from the typical distribution of this rhythm, not a recording. Seen from above, nose up.';
pic('topo-montage-10-20-19ch', 'Where the electrodes sit', 'F frontal, C central, T temporal, P parietal, O occipital. Odd numbers left, even right.', S19, { size: 14 });
pic('topo-montage-10-10-64ch', '64 electrodes', 'New rows between the old ones: AF, FC, CP and PO.', S64.filter((n) => !['P9', 'P10', 'Iz'].includes(n)), { size: 9.5 });
pic('topo-double-banana-bipolar-chains', 'The double banana', 'Each line is one trace: the difference between two neighbours. Two chains on each side, one in the middle.', S19, { size: 14, links: chains });
pic('topo-alpha-eyes-closed-10hz', 'Eyes closed: alpha at the back', 'The 10 Hz rhythm is strongest over the visual cortex and fades when the eyes open.', S19, { value: { f: hills([['O1', 0.6, 32], ['O2', 0.65, 32], ['Pz', 0.35, 30]], 0.06) }, legend: ['weak', 'strong'] }, DEMO);
pic('topo-motor-imagery-erd-c4', 'Imagining a movement of the left hand', 'The rhythm over the right motor cortex (C4) becomes weaker. On the left it rises slightly.', S19, { value: { div: true, f: hills([['C4', -0.95, 24], ['C3', 0.4, 24]]) }, legend: ['weaker', 'stronger'] }, DEMO);
pic('topo-p300-parietal-erp', 'A rare sound: the P300', 'About 300 ms after an unexpected sound a positive wave appears over the parietal cortex.', S19, { value: { f: hills([['Pz', 0.85, 34], ['Cz', 0.25, 34]], 0.04) }, legend: ['0 µV', 'highest'] }, DEMO);
pic('topo-sleep-n2-spindle-13hz', 'Light sleep: spindles', 'Bursts of about 13 Hz, strongest near the vertex. They come from the thalamus.', S19, { value: { f: hills([['Cz', 0.8, 36], ['CPz', 0.2, 30]], 0.05) }, legend: ['weak', 'strong'] }, DEMO);
pic('topo-sleep-n3-delta-1hz', 'Deep sleep: slow waves', 'Large waves of about one per second, strongest over the frontal cortex.', S19, { value: { f: hills([['Fz', 0.85, 38], ['AFz', 0.12, 26]], 0.08) }, legend: ['weak', 'strong'] }, DEMO);
console.log('8 montages, 8 pictures')
