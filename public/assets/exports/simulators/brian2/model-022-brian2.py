"""MODEL-022: Vogels Inhibitory-Plasticity Balanced E/I Network
Equations and default parameters of the CORTEXIA browser model. One excitatory neuron with a plastic inhibitory pathway that fires regularly at 100 Hz; it settles at the target rate rho0_Vogels. The full network is in the Brian2 export.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-VOGELS-2011. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-022-brian2.py [--network]
With --network the full random network is simulated instead of the reduced model.
"""
import sys

import numpy as np
from brian2 import Hz, NeuronGroup, PoissonInput, SpikeGeneratorGroup, SpikeMonitor, StateMonitor, Synapses, defaultclock, ms, run, second, seed

PARAMETERS = {
    "rho0_Vogels": 5.0,
    "eta_Vogels": 0.005,
    "tau_STDP": 20.0,
    "g_I_total": 20.0,
    "g_E_mean": 2.0,
    "I_bg": 200.0,
    "C_m": 200.0,
    "g_L": 10.0,
    "E_L": -60.0,
    "V_th": -50.0,
    "V_reset": -60.0,
    "tau_ref": 5.0,
    "E_I": -80.0,
    "tau_I": 10.0,
    "w_max": 3.0,
    "t_interval": 10.0,
}

EQUATIONS = """
dV/dt = (rate_V)/ms : 1
dgI/dt = (-gI / tau_I)/ms : 1
dx_pre/dt = (-x_pre / tau_STDP)/ms : 1
dx_post/dt = (-x_post / tau_STDP)/ms : 1
dw/dt = (0)/ms : 1
dt_ref_end/dt = (0)/ms : 1
dn_spikes/dt = (0)/ms : 1
dt_next/dt = (0)/ms : 1
dn_left/dt = (0)/ms : 1
alpha = 2 * rho0_Vogels * 0.001 * tau_STDP : 1
w_pre = int(w + eta_Vogels * (x_post - alpha) < 0)*(0) + int(not (w + eta_Vogels * (x_post - alpha) < 0))*(w + eta_Vogels * (x_post - alpha)) : 1
w_post = int(w + eta_Vogels * x_pre > w_max)*(w_max) + int(not (w + eta_Vogels * x_pre > w_max))*(w + eta_Vogels * x_pre) : 1
rate_V = int((t/ms) < t_ref_end)*(0) + int(not ((t/ms) < t_ref_end))*((-g_L * (V - E_L) - g_E_mean * V - gI * (V - E_I) + I_bg) / C_m) : 1
"""

# Discontinuous events: name -> (condition, statements)
EVENTS = {
    "event_1": ("(t/ms) >= t_next and n_left > 0", """gI = gI + g_I_total * w
        w = w_pre
        x_pre = x_pre + 1
        t_next = t_next + t_interval
        n_left = n_left - 1"""),
    "event_2": ("V > V_th", """V = V_reset
        w = w_post
        x_post = x_post + 1
        t_ref_end = (t/ms) + tau_ref
        n_spikes = n_spikes + 1"""),
}


def simulate(duration=60000):
    defaultclock.dt = 0.1 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS, events={name: condition for name, (condition, _) in EVENTS.items()})
    group.V = -60
    group.gI = 0
    group.x_pre = 0
    group.x_post = 0
    group.w = 0.02
    group.t_ref_end = 0
    group.n_spikes = 0
    group.t_next = 20
    group.n_left = 1000000
    for name, (_, statements) in EVENTS.items():
        group.run_on_event(name, statements)
    monitor = StateMonitor(group, ["V","gI","x_pre","x_post"], record=0)
    run(duration * ms)
    return monitor


DURATION = 5000  # ms


def simulate_network():
    seed(42)
    rng = np.random.default_rng(42)
    defaultclock.dt = 0.1 * ms
    N, epsilon, rho0, eta, tau = 1000, 0.1, 5.0, 0.001, 20.0
    NE = int(0.8 * N)
    KE, KI = int(epsilon * NE), int(epsilon * (N - NE))
    def fixed_in_degree(sources, targets, k):
        """k random sources for every target, never the neuron itself."""
        pre = [rng.choice(sources[sources != post], k, replace=False) for post in targets]
        return np.concatenate(pre), np.repeat(targets, k)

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
    spikes = SpikeMonitor(G)
    run(DURATION * ms)
    print(f"{spikes.num_spikes} spikes, mean rate {spikes.num_spikes / G.N / DURATION * 1000:.2f} Hz")
    return spikes


if __name__ == "__main__":
    if "--network" in sys.argv:
        simulate_network()
        sys.exit()
    result = simulate()
    for name in ["V","gI","x_pre","x_post"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
