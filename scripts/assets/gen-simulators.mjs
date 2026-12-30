// Writes the simulator exports (Brian2, Julia, GNU Octave, NMODL, NeuroML2/LEMS, SBML) from content-equations.mjs,
// then reads every file back and compares its derivatives, conditionals and events with the source definition.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ASSETS, ROOT } from './kernels.mjs';
import { equations } from './content-equations.mjs';
import { NETWORKS, NET_DURATION } from './content-networks.mjs';
import { compile, evaluate, mathml, parse, print } from './expr.mjs';

const REG = JSON.parse(readFileSync(join(ROOT, 'registries/scientific-models/scientific-models.json'), 'utf8')), models = Array.isArray(REG) ? REG : Object.values(REG).find(Array.isArray);
const xe = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'), at = (s) => xe(s).replace(/"/g, '&quot;');
const D = {
  octave: { id: (n) => n, op: { and: '&&' } }, julia: { id: (n) => n, op: { and: '&&' } }, nmodl: { fn: { abs: 'fabs' }, op: { and: '&&' } }, brian2: { id: (n) => (n === 't' ? '(t/ms)' : n), op: { '^': '**' } },
  lems: { id: (n) => (n === 't' ? '(t / MSEC)' : n), fn: { log: 'ln' }, op: { '<': '.lt.', '>': '.gt.', '<=': '.leq.', '>=': '.geq.', and: '.and.' } },
};
const px = (lang) => (src) => print(parse(src), D[lang]);

