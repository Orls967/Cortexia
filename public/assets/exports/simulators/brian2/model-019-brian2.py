"""MODEL-019: Wong-Wang Two-Population Decision Attractor Model
Equations and default parameters of the CORTEXIA browser model. Without the synaptic noise of the app, so the stronger input always wins.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-GERSTNER-2014. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-019-brian2.py
"""
from brian2 import NeuronGroup, StateMonitor, defaultclock, ms, run

PARAMETERS = {
    "J_self_WW": 0.2609,
    "J_cross_WW": 0.0497,
    "coherence": 6.4,
    "mu0": 30.0,
    "stim_on": 500.0,
    "stim_dur": 2000.0,
    "I0": 0.3255,
    "tau_S": 100.0,
    "gamma_WW": 0.641,
}

EQUATIONS = """
dS1/dt = (-S1 / tau_S + (1 - S1) * gamma_WW * r1 * 0.001)/ms : 1
dS2/dt = (-S2 / tau_S + (1 - S2) * gamma_WW * r2 * 0.001)/ms : 1
gate = int((t/ms) >= stim_on and (t/ms) < stim_on + stim_dur)*(1) + int(not ((t/ms) >= stim_on and (t/ms) < stim_on + stim_dur))*(0) : 1
x_in1 = J_self_WW * S1 - J_cross_WW * S2 + I0 + gate * 0.00052 * mu0 * (1 + coherence / 100) : 1
x_in2 = J_self_WW * S2 - J_cross_WW * S1 + I0 + gate * 0.00052 * mu0 * (1 - coherence / 100) : 1
u1 = 270 * x_in1 - 108 : 1
r1 = 1 / (0.154 * exprel(-0.154 * u1)) : 1
u2 = 270 * x_in2 - 108 : 1
r2 = 1 / (0.154 * exprel(-0.154 * u2)) : 1
"""


def simulate(duration=3500):
    defaultclock.dt = 0.5 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS)
    group.S1 = 0.1
    group.S2 = 0.1
    monitor = StateMonitor(group, ["S1","S2"], record=0)
    run(duration * ms)
    return monitor


if __name__ == "__main__":
    result = simulate()
    for name in ["S1","S2"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
