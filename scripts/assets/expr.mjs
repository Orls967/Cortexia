// Small expression language used by the simulator exports: parser, evaluator and printers.
export function parse(src) {
  const tk = src.match(/\d+\.?\d*(?:e[+-]?\d+)?|\.\d+(?:e[+-]?\d+)?|[A-Za-z_]\w*|>=|<=|\*\*|[-+*/^()<>,]/gi) ?? []; let i = 0;
  const eat = (t) => (tk[i] === t ? (i++, true) : false), need = (t) => { if (!eat(t)) throw new Error(`Expected ${t} at ${i} in "${src}"`); };
  const bin = (sub, ops) => () => { let a = sub(); while (ops.includes(tk[i])) { const o = tk[i++]; a = [o === '**' ? '^' : o, a, sub()]; } return a; };
  const atom = () => { const t = tk[i++]; if (t === '(') { const e = and(); need(')'); return e; } if (/^[\d.]/.test(t)) return Number(t); if (/^[A-Za-z_]/.test(t)) { if (!eat('(')) return t; const args = [and()]; while (eat(',')) args.push(and()); need(')'); return ['call', t, ...args]; } throw new Error(`Unexpected ${t} in "${src}"`); };
  const pow = () => { const a = atom(); if (tk[i] === '^' || tk[i] === '**') { i++; return ['^', a, unary()]; } return a; };
  const unary = () => (eat('-') ? ['neg', unary()] : pow()), mul = bin(unary, ['*', '/']), add = bin(mul, ['+', '-']), cmp = bin(add, ['<', '>', '<=', '>=']), and = bin(cmp, ['and']);
  const e = and(); if (i !== tk.length) throw new Error(`Trailing "${tk.slice(i).join(' ')}" in "${src}"`); return e;
}
const FN = { exp: Math.exp, log: Math.log, ln: Math.log, sqrt: Math.sqrt, sin: Math.sin, cos: Math.cos, tanh: Math.tanh, cosh: Math.cosh, abs: Math.abs, fabs: Math.abs, exprel: (x) => (Math.abs(x) < 1e-9 ? 1 : Math.expm1(x) / x) };
export function evaluate(e, env) {
  if (typeof e === 'number') return e;
  if (typeof e === 'string') { if (!(e in env)) throw new Error(`Unknown name ${e}`); return env[e]; }
  const [o, a, b] = e; if (o === 'call') return FN[a](evaluate(b, env)); const x = evaluate(a, env); if (o === 'neg') return -x; const y = evaluate(b, env);
  switch (o) { case '+': return x + y; case '-': return x - y; case '*': return x * y; case '/': return x / y; case '^': return x ** y; case '<': return x < y; case '>': return x > y; case '<=': return x <= y; case '>=': return x >= y; case 'and': return x && y; default: throw new Error(o); }
}
const P = { and: 0, '<': 1, '>': 1, '<=': 1, '>=': 1, '+': 2, '-': 2, '*': 3, '/': 3, neg: 4, '^': 5 };
export function print(e, d = {}) {
  const go = (n) => { if (typeof n === 'number') return d.num ? d.num(n) : String(n); if (typeof n === 'string') return d.id ? d.id(n) : n; const [o, a, b] = n; if (o === 'call') return `${d.fn?.[a] ?? a}(${go(b)})`;
    const lvl = (x) => (Array.isArray(x) && x[0] !== 'call' ? P[x[0]] : 9), w = (x, min) => (lvl(x) < min ? `(${go(x)})` : go(x)); if (o === 'neg') return `-${w(a, 4)}`; const p = P[o], op = d.op?.[o] ?? o; return `${w(a, o === '^' ? 6 : p)}${o === '^' ? op : ` ${op} `}${w(b, o === '^' ? 6 : p + 1)}`; };
  return go(e);
}
const ML = { '+': 'plus', '-': 'minus', '*': 'times', '/': 'divide', '^': 'power', '<': 'lt', '>': 'gt', '<=': 'leq', '>=': 'geq', and: 'and', neg: 'minus', log: 'ln' };
export function mathml(e) {
  if (typeof e === 'number') { const s = String(e), m = s.match(/^(.*)e(.*)$/); return m ? `<cn type="e-notation">${m[1]}<sep/>${m[2]}</cn>` : `<cn>${s}</cn>`; }
  if (typeof e === 'string') return e === 't' ? '<csymbol encoding="text" definitionURL="http://www.sbml.org/sbml/symbols/time">t</csymbol>' : `<ci>${e}</ci>`;
  const [o, a, b] = e; if (o === 'call') return a === 'sqrt' ? `<apply><root/>${mathml(b)}</apply>` : `<apply><${ML[a] ?? a}/>${mathml(b)}</apply>`;
  return `<apply><${ML[o]}/>${mathml(a)}${o === 'neg' ? '' : mathml(b)}</apply>`;
}
/** Integrates a model definition with RK4 and grid-aligned events; returns final states and samples. */
export function compile(m) {
  const S = Object.keys(m.s), aux = (m.aux ?? []).map(([n, ...r]) => [n, ...r.slice(0, 3).map(parse)]), ds = S.map((k) => parse(m.s[k][1])), ev = (m.ev ?? []).map((e) => ({ when: parse(e.when), set: Object.entries(e.set).map(([k, v]) => [k, parse(v)]) }));
  const env = (t, y) => { const E = { ...m.p, t }; S.forEach((k, i) => { E[k] = y[i]; }); for (const a of aux) E[a[0]] = a.length === 2 ? evaluate(a[1], E) : evaluate(evaluate(a[1], E) ? a[2] : a[3], E); return E; };
  return { S, env, rhs: (t, y) => { const E = env(t, y); return ds.map((d) => evaluate(d, E)); }, events: (t, y) => { for (const e of ev) { const E = env(t, y); if (evaluate(e.when, E)) for (const [k, x] of e.set) y[S.indexOf(k)] = evaluate(x, E); } return y; } };
}
export function simulate(m, every = 1) {
  const c = compile(m), n = Math.round(m.T / m.dt), h = m.dt, out = []; let y = c.S.map((k) => m.s[k][0]); const ax = (a, b, s) => a.map((v, i) => v + s * b[i]);
  for (let i = 0; i <= n; i++) { const t = +(i * h).toFixed(6); if (m.ev) y = c.events(t + 1e-9, y); if (i % every === 0) out.push([t, ...y]); if (i === n) break; const a = c.rhs(t, y), b = c.rhs(t + h / 2, ax(y, a, h / 2)), d = c.rhs(t + h / 2, ax(y, b, h / 2)), e = c.rhs(t + h, ax(y, d, h)); y = y.map((v, j) => v + (h / 6) * (a[j] + 2 * b[j] + 2 * d[j] + e[j])); }
  return { names: c.S, rows: out, final: Object.fromEntries(c.S.map((k, j) => [k, y[j]])) };
}