const EMIT = {
  octave: { file: (k) => `model_${k}.m`, make: (m, h, k) => { const e = px('octave'), S = Object.keys(m.s), P = Object.entries(m.p), un = `  ${P.map(([a]) => `${a} = p.${a};`).join(' ')}\n  ${S.map((s, i) => `${s} = y(${i + 1});`).join(' ')}`, aux = (m.aux ?? []).map(([n, a, b, c]) => (b === undefined ? `  ${n} = ${e(a)};` : `  if ${e(a)}\n    ${n} = ${e(b)};\n  else\n    ${n} = ${e(c)};\n  end`)).join('\n');
    return `% ${h.lines.join('\n% ')}
%
% Usage: [t, Y] = model_${k}();   columns of Y: ${S.join(', ')}
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_${k}(T, dt)
  if nargin < 1, T = ${m.T}; end
  if nargin < 2, dt = ${m.dt}; end
${P.map(([a, v]) => `  p.${a} = ${v};`).join('\n')}
  y = [${S.map((s) => m.s[s][0]).join('; ')}];
  n = round(T / dt);
  t = (0:n)' * dt;
  Y = zeros(n + 1, numel(y));
  for k = 1:n + 1
    y = events(t(k) + 1e-9, y, p);
    Y(k, :) = y';
    k1 = derivatives(t(k), y, p);
    k2 = derivatives(t(k) + dt / 2, y + dt / 2 * k1, p);
    k3 = derivatives(t(k) + dt / 2, y + dt / 2 * k2, p);
    k4 = derivatives(t(k) + dt, y + dt * k3, p);
    y = y + dt / 6 * (k1 + 2 * k2 + 2 * k3 + k4);
  end
end

function dy = derivatives(t, y, p)
${un}
${aux}
  dy = zeros(${S.length}, 1);
${S.map((s, i) => `  dy(${i + 1}) = ${e(m.s[s][1])};`).join('\n')}
end

function y = events(t, y, p)
${(m.ev ?? []).map((v) => `${un}\n${aux}\n  if ${e(v.when)}\n${Object.entries(v.set).map(([s, x]) => `    y(${S.indexOf(s) + 1}) = ${e(x)};`).join('\n')}\n  end`).join('\n') || '  % This model has no discontinuous events.'}
end
`; } },
  julia: { file: (k) => `model_${k}.jl`, make: (m, h, k) => { const e = px('julia'), S = Object.keys(m.s), P = Object.entries(m.p), un = `    (; ${P.map(([a]) => a).join(', ')}) = p\n    ${S.join(', ')}${S.length === 1 ? ',' : ''} = y`, aux = (m.aux ?? []).map(([n, a, b, c]) => (b === undefined ? `    ${n} = ${e(a)}` : `    ${n} = ${e(a)} ? ${e(b)} : ${e(c)}`)).join('\n');
    return `# ${h.lines.join('\n# ')}
#
# Usage: include("model_${k}.jl"); t, Y = simulate()   # columns of Y: ${S.join(', ')}
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (${P.map(([a, v]) => `${a} = ${Number.isInteger(v) ? v.toFixed(1) : v}`).join(', ')},)
const INITIAL = Float64[${S.map((s) => m.s[s][0]).join(', ')}]

function derivatives(t, y, p)
${un}
${aux}
    return Float64[
${S.map((s) => `        ${e(m.s[s][1])},  # d${s}/dt`).join('\n')}
    ]
end

function events!(t, y, p)
${(m.ev ?? []).map((v) => `${un}\n${aux}\n    if ${e(v.when)}\n${Object.entries(v.set).map(([s, x]) => `        y[${S.indexOf(s) + 1}] = ${e(x)}`).join('\n')}\n    end`).join('\n') || '    # This model has no discontinuous events.'}
    return y
end

function simulate(; T = ${m.T}, dt = ${m.dt}, p = PARAMETERS)
    n = round(Int, T / dt)
    t = collect(0:n) .* dt
    Y = zeros(n + 1, length(INITIAL))
    y = copy(INITIAL)
    for k in 1:n+1
        events!(t[k] + 1e-9, y, p)
        Y[k, :] .= y
        k1 = derivatives(t[k], y, p)
        k2 = derivatives(t[k] + dt / 2, y .+ dt / 2 .* k1, p)
        k3 = derivatives(t[k] + dt / 2, y .+ dt / 2 .* k2, p)
        k4 = derivatives(t[k] + dt, y .+ dt .* k3, p)
        y = y .+ dt / 6 .* (k1 .+ 2 .* k2 .+ 2 .* k3 .+ k4)
    end
    return t, Y
end
`; } },
  nmodl: { file: (k) => `model_${k}.mod`, make: (m, h, k) => { const e = px('nmodl'), S = Object.keys(m.s), P = Object.entries(m.p), A = (m.aux ?? []).map((a) => a[0]);
    return `TITLE ${h.title}
COMMENT
${h.lines.map((l) => `  ${l}`).join('\n')}

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel${k}, and use a fixed step of ${m.dt} ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel${k}
    RANGE ${[...S, ...P.map(([a]) => a), ...A].join(', ')}
}

UNITSOFF

PARAMETER {
${P.map(([a, v]) => `    ${a} = ${v}`).join('\n')}
}

STATE {
    ${S.join('\n    ')}
}

ASSIGNED {
    ${['dt', ...A].join('\n    ')}
}

INITIAL {
${S.map((s) => `    ${s} = ${m.s[s][0]}`).join('\n')}
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
${S.map((s) => `    ${s}' = ${e(m.s[s][1])}`).join('\n')}
}
${m.ev ? `
BEFORE STEP {
${m.ev.map((v) => `    rates()\n    if (${e(v.when)}) {\n${Object.entries(v.set).map(([s, x]) => `        ${s} = ${e(x)}`).join('\n')}\n    }`).join('\n')}
}
` : ''}
PROCEDURE rates() {
${(m.aux ?? []).map(([n, a, b, c]) => (b === undefined ? `    ${n} = ${e(a)}` : `    if (${e(a)}) {\n        ${n} = ${e(b)}\n    } else {\n        ${n} = ${e(c)}\n    }`)).join('\n') || '    : no auxiliary quantities'}
}

UNITSON
`; } },
  brian2: { file: (k) => `model-${k}-brian2.py`, make: (m, h, k) => { const e = px('brian2'), S = Object.keys(m.s), i = Number(k), net = NETWORKS[i], M = S.slice(0, 4);
    return `"""${h.lines.join('\n')}

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python ${`model-${k}-brian2.py`}${net ? ' [--network]\nWith --network the full random network is simulated instead of the reduced model.' : ''}
"""
${net ? 'import sys\n\nimport numpy as np\nfrom brian2 import Hz, NeuronGroup, PoissonInput, SpikeGeneratorGroup, SpikeMonitor, StateMonitor, Synapses, defaultclock, ms, run, second, seed' : 'from brian2 import NeuronGroup, StateMonitor, defaultclock, ms, run'}

PARAMETERS = {
${Object.entries(m.p).map(([a, v]) => `    "${a}": ${Number.isInteger(v) ? v.toFixed(1) : v},`).join('\n')}
}

EQUATIONS = """
${S.map((s) => `d${s}/dt = (${e(m.s[s][1])})/ms : 1`).join('\n')}
${(m.aux ?? []).map(([n, a, b, c, free]) => (b === undefined ? `${n} = ${e(a)} : 1` : free ? `${n} = ${e(free)} : 1` : `${n} = int(${e(a)})*(${e(b)}) + int(not (${e(a)}))*(${e(c)}) : 1`)).join('\n')}
"""
${m.ev ? `
# Discontinuous events: name -> (condition, statements)
EVENTS = {
${m.ev.map((v, q) => `    "event_${q + 1}": ("${e(v.when)}", """${Object.entries(v.set).map(([s, x]) => `${s} = ${e(x)}`).join('\n        ')}"""),`).join('\n')}
}
` : ''}

def simulate(duration=${m.T}):
    defaultclock.dt = ${m.dt} * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS${m.ev ? ', events={name: condition for name, (condition, _) in EVENTS.items()}' : ''})
