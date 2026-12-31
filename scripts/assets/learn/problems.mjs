// Problem sets. Every number is calculated when the files are made: `a` receives run(modelId, presetId | overrides) → metrics, and out(...) → the whole output.
// { q: task, a: answer, u: unit, tol: allowed difference in %, how: solution, m: model to open }. Open tasks have `check` (what a good answer contains) and no number.
const log = Math.log, exp = Math.exp, sqrt = Math.sqrt, RTF = 26.727; // RT/F in mV at 37 °C (310.15 K)
export const TRACKS = {
  'track-01-neuron': { title: 'Single neurons', topic: 7, models: ['MODEL-001', 'MODEL-005', 'MODEL-009', 'MODEL-010'],
    undergrad: [
      { q: 'A neuron has 140 mM potassium inside and 4 mM outside. Calculate the Nernst potential of potassium at 37 °C.', a: () => RTF * log(4 / 140), u: 'mV', tol: 2, how: 'E = (RT/F) · ln(out/in) = 26.7 mV · ln(4/140). The result is negative because potassium flows out and leaves negative charge behind.' },
      { q: 'A membrane has a resistance of 100 MΩ and a time constant of 20 ms. How large is its capacitance?', a: () => 200, u: 'pF', tol: 1, how: 'τ = R · C, so C = 20 ms / 100 MΩ = 200 pF.' },
      { q: 'Open the Hodgkin–Huxley model and choose the preset “Repetitive firing (10 µA/cm²)”. How many spikes do you count in the run?', m: 'MODEL-001', p: 'step10', a: (run) => run('MODEL-001', 'step10').spikeCount, u: 'spikes', tol: 0, how: 'Read “Spike count” in the results. A constant current above threshold makes this model fire in a regular rhythm.' },
    ],
    graduate: [
      { q: 'A leaky integrate-and-fire cell rests at −70 mV and has its threshold at −50 mV. Its resistance is 100 MΩ. Which constant current just reaches the threshold?', m: 'MODEL-005', a: (run) => run('MODEL-005', 'supra').rheobasePa, u: 'pA', tol: 1, how: 'In the steady state V = E + R · I. The current is 20 mV / 100 MΩ = 200 pA. The Lab shows it as “Rheobase”.' },
      { q: 'The same cell receives 300 pA. It resets to −65 mV and pauses 2 ms after each spike; its time constant is 20 ms. Calculate the firing rate.', m: 'MODEL-005', p: 'supra', a: () => 1000 / (2 + 20 * log((30 - 5) / (30 - 20))), u: 'Hz', tol: 2, how: 'T = t_ref + τ · ln((RI − V_reset) / (RI − V_th)) with voltages measured from rest: 2 + 20 · ln(25/10) = 20.3 ms. The rate is 1/T.' },
      { q: 'A dendrite has the length constant λ = 250 µm, is 500 µm long and is closed at the far end. Which fraction of the voltage at the start is left at the end?', m: 'MODEL-010', p: 'steady', a: () => 1 / Math.cosh(2), u: '', tol: 2, how: 'V(L)/V(0) = 1 / cosh(L/λ) = 1 / cosh(2). An infinitely long cable would leave only e⁻² = 0.135.' },
    ],
    research: [
      { q: 'Find the smallest constant current that makes the Hodgkin–Huxley model fire at least 5 spikes in a 200 ms run. Search in steps of 0.1 µA/cm².', m: 'MODEL-001', a: (run) => { for (let i = 50; i < 90; i++) if (run('MODEL-001', { stimulus: { kind: 'step', amplitude: i / 10, startMs: 10 }, durationMs: 200 }).spikeCount >= 5) return i / 10; return NaN; }, u: 'µA/cm²', tol: 2, how: 'Use the sweep in the Lab. Just below this current the cell fires once or a few times and then stays silent, so ask for several spikes and not for one.' },
      { q: 'By which factor does the firing rate change when you raise the temperature from 6.3 °C to 12.3 °C at 10 µA/cm² (run of 200 ms)?', m: 'MODEL-001', a: (run) => { const f = (t) => run('MODEL-001', { params: { T_celsius: t }, stimulus: { kind: 'step', amplitude: 10, startMs: 10 }, durationMs: 200 }).firingRateHz; return f(12.3) / f(6.3); }, u: '', tol: 5, how: 'All gates move φ = 3^((T − 6.3)/10) = 1.93 times faster. The rate rises less than that, because charging the membrane does not depend on φ.' },
      { q: 'Two models fire at the same rate for one current. Design a test that tells them apart.', check: ['Names a second condition: another current, a short pulse, noise or a drug.', 'States a different prediction for each model before the test.', 'Says which result would speak against each model.'] },
    ] },
  'track-02-synapse': { title: 'Synapses', topic: 5, models: ['MODEL-012', 'MODEL-013', 'MODEL-014', 'MODEL-016'],
    undergrad: [
      { q: 'A synapse has a conductance of 2 nS and a reversal potential of 0 mV. How large is its current when the cell is held at −70 mV?', a: () => -140, u: 'pA', tol: 1, how: 'I = g · (V − E) = 2 nS · (−70 mV − 0 mV) = −140 pA. The minus sign means that positive charge flows in.' },
      { q: 'An alpha function has the time constant 2 ms. How long after its start does it reach its peak?', m: 'MODEL-012', p: 'epsc', a: () => 2, u: 'ms', tol: 5, how: 'g(t) = (t/τ) · e^(1 − t/τ) has its maximum at t = τ. Compare with “Time to peak” in the Lab.' },
      { q: 'Open the short-term plasticity model with the preset “Depression-dominated”. What is the ratio of the second to the first response?', m: 'MODEL-016', p: 'std', a: (run) => run('MODEL-016', 'std').pairedPulseRatio, u: '', tol: 2, how: 'Read “Paired-pulse ratio”. A value below 1 means depression: fewer vesicles are ready at the second spike.' },
    ],
    graduate: [
      { q: 'The AMPA conductance rises with 0.4 ms and decays with 2 ms. When does it reach its peak?', m: 'MODEL-013', p: 'kinetics', a: () => (0.4 * 2 / 1.6) * log(5), u: 'ms', tol: 3, how: 't = (τr · τd / (τd − τr)) · ln(τd/τr) = 0.5 ms · ln 5.' },
      { q: 'Which share of NMDA channels is free of magnesium at −70 mV with 1 mM magnesium? Use B = 1 / (1 + [Mg]/3.57 · e^(−0.062 V)).', m: 'MODEL-014', p: 'rest', a: () => 1 / (1 + exp(0.062 * 70) / 3.57), u: '', tol: 3, how: 'e^(0.062 · 70) = 76.7, so B = 1 / (1 + 21.5). Only about 4 % are free. At −20 mV it is already about 50 %.' },
      { q: 'Compare the same NMDA synapse at 1 mM magnesium and without magnesium, both held at −70 mV. How many times larger is the peak inward current without magnesium?', m: 'MODEL-014', a: (run) => { const f = (mg) => run('MODEL-014', { params: { clamp_mode: 1, V_hold: -70, Mg_out_NMDA: mg } }).peakInwardCurrentPa; return f(0) / f(1); }, u: '', tol: 4, how: 'The ratio is 1/B at −70 mV. Switch the model to voltage clamp, so that the voltage stays the same in both runs.' },
    ],
    research: [
      { q: 'Use the preset “Depression-dominated”. At which spike rate (10, 20, 40, 60, 80 or 100 Hz) does the last response of the train first drop below 15 % of the first one?', m: 'MODEL-016', a: (run) => [10, 20, 40, 60, 80, 100].find((f) => run('MODEL-016', { params: { ...P_STD, train_rate: f } }).lastNormalizedAmplitude < 0.15) ?? NaN, u: 'Hz', tol: 0, how: 'Sweep the train rate. The faster the spikes come, the less time there is to refill the vesicles (recovery 800 ms).' },
      { q: 'What is the paired-pulse ratio of the preset “Facilitation-dominated”?', m: 'MODEL-016', p: 'stf', a: (run) => run('MODEL-016', 'stf').pairedPulseRatio, u: '', tol: 2, how: 'The release probability starts low and grows with each spike, so the second response is larger.' },
      { q: 'A colleague finds a paired-pulse ratio of 1.0 and says the synapse has no short-term plasticity. Give a counter-argument and a test.', check: ['Facilitation and depression can cancel each other at one interval.', 'Suggests other intervals or a longer train.', 'Mentions that changes of the receptors can also alter the ratio.'] },
    ] },
  'track-03-population': { title: 'Populations and rhythms', topic: 7, models: ['MODEL-017', 'MODEL-018', 'MODEL-027'],
    undergrad: [
      { q: 'A rhythm has a period of 25 ms. What is its frequency?', a: () => 40, u: 'Hz', tol: 1, how: '1 / 0.025 s = 40 Hz. This lies in the gamma band.' },
      { q: 'Open the Jansen–Rit model with the preset “Alpha rhythm”. At which frequency is the peak of the spectrum?', m: 'MODEL-018', p: 'alpha', a: (run) => run('MODEL-018', 'alpha').peakFrequencyHz, u: 'Hz', tol: 6, how: 'Read “Spectral peak”. The loops between pyramidal cells and interneurons produce a rhythm in the alpha band.' },
      { q: 'Open the Wilson–Cowan model with the preset “Limit-cycle oscillation”. What is its frequency?', m: 'MODEL-017', p: 'cycle', a: (run) => run('MODEL-017', 'cycle').oscillationFrequencyHz, u: 'Hz', tol: 3, how: 'Excitation drives inhibition, and inhibition stops excitation. The time constants of 10 and 20 ms set the speed.' },
    ],
    graduate: [
      { q: 'Kuramoto oscillators have frequencies with a Lorentz distribution of half width γ = 1 rad/s. Above which coupling K do they start to synchronise?', m: 'MODEL-027', a: (run) => run('MODEL-027', 'sync').criticalCoupling, u: 'rad/s', tol: 1, how: 'For this distribution K_c = 2γ.' },
      { q: 'Which order parameter R does the theory predict for K = 4 rad/s and γ = 1 rad/s?', m: 'MODEL-027', p: 'sync', a: () => sqrt(1 - 2 / 4), u: '', tol: 2, how: 'R = √(1 − K_c/K) = √0.5. The simulated value differs a little, because the model has a finite number of oscillators.' },
      { q: 'Which order parameter do you expect on average from 100 oscillators without any coupling?', m: 'MODEL-027', a: () => sqrt(Math.PI / 400), u: '', tol: 15, how: 'Random phases do not cancel completely. The average of R is about √(π/(4N)) = 0.089. A value of this size is therefore no sign of synchrony.' },
    ],
    research: [
      { q: 'Reduce the time constant of inhibition in the Wilson–Cowan preset “Limit-cycle oscillation” from 20 to 16 ms. By how many Hz does the rhythm change?', m: 'MODEL-017', a: (run) => { const f = (t) => run('MODEL-017', { params: { ...P_CYCLE, tau_I: t } }).oscillationFrequencyHz; return f(16) - f(20); }, u: 'Hz', tol: 12, how: 'Faster inhibition ends each cycle earlier, so the frequency rises. Use the preset first and then change only this value.' },
      { q: 'Set the coupling of the Kuramoto model to 1 rad/s (half of the critical value). What average order parameter do you get with the default seed?', m: 'MODEL-027', a: (run) => run('MODEL-027', { params: { K_Kuramoto: 1 } }).orderParameterMean, u: '', tol: 8, how: 'Theory for infinitely many oscillators says 0. The rest comes from the finite number (100). Repeat with 400 oscillators to see it shrink.' },
      { q: 'An EEG shows an alpha peak, and the Jansen–Rit model shows one too. Which measurements would support that the same mechanism is at work?', check: ['A change that affects the two in the same way, for example of the inhibitory time constant by a drug.', 'A prediction beyond the peak frequency, for example the response to a flash.', 'Says that a matching peak alone fits many mechanisms.'] },
    ] },
  'track-04-network': { title: 'Spiking networks', topic: 6, models: ['MODEL-020', 'MODEL-021', 'MODEL-022'],
    undergrad: [
      { q: 'A cell receives 1000 excitatory inputs that each fire at 5 Hz. How many input spikes arrive in 10 ms on average?', a: () => 50, u: 'spikes', tol: 1, how: '1000 · 5 per second · 0.01 s = 50.' },
      { q: 'Open the Brunel network with the preset “Asynchronous irregular”. What is the average rate of the excitatory cells?', m: 'MODEL-021', p: 'AI', a: (run) => run('MODEL-021', 'AI').meanRateEHz, u: 'Hz', tol: 5, how: 'Read “Mean excitatory rate”. Real cortical cells often fire more slowly; this preset drives the network with a strong external input.' },
      { q: 'In the same run, how large is the coefficient of variation of the intervals between spikes?', m: 'MODEL-021', p: 'AI', a: (run) => run('MODEL-021', 'AI').cvIsi, u: '', tol: 6, how: 'A value near 1 means that the cells fire as irregularly as a random process.' },
    ],
    graduate: [
      { q: 'An excitatory synapse causes 0.1 mV, and a cell has 1000 of them. There are 250 inhibitory synapses that are g = 5 times as strong. All cells fire at 10 Hz and τ = 20 ms. How large is the average recurrent input?', a: () => 0.02 * 10 * (1000 * 0.1 - 250 * 0.5), u: 'mV', tol: 2, how: 'μ = τ · ν · (C_E · J − C_I · g · J) = 0.02 s · 10 Hz · (100 − 125) mV. The sum is negative: inhibition wins, because 5 is larger than 4.' },
      { q: 'How many times higher is the excitatory rate in the preset “Synchronous regular” than in “Asynchronous irregular”?', m: 'MODEL-021', p: 'SR', a: (run) => run('MODEL-021', 'SR').meanRateEHz / run('MODEL-021', 'AI').meanRateEHz, u: '', tol: 6, how: 'With g = 3 excitation wins. The cells fire very fast. The refractory period of 2 ms sets an upper limit of 500 Hz.' },
      { q: 'A synfire chain has a delay of 1.5 ms per layer. Which delay per layer do you measure with the preset “Strong synchronous packet”?', m: 'MODEL-020', p: 'stable', a: (run) => run('MODEL-020', 'stable').meanLayerDelayMs, u: 'ms', tol: 5, how: 'It is only a little longer than the synaptic delay, because the many inputs of a packet bring the cells to threshold within a fraction of a millisecond.' },
    ],
    research: [
      { q: 'The Vogels network learns with inhibitory synapses to fire at a target rate. How far is the final excitatory rate from the target of 5 Hz (preset “Self-organized E/I balance”), in percent of the target?', m: 'MODEL-022', p: 'balance', a: (run) => { const x = run('MODEL-022', 'balance'); return 100 * Math.abs(x.finalRateEHz - x.targetRateHz) / x.targetRateHz; }, u: '%', abs: 2, how: 'Subtract the target from “Final excitatory rate” and divide by 5 Hz. A longer run comes closer.' },
      { q: 'Switch the learning off (preset “Plasticity off”). What is the final excitatory rate now?', m: 'MODEL-022', p: 'frozen', a: (run) => run('MODEL-022', 'frozen').finalRateEHz, u: 'Hz', tol: 6, how: 'Without learning the inhibitory synapses stay weak and nothing holds the rate down.' },
      { q: 'You run the Brunel network once and report a rate with three digits. What is missing?', check: ['Several seeds and the spread between them.', 'The model, all settings, the solver, the time step and the length of the run.', 'A check that the start of the run was left out of the average.'] },
    ] },
  'track-05-plasticity': { title: 'Learning', topic: 5, models: ['MODEL-023', 'MODEL-024', 'MODEL-025', 'MODEL-026'],
    undergrad: [
      { q: 'A₊ = 0.01 and τ₊ = 16.8 ms. How much does one pair strengthen the synapse (in % of the maximum) when the presynaptic spike comes 10 ms earlier?', m: 'MODEL-024', a: () => 100 * 0.01 * exp(-10 / 16.8), u: '%', tol: 3, how: 'Δw = A₊ · e^(−Δt/τ₊) = 0.01 · e^(−0.595).' },
      { q: 'A reward of 1 arrives, but the animal expected 0.4. How large is the prediction error?', a: () => 0.6, u: '', tol: 1, how: 'δ = received − expected (for the last moment of a trial). A positive error raises the expectation.' },
      { q: 'Open the STDP model with the preset “Pre before post” (60 pairs, +10 ms). By how many percent does the weight change?', m: 'MODEL-024', p: 'ltp', a: (run) => run('MODEL-024', 'ltp').weightChangePct, u: '%', tol: 3, how: 'Read “Weight change”. It adds up the small changes of all 60 pairs and compares them with the start weight.' },
    ],
    graduate: [
      { q: 'A₊ = 0.01, τ₊ = 16.8 ms, A₋ = 0.0105, τ₋ = 33.7 ms. How large is the total area of the learning window (in ms)?', m: 'MODEL-024', a: () => 0.01 * 16.8 - 0.0105 * 33.7, u: 'ms', tol: 3, how: 'A₊τ₊ − A₋τ₋ = 0.168 − 0.354. The area is negative, so random spikes weaken the synapse on average.' },
      { q: 'In TD learning with γ = 0.95 and steps of 100 ms, a cue comes 1000 ms before a reward of 1. Which value does the cue get after long training?', m: 'MODEL-026', a: () => 0.95 ** 10, u: '', tol: 4, how: 'The value shrinks by γ in each step: 0.95¹⁰. The Lab shows the same number as “Theoretical cue response”.' },
      { q: 'With Oja’s rule and α = 1, what length does the weight vector reach?', m: 'MODEL-023', p: 'oja', a: (run) => run('MODEL-023', 'oja').expectedNorm, u: '', tol: 2, how: 'The rule keeps |w|² at 1/α. Without this term (Hebb) the weights grow until they hit the limit.' },
    ],
    research: [
      { q: 'Run the preset “Pre before post” with Δt = +40 ms instead of +10 ms. What share of the original weight change is left?', m: 'MODEL-024', a: (run) => { const f = (d) => run('MODEL-024', { params: { ...P_LTP, delta_t: d } }).weightChangePct; return f(40) / f(10); }, u: '', tol: 8, how: 'For single pairs the ratio is e^(−30/16.8) = 0.17. Pairs of neighbouring repetitions also interact a little, so the simulated value can differ.' },
      { q: 'Half of the rewards are left out at random (preset “Partial reinforcement”). How large is the average response to a reward that does arrive, late in training?', m: 'MODEL-026', p: 'partial', a: (run) => run('MODEL-026', 'partial').deltaUsLateMean, u: '', abs: 0.08, how: 'The model learns to expect about 0.5. A reward of 1 is therefore always a positive surprise of about 0.5, however long the training lasts.' },
      { q: 'A timing rule from a dish is used to explain learning in a living animal. List what may be different.', check: ['Firing patterns are irregular and not neat pairs.', 'Calcium, dopamine and other signals change the rule.', 'Synapses far from the cell body see another voltage.', 'Proposes an experiment in the animal.'] },
    ] },
  'track-06-connectome': { title: 'Brain networks', topic: 6, models: ['MODEL-027', 'MODEL-028'],
    undergrad: [
      { q: 'A network has 68 nodes. How many different pairs of nodes are there?', a: () => 68 * 67 / 2, u: 'pairs', tol: 0, how: 'N · (N − 1) / 2, because the pair A–B is the same as B–A.' },
      { q: 'A node has 6 neighbours, and 5 of the possible links among them exist. How large is its clustering coefficient?', a: () => 5 / 15, u: '', tol: 1, how: '6 neighbours can form 15 pairs. C = 5/15.' },
      { q: 'Open the connectome model with the preset “Intact synthetic connectome”. How strongly does functional connectivity follow the links (correlation)?', m: 'MODEL-028', p: 'intact', a: (run) => run('MODEL-028', 'intact').scFcCorrelation, u: '', tol: 6, how: 'Read “SC–FC correlation” (structure–function). It is well below 1: the links shape the activity, but do not fix it.' },
    ],
    graduate: [
      { q: 'Three nodes form a chain A–B–C with links of length 1. How large is the global efficiency?', a: () => (1 + 1 + 0.5) / 3, u: '', tol: 1, how: 'The mean of 1/distance over the three pairs: (1 + 1 + 1/2) / 3.' },
      { q: 'What share of the global efficiency is left when the 15 % of regions with the most links are removed (preset “Targeted hub lesion”)?', m: 'MODEL-028', p: 'hub', a: (run) => run('MODEL-028', 'hub').lesionEfficiencyRatio, u: '', tol: 4, how: 'Read “Efficiency after lesion”. The network has other paths, so the loss is small. Compare it with the preset that removes random regions.' },
      { q: 'By how much larger is the remaining efficiency after a random lesion of the same size (random minus hubs)?', m: 'MODEL-028', p: 'random', a: (run) => run('MODEL-028', 'random').lesionEfficiencyRatio - run('MODEL-028', 'hub').lesionEfficiencyRatio, u: '', abs: 0.02, how: 'Hubs carry more of the short paths. The size of the difference depends on the network.' },
    ],
    research: [
      { q: 'Delays: two regions are 90 mm apart, and signals travel at 6 m/s. By how many degrees does a 10 Hz rhythm shift on the way?', a: () => 360 * 10 * 0.015, u: '°', tol: 2, how: '0.09 m / 6 m/s = 15 ms. One 10 Hz cycle lasts 100 ms, so 15 ms is 54°. At 40 Hz it would be 216°.' },
      { q: 'Change the coupling G of the intact network from 0.65 to 0.3. How large is the correlation between links and functional connectivity then?', m: 'MODEL-028', a: (run) => run('MODEL-028', { params: { G_Connectome: 0.3 } }).scFcCorrelation, u: '', tol: 8, how: 'Weak coupling lets the noise of each region dominate. The finite length of the run limits how exactly the correlation can be measured.' },
      { q: 'The network of this model is synthetic. Which conclusions remain valid for real brains, and which do not?', check: ['General rules of networks remain: hubs matter for short paths.', 'Statements about a certain region or a patient do not remain.', 'Says which data would be needed: diffusion MRI, functional MRI and several people.'] },
    ] },
};
let P_STD = {}, P_CYCLE = {}, P_LTP = {};
/** Parameters of the presets that some problems build on. */
export const usePresets = (of) => { P_STD = of('MODEL-016', 'std'); P_CYCLE = of('MODEL-017', 'cycle'); P_LTP = of('MODEL-024', 'ltp'); };
