"""MODEL-014: Voltage-Dependent NMDA Mg2+-Block Coincidence Synapse
Equations and default parameters of the CORTEXIA browser model. Current clamp: the magnesium block changes with the postsynaptic voltage.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-TRAYNELIS-2010, REF-DESTEXHE-1994. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-014-brian2.py
"""
from brian2 import NeuronGroup, StateMonitor, defaultclock, ms, run

PARAMETERS = {
    "tau_d_NMDA": 100.0,
    "Mg_out_NMDA": 1.0,
    "tau_r_NMDA": 2.0,
    "g_NMDA": 1.0,
    "E_NMDA": 0.0,
    "C_post": 200.0,
    "gL_post": 10.0,
    "EL_post": -70.0,
    "t_interval": 20.0,
}

EQUATIONS = """
dA_NMDA/dt = (-A_NMDA / tau_r_NMDA)/ms : 1
dB_NMDA/dt = (-B_NMDA / tau_d_NMDA)/ms : 1
dV/dt = ((-gL_post * (V - EL_post) - g_open * (V - E_NMDA)) / C_post)/ms : 1
dt_next/dt = (0)/ms : 1
dn_left/dt = (0)/ms : 1
q_N = tau_r_NMDA / tau_d_NMDA : 1
norm_N = 1 / (q_N**(tau_r_NMDA / (tau_d_NMDA - tau_r_NMDA)) - q_N**(tau_d_NMDA / (tau_d_NMDA - tau_r_NMDA))) : 1
unblock = 1 / (1 + Mg_out_NMDA / 3.57 * exp(-0.062 * V)) : 1
g_open = g_NMDA * norm_N * (B_NMDA - A_NMDA) * unblock : 1
"""

# Discontinuous events: name -> (condition, statements)
EVENTS = {
    "event_1": ("(t/ms) >= t_next and n_left > 0", """A_NMDA = A_NMDA + 1
        B_NMDA = B_NMDA + 1
        t_next = t_next + t_interval
        n_left = n_left - 1"""),
}


def simulate(duration=400):
    defaultclock.dt = 0.1 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS, events={name: condition for name, (condition, _) in EVENTS.items()})
    group.A_NMDA = 0
    group.B_NMDA = 0
    group.V = -70
    group.t_next = 10
    group.n_left = 1
    for name, (_, statements) in EVENTS.items():
        group.run_on_event(name, statements)
    monitor = StateMonitor(group, ["A_NMDA","B_NMDA","V","t_next"], record=0)
    run(duration * ms)
    return monitor


if __name__ == "__main__":
    result = simulate()
    for name in ["A_NMDA","B_NMDA","V","t_next"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