${S.map((s) => `    group.${s} = ${m.s[s][0]}`).join('\n')}
${m.ev ? '    for name, (_, statements) in EVENTS.items():\n        group.run_on_event(name, statements)\n' : ''}    monitor = StateMonitor(group, ${JSON.stringify(M)}, record=0)
    run(duration * ms)
    return monitor
${net ? `

DURATION = ${NET_DURATION[i]}  # ms


def simulate_network():
    seed(42)
    rng = np.random.default_rng(42)
    defaultclock.dt = ${i === 27 || i === 28 ? 0.5 : 0.1} * ms
${net}
` : ''}

if __name__ == "__main__":
${net ? '    if "--network" in sys.argv:\n        simulate_network()\n        sys.exit()\n' : ''}    result = simulate()
    for name in ${JSON.stringify(M)}:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
`; } },
  neuroml2: { file: (k) => `model-${k}.nml`, make: (m, h, k) => { const e = (s) => at(px('lems')(s)), S = Object.keys(m.s), P = Object.entries(m.p), T = `CortexiaModel${k}`;
    return `<?xml version="1.0" encoding="UTF-8"?>
<neuroml xmlns="http://www.neuroml.org/schema/neuroml2" id="cortexia_model_${k}">
  <notes>${xe(h.lines.join('\n'))}

Defines the LEMS component type ${T}. All quantities are plain numbers in the units above.
Include this file in a LEMS simulation (jNeuroML, pyNeuroML) with dt = ${m.dt} ms.</notes>
  <ComponentType name="${T}" description="${at(h.title)}">
${P.map(([a]) => `    <Parameter name="${a}" dimension="none"/>`).join('\n')}
    <Constant name="MSEC" dimension="time" value="1ms"/>
${S.map((s) => `    <Exposure name="${s}" dimension="none"/>`).join('\n')}
    <Dynamics>
${S.map((s) => `      <StateVariable name="${s}" dimension="none" exposure="${s}"/>`).join('\n')}
${(m.aux ?? []).map(([n, a, b, c]) => (b === undefined ? `      <DerivedVariable name="${n}" dimension="none" value="${e(a)}"/>` : `      <ConditionalDerivedVariable name="${n}" dimension="none">\n        <Case condition="${e(a)}" value="${e(b)}"/>\n        <Case value="${e(c)}"/>\n      </ConditionalDerivedVariable>`)).join('\n')}
${S.filter((s) => m.s[s][1] !== '0').map((s) => `      <TimeDerivative variable="${s}" value="(${e(m.s[s][1])}) / MSEC"/>`).join('\n')}
      <OnStart>
