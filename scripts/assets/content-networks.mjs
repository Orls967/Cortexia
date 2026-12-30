// Full network versions for the Brian2 export of the models whose other exports are reduced. Quantities in mV, ms, nS, pA, pF.
const spk = `    spikes = SpikeMonitor(G)\n    run(DURATION * ms)\n    print(f"{spikes.num_spikes} spikes, mean rate {spikes.num_spikes / G.N / DURATION * 1000:.2f} Hz")\n    return spikes`;
const fixed = `    def fixed_in_degree(sources, targets, k):
        """k random sources for every target, never the neuron itself."""
        pre = [rng.choice(sources[sources != post], k, replace=False) for post in targets]
        return np.concatenate(pre), np.repeat(targets, k)
`;
export const NETWORKS = {
  6: `    G = NeuronGroup(1, """dV/dt = (-10*(V + 70) - gE*V - gI*(V + 75))/200/ms : 1 (unless refractory)
        dgE/dt = -gE/(5*ms) : 1
        dgI/dt = -gI/(10*ms) : 1""", threshold="V > -50", reset="V = -65", refractory=2*ms, method="euler")
    G.V = -70
    excitation = PoissonInput(G, "gE", N=100, rate=30*Hz, weight=0.6)
    inhibition = PoissonInput(G, "gI", N=100, rate=6*Hz, weight=2.0)
${spk}`,
  20: `    layers, M, J, p_ff, g_ffi, mu, sigma = 8, 150, 0.4, 0.25, 2.0, 8.0, 2.0
    MI = M // 4  # feed-forward inhibitory neurons per layer
    eqs = "dV/dt = (-70 + mu - V)/(20*ms) + sigma*sqrt(2/(20*ms))*xi : 1 (unless refractory)"
    cell = dict(threshold="V > -55", reset="V = -70", refractory=2*ms, method="euler", namespace=dict(mu=mu, sigma=sigma))
    G, inh = NeuronGroup(layers * M, eqs, **cell), NeuronGroup(layers * MI, eqs, **cell)
    G.V = -62 + sigma * rng.standard_normal(layers * M)
    inh.V = -62 + sigma * rng.standard_normal(layers * MI)
    packet = SpikeGeneratorGroup(120, np.arange(120), np.round(50 + rng.standard_normal(120), 1) * ms)
    start = Synapses(packet, G, on_pre="V_post += 100")
    start.connect(j="i")
    ff = Synapses(G, G, on_pre="V_post += J", delay=1.5*ms, namespace=dict(J=J))
    ff.connect("j // M == i // M + 1", p=p_ff, namespace=dict(M=M))
    to_inh = Synapses(G, inh, on_pre="V_post += J", delay=1.5*ms, namespace=dict(J=J))
    to_inh.connect("j // MI == i // M + 1", p=p_ff, namespace=dict(M=M, MI=MI))
    ffi = Synapses(inh, G, on_pre="V_post -= g_ffi*J", delay=1.0*ms, namespace=dict(J=J, g_ffi=g_ffi))
    ffi.connect("i // MI == j // M and i // MI > 0", p=0.5, namespace=dict(M=M, MI=MI))
${spk}`,
  21: `    N, epsilon, J, g, eta, theta, tau = 3000, 0.1, 0.42, 5.0, 2.0, 20.0, 20.0
    NE = int(0.8 * N)
    CE, CI = int(epsilon * NE), int(epsilon * (N - NE))
${fixed}
    G = NeuronGroup(N, "dV/dt = -V/(20*ms) : 1 (unless refractory)", threshold="V >= 20", reset="V = 10", refractory=2*ms, method="exact")
    G.V = 10 + 10 * rng.random(N)
    everyone = np.arange(N)
    exc = Synapses(G, G, on_pre="V_post += J", delay=1.5*ms, namespace=dict(J=J))
    pre, post = fixed_in_degree(everyone[:NE], everyone, CE)
    exc.connect(i=pre, j=post)
    inh = Synapses(G, G, on_pre="V_post -= g*J", delay=1.5*ms, namespace=dict(J=J, g=g))
    pre, post = fixed_in_degree(everyone[NE:], everyone, CI)
    inh.connect(i=pre, j=post)
    external = PoissonInput(G, "V", N=CE, rate=eta * theta / (J * CE * tau) / ms, weight=J)
${spk}`,
  22: `    N, epsilon, rho0, eta, tau = 1000, 0.1, 5.0, 0.001, 20.0
    NE = int(0.8 * N)
    KE, KI = int(epsilon * NE), int(epsilon * (N - NE))
${fixed}
    G = NeuronGroup(N, """dV/dt = (10*(-60 - V) - gE*V + gI*(-80 - V) + 200)/200/ms : 1 (unless refractory)
        dgE/dt = -gE/(5*ms) : 1
        dgI/dt = -gI/(10*ms) : 1
        dx/dt = -x/(20*ms) : 1""", threshold="V > -50", reset="V = -60; x += 1", refractory=5*ms, method="euler")
    G.V = -60 + 10 * rng.random(N)
    everyone = np.arange(N)
    exc = Synapses(G, G, on_pre="gE_post += 0.3", delay=0.8*ms)
    pre, post = fixed_in_degree(everyone[:NE], everyone, KE)
    exc.connect(i=pre, j=post)
    # Inhibitory plasticity (Vogels et al. 2011) on the I->E synapses, from t = 500 ms.
    plastic = Synapses(G, G, "w : 1", on_pre={"learn": "w = clip(w + eta*int(t >= 500*ms)*(x_post - alpha), 0, 3)", "deliver": "gI_post += 10*w"},
                       on_post="w = clip(w + eta*int(t >= 500*ms)*x_pre, 0, 3)", delay={"deliver": 0.8*ms}, namespace=dict(eta=eta, alpha=2 * rho0 / 1000 * tau))
    pre, post = fixed_in_degree(everyone[NE:], everyone[:NE], KI)
    plastic.connect(i=pre, j=post)
    plastic.w = 0.02
    inh = Synapses(G, G, on_pre="gI_post += 10*0.1", delay=0.8*ms)
    pre, post = fixed_in_degree(everyone[NE:], everyone[NE:], KI)
    inh.connect(i=pre, j=post)
${spk}`,
  27: `    N, K, f0, gamma = 100, 4.0, 10.0, 1.0
    G = NeuronGroup(N, """dtheta/dt = (omega + K/N_osc*coupling)/second : 1
        omega : 1
        coupling : 1""", method="euler", namespace=dict(K=K, N_osc=N))
    G.omega = 2 * np.pi * f0 + gamma * np.tan(np.pi * ((np.arange(N) + 0.5) / N - 0.5))
    G.theta = 2 * np.pi * rng.random(N)
    S = Synapses(G, G, "coupling_post = sin(theta_pre - theta_post) : 1 (summed)")
    S.connect()
    monitor = StateMonitor(G, "theta", record=True, dt=5*ms)
    run(DURATION * ms)
    R = np.abs(np.exp(1j * monitor.theta).mean(axis=0))
    print(f"Order parameter R at the end: {R[-1]:.3f}")
    return monitor.t / ms, R`,
  28: `    N, gain, sigma, tau = 68, 0.65, 0.1, 20.0  # ring lattice, 4 neighbours per region
    G = NeuronGroup(N, """dx/dt = (-x + gain*total)/(tau*ms) + sigma/tau*xi/sqrt(ms) : 1
        total : 1""", method="euler", namespace=dict(gain=gain, sigma=sigma, tau=tau))
    S = Synapses(G, G, "total_post = 0.25*x_pre : 1 (summed)")
    S.connect("(i - j) % N_pre in (1, 2, N_pre - 2, N_pre - 1)" if False else "abs(abs(i - j) - N_pre/2) >= N_pre/2 - 2 and i != j")
    monitor = StateMonitor(G, "x", record=True, dt=2*ms)
    run(DURATION * ms)
    fc = np.corrcoef(monitor.x[:, 100:])
    print(f"Correlation of neighbours {np.mean([fc[k, (k + 1) % N] for k in range(N)]):.3f}, of opposite regions {np.mean([fc[k, (k + N // 2) % N] for k in range(N)]):.3f}")
    return fc`,
};
NETWORKS[28] = NETWORKS[28].replace('"(i - j) % N_pre in (1, 2, N_pre - 2, N_pre - 1)" if False else ', '');
export const NET_DURATION = { 6: 1000, 20: 120, 21: 1000, 22: 5000, 27: 5000, 28: 20000 };
