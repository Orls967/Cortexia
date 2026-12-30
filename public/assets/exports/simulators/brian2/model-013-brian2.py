"""MODEL-013: Bi-Exponential AMPA & GABA_A Conductance Synapse
Equations and default parameters of the CORTEXIA browser model. Current clamp: the postsynaptic membrane is free to move.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-DESTEXHE-1994, REF-SIGEL-2012. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-013-brian2.py
"""
from brian2 import NeuronGroup, StateMonitor, defaultclock, ms, run

PARAMETERS = {
    "tau_r_AMPA": 0.4,
    "tau_d_AMPA": 2.0,
    "g_AMPA": 1.0,
    "E_AMPA": 0.0,
    "tau_r_GABAA": 0.5,
    "tau_d_GABAA": 8.0,
    "g_GABA": 1.0,
    "E_GABAA": -75.0,
    "C_post": 200.0,
    "gL_post": 10.0,
    "EL_post": -70.0,
    "t_interval": 20.0,
}

EQUATIONS = """
dr_A/dt = (-r_A / tau_r_AMPA)/ms : 1
dd_A/dt = (-d_A / tau_d_AMPA)/ms : 1
dr_G/dt = (-r_G / tau_r_GABAA)/ms : 1
dd_G/dt = (-d_G / tau_d_GABAA)/ms : 1
dV/dt = ((-gL_post * (V - EL_post) - gA * (V - E_AMPA) - gG * (V - E_GABAA)) / C_post)/ms : 1
dt_next/dt = (0)/ms : 1
dn_left/dt = (0)/ms : 1
q_A = tau_r_AMPA / tau_d_AMPA : 1
norm_A = 1 / (q_A**(tau_r_AMPA / (tau_d_AMPA - tau_r_AMPA)) - q_A**(tau_d_AMPA / (tau_d_AMPA - tau_r_AMPA))) : 1
q_G = tau_r_GABAA / tau_d_GABAA : 1
norm_G = 1 / (q_G**(tau_r_GABAA / (tau_d_GABAA - tau_r_GABAA)) - q_G**(tau_d_GABAA / (tau_d_GABAA - tau_r_GABAA))) : 1
gA = g_AMPA * norm_A * (d_A - r_A) : 1
gG = g_GABA * norm_G * (d_G - r_G) : 1
"""

# Discontinuous events: name -> (condition, statements)
EVENTS = {
    "event_1": ("(t/ms) >= t_next and n_left > 0", """r_A = r_A + 1
        d_A = d_A + 1
        r_G = r_G + 1
        d_G = d_G + 1
        t_next = t_next + t_interval
        n_left = n_left - 1"""),
}


def simulate(duration=50):
    defaultclock.dt = 0.05 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS, events={name: condition for name, (condition, _) in EVENTS.items()})
    group.r_A = 0
    group.d_A = 0
    group.r_G = 0
    group.d_G = 0
    group.V = -70
    group.t_next = 10
    group.n_left = 1
    for name, (_, statements) in EVENTS.items():
        group.run_on_event(name, statements)
    monitor = StateMonitor(group, ["r_A","d_A","r_G","d_G"], record=0)
    run(duration * ms)
    return monitor


if __name__ == "__main__":
    result = simulate()
    for name in ["r_A","d_A","r_G","d_G"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