${S.map((s) => `        <StateAssignment variable="${s}" value="${m.s[s][0]}"/>`).join('\n')}
      </OnStart>
${(m.ev ?? []).map((v) => `      <OnCondition test="${e(v.when)}">\n${Object.entries(v.set).map(([s, x]) => `        <StateAssignment variable="${s}" value="${e(x)}"/>`).join('\n')}\n      </OnCondition>`).join('\n')}
    </Dynamics>
  </ComponentType>
  <${T} id="${T}_default" ${P.map(([a, v]) => `${a}="${v}"`).join(' ')}/>
</neuroml>
`.replace(/\n\n(?= {4})/g, '\n'); } },
  sbml: { file: (k) => `model-${k}.sbml.xml`, make: (m, h, k) => { const M = (s) => `<math xmlns="http://www.w3.org/1998/Math/MathML">${mathml(parse(s))}</math>`, S = Object.keys(m.s);
    const pw = (a, b, c) => `<math xmlns="http://www.w3.org/1998/Math/MathML"><piecewise><piece>${mathml(parse(b))}${mathml(parse(a))}</piece><otherwise>${mathml(parse(c))}</otherwise></piecewise></math>`;
    return `<?xml version="1.0" encoding="UTF-8"?>
<sbml xmlns="http://www.sbml.org/sbml/level3/version1/core" level="3" version="1">
  <model id="cortexia_model_${k}" name="${at(h.title)}">
    <notes>
      <body xmlns="http://www.w3.org/1999/xhtml">
${h.lines.map((l) => `        <p>${xe(l)}</p>`).join('\n')}
        <p>Time is in milliseconds. Simulate ${m.T} ms with steps of ${m.dt} ms or smaller.</p>
      </body>
    </notes>
    <listOfParameters>
${Object.entries(m.p).map(([a, v]) => `      <parameter id="${a}" value="${v}" constant="true"/>`).join('\n')}
${S.map((s) => `      <parameter id="${s}" value="${m.s[s][0]}" constant="false"/>`).join('\n')}
${(m.aux ?? []).map(([n]) => `      <parameter id="${n}" constant="false"/>`).join('\n')}
    </listOfParameters>
    <listOfRules>
${(m.aux ?? []).map(([n, a, b, c]) => `      <assignmentRule variable="${n}">${b === undefined ? M(a) : pw(a, b, c)}</assignmentRule>`).join('\n')}
${S.filter((s) => m.s[s][1] !== '0').map((s) => `      <rateRule variable="${s}">${M(m.s[s][1])}</rateRule>`).join('\n')}
    </listOfRules>
${m.ev ? `    <listOfEvents>\n${m.ev.map((v, q) => `      <event id="event_${q + 1}" useValuesFromTriggerTime="true">\n        <trigger initialValue="false" persistent="true">${M(v.when)}</trigger>\n        <listOfEventAssignments>\n${Object.entries(v.set).map(([s, x]) => `          <eventAssignment variable="${s}">${M(x)}</eventAssignment>`).join('\n')}\n        </listOfEventAssignments>\n      </event>`).join('\n')}\n    </listOfEvents>\n` : ''}  </model>
</sbml>
`.replace(/\n\n(?= {6})/g, '\n'); } },
};

/* ── Read-back: rebuild the definition from the text of each file ── */
const tidy = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&&/g, ' and ').replace(/\.(lt|gt|leq|geq|and)\./g, (_, o) => ({ lt: '<', gt: '>', leq: '<=', geq: '>=', and: ' and ' })[o]).replace(/\(t \/ MSEC\)|\(t\/ms\)/g, 't');
const all = (s, re) => [...s.matchAll(re)];
function unMath(x) {
  const tk = x.match(/<[^>]+>|[^<]+/g).map((q) => q.trim()).filter(Boolean); let i = 0;
  const N = { plus: '+', times: '*', divide: '/', power: '^', lt: '<', gt: '>', leq: '<=', geq: '>=', and: 'and' };
  const node = () => { const t = tk[i++]; if (t.startsWith('<cn')) { let v = tk[i++]; if (tk[i] === '<sep/>') { i++; v += `e${tk[i++]}`; } i++; return Number(v); } if (t === '<ci>' || t.startsWith('<csymbol')) { const v = tk[i]; i += 2; return v; }
    if (t === '<piecewise>') { i++; const v = node(), c = node(); i += 2; const o = node(); i += 2; return ['if', c, v, o]; }
    if (t !== '<apply>') throw new Error(`MathML ${t}`); const op = tk[i++].replace(/[</>]/g, ''), a = []; while (tk[i] !== '</apply>') a.push(node()); i++;
    if (op === 'minus') return a.length === 1 ? ['neg', a[0]] : ['-', ...a]; if (N[op]) return [N[op], ...a]; return ['call', op === 'root' ? 'sqrt' : op, a[0]]; };
  i = 1; return node();
}
function readBack(lang, s) {
  const r = { p: {}, s: {}, aux: [], ev: [] }, E = (x) => parse(tidy(x)), IF = (c, a, b) => ['if', E(c), E(a), E(b)];
  if (lang === 'octave' || lang === 'julia') {
    const o = lang === 'octave', cut = s.slice(s.indexOf(o ? 'function dy = derivatives' : 'function derivatives')), [d, evs] = [cut.slice(0, cut.indexOf('\nend\n')), cut.slice(cut.indexOf('\nend\n'))];
    if (o) all(s, /^ {2}p\.(\w+) = (.+);$/gm).forEach((q) => { r.p[q[1]] = Number(q[2]); }); else all(s.match(/const PARAMETERS = \((.*),\)/)[1], /(\w+) = ([^,]+)/g).forEach((q) => { r.p[q[1]] = Number(q[2]); });
    const init = (o ? s.match(/^ {2}y = \[(.*)\];$/m)[1].split('; ') : s.match(/INITIAL = Float64\[(.*)\]/)[1].split(', ')).map(Number);
    const S = o ? all(d.split('\n')[2], /(\w+) = y\(\d+\)/g).map((q) => q[1]) : d.split('\n')[2].split(' = y')[0].trim().replace(/,$/, '').split(', ');
    const aux = o ? all(d, /^ {2}if (.+)\n {4}(\w+) = (.+);\n {2}else\n {4}\w+ = (.+);\n {2}end|^ {2}(\w+) = (?!p\.|y\(|zeros)(.+);$/gm).map((q) => (q[5] ? [q[5], E(q[6])] : [q[2], IF(q[1], q[3], q[4])])) : all(d, /^ {4}(\w+) = (.+?)(?: \? (.+) : (.+))?$/gm).filter((q) => q[2] !== 'y').map((q) => (q[3] ? [q[1], IF(q[2], q[3], q[4])] : [q[1], E(q[2])]));
    r.aux = aux; const ds = o ? all(d, /^ {2}dy\(\d+\) = (.+);$/gm) : all(d, /^ {8}(.+),\s+# d/gm); S.forEach((n, i) => { r.s[n] = [init[i], E(ds[i][1])]; });
    all(evs, o ? /^ {2}if (.+)\n((?: {4}y\(\d+\) = .+;\n)+) {2}end/gm : /^ {4}if (.+)\n((?: {8}y\[\d+\] = .+\n)+) {4}end/gm).forEach((q) => r.ev.push({ when: E(q[1]), set: all(q[2], /y[[(](\d+)[\])] = (.+?);?$/gm).map((z) => [S[z[1] - 1], E(z[2])]) }));
  } else if (lang === 'nmodl') {
    const B = (n) => { const i = s.search(new RegExp(`^${n} \\{`, 'm')); return i < 0 ? '' : s.slice(i, s.indexOf('\n}', i)); }, set = (b) => all(b, /^ {4}(\w+) = (.+)$/gm), init = Object.fromEntries(set(B('INITIAL')).map((q) => [q[1], Number(q[2])]));
    set(B('PARAMETER')).forEach((q) => { r.p[q[1]] = Number(q[2]); }); all(B('DERIVATIVE states'), /^ {4}(\w+)' = (.+)$/gm).forEach((q) => { r.s[q[1]] = [init[q[1]], E(q[2])]; });
    r.aux = all(B('PROCEDURE rates\\(\\)'), /^ {4}if \((.+)\) \{\n {8}(\w+) = (.+)\n {4}\} else \{\n {8}\w+ = (.+)|^ {4}(\w+) = (.+)$/gm).map((q) => (q[5] ? [q[5], E(q[6])] : [q[2], IF(q[1], q[3], q[4])]));
    all(B('BEFORE STEP'), /^ {4}if \((.+)\) \{\n((?: {8}.+\n)+)/gm).forEach((q) => r.ev.push({ when: E(q[1]), set: all(q[2], /(\w+) = (.+)$/gm).map((z) => [z[1], E(z[2])]) }));
  } else if (lang === 'brian2') {
    all(s, /^ {4}"(\w+)": ([-\d.e]+),$/gm).forEach((q) => { r.p[q[1]] = Number(q[2]); }); const init = Object.fromEntries(all(s, /^ {4}group\.(\w+) = (\S+)$/gm).map((q) => [q[1], Number(q[2])])), eq = s.split('EQUATIONS = """')[1].split('"""')[0];
    all(eq, /^d(\w+)\/dt = \((.+)\)\/ms : 1$/gm).forEach((q) => { r.s[q[1]] = [init[q[1]], E(q[2])]; });
    r.aux = all(eq, /^(?!d\w+\/dt)(\w+) = (.+) : 1$/gm).map((q) => { const c = q[2].match(/^int\((.+)\)\*\((.+)\) \+ int\(not \((.+)\)\)\*\((.+)\)$/); if (c && c[1] !== c[3]) throw new Error('branch'); return c ? [q[1], IF(c[1], c[2], c[4])] : [q[1], E(q[2])]; });
    all(s, /"event_\d+": \("(.+)", """([^"]+)"""\)/g).forEach((q) => r.ev.push({ when: E(q[1]), set: q[2].split('\n').map((z) => z.trim().match(/^(\w+) = (.+)$/)).map((z) => [z[1], E(z[2])]) }));
  } else if (lang === 'neuroml2') {
    const inst = s.match(/<CortexiaModel\d+ id="\w+" (.*)\/>/)[1]; all(inst, /(\w+)="([^"]+)"/g).forEach((q) => { r.p[q[1]] = Number(q[2]); });
    const st = s.match(/<OnStart>([\s\S]*?)<\/OnStart>/)[1]; all(st, /variable="(\w+)" value="([^"]+)"/g).forEach((q) => { r.s[q[1]] = [Number(q[2]), 0]; }); all(s, /<TimeDerivative variable="(\w+)" value="\((.+)\) \/ MSEC"\/>/g).forEach((q) => { r.s[q[1]][1] = E(q[2]); });
    r.aux = all(s, /<DerivedVariable name="(\w+)" dimension="none" value="([^"]+)"|<ConditionalDerivedVariable name="(\w+)"[^>]*>\s*<Case condition="([^"]+)" value="([^"]+)"\/>\s*<Case value="([^"]+)"/g).map((q) => (q[1] ? [q[1], E(q[2])] : [q[3], IF(q[4], q[5], q[6])]));
    all(s, /<OnCondition test="([^"]+)">([\s\S]*?)<\/OnCondition>/g).forEach((q) => r.ev.push({ when: E(q[1]), set: all(q[2], /variable="(\w+)" value="([^"]+)"/g).map((z) => [z[1], E(z[2])]) }));
  } else {
    all(s, /<parameter id="(\w+)" value="([^"]+)" constant="(\w+)"/g).forEach((q) => { if (q[3] === 'true') r.p[q[1]] = Number(q[2]); else r.s[q[1]] = [Number(q[2]), 0]; });
    all(s, /<rateRule variable="(\w+)">(.*?)<\/rateRule>/g).forEach((q) => { r.s[q[1]][1] = unMath(q[2]); }); r.aux = all(s, /<assignmentRule variable="(\w+)">(.*?)<\/assignmentRule>/g).map((q) => [q[1], unMath(q[2])]);
    all(s, /<event [\s\S]*?<\/event>/g).forEach((q) => r.ev.push({ when: unMath(q[0].match(/<trigger[^>]*>(.*?)<\/trigger>/)[1]), set: all(q[0], /<eventAssignment variable="(\w+)">(.*?)<\/eventAssignment>/g).map((z) => [z[1], unMath(z[2])]) }));
  }
  return r;
}
const ev = (e, E) => (Array.isArray(e) && e[0] === 'if' ? ev(evaluate(e[1], E) ? e[2] : e[3], E) : evaluate(e, E));
function verify(m, r, lang, k) {
  const c = compile(m), same = (a, b, w) => { if (!(Math.abs(a - b) <= 1e-8 * Math.max(1, Math.abs(a)))) throw new Error(`${lang} ${k}: ${w} differs (${a} vs ${b})`); };
  if (Object.keys(r.p).length !== Object.keys(m.p).length || Object.keys(r.s).join() !== c.S.join() || r.aux.length !== (m.aux ?? []).length || r.ev.length !== (m.ev ?? []).length) throw new Error(`${lang} ${k}: structure differs`);
  for (const [a, v] of Object.entries(m.p)) same(v, r.p[a], a); c.S.forEach((n) => same(m.s[n][0], r.s[n][0], `${n}(0)`));
  let u = 7; const rnd = () => (u = (u * 16807) % 2147483647) / 2147483647;
  for (let q = 0; q < 40; q++) {
    const y = c.S.map((n) => { const v = m.s[n][0]; return v < -40 ? v + 60 * rnd() : v + (0.5 + Math.abs(v)) * (rnd() - 0.3); }), t = m.T * rnd(), A = c.env(t, y), E = { ...r.p, t }; c.S.forEach((n, i) => { E[n] = y[i]; });
    for (const [n, x] of r.aux) { E[n] = ev(x, E); same(A[n], E[n], n); } c.rhs(t, y).forEach((v, i) => same(v, ev(r.s[c.S[i]][1], E), `d${c.S[i]}/dt`));
    (m.ev ?? []).forEach((v, i) => { if (Boolean(evaluate(parse(v.when), A)) !== Boolean(ev(r.ev[i].when, E))) throw new Error(`${lang} ${k}: event ${i} condition`); const z = Object.entries(v.set); if (z.length !== r.ev[i].set.length) throw new Error(`${lang} ${k}: event ${i} size`); const F = { ...E }; z.forEach(([n, x], j) => { same(evaluate(parse(x), A), ev(r.ev[i].set[j][1], F), `event ${n}`); if (r.ev[i].set[j][0] !== n) throw new Error('target'); F[n] = ev(r.ev[i].set[j][1], F); }); });
  }
}
let n = 0;
for (const M of models) {
  const k = M.id.slice(-3), m = equations(Number(k)), title = `${M.id}: ${M.name}`, plain = (s) => s.replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/−/g, '-');
  const h = { title: plain(title), lines: [title, `Equations and default parameters of the CORTEXIA browser model.${m.note ? ` ${m.note}` : ''}`, `Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).`, `References: ${M.references.join(', ')}. For education and research, not for clinical use.`].map(plain) };
  for (const [lang, L] of Object.entries(EMIT)) { const f = join(ASSETS, 'exports/simulators', lang, L.file(k)), text = L.make(m, h, k); verify(m, readBack(lang, text), lang, k); writeFileSync(f, text); n++; }
}
console.log(`${n} simulator files written; every file read back and equal to its source definition.`);
