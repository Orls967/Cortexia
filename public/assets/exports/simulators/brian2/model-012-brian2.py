"""MODEL-012: Alpha-Function Postsynaptic Conductance Model
Equations and default parameters of the CORTEXIA browser model. Current clamp: the postsynaptic membrane is free to depolarize.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-DAYAN-2001, REF-DESTEXHE-1994. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-012-brian2.py
"""
from brian2 import NeuronGroup, StateMonitor, defaultclock, ms, run

PARAMETERS = {
    "g_max_alpha": 2.0,
    "tau_alpha": 2.0,
    "E_rev": 0.0,
    "C_post": 200.0,
    "gL_post": 10.0,
    "EL_post": -70.0,
    "t_interval": 20.0,
}

EQUATIONS = """
dz/dt = (-z / tau_alpha)/ms : 1
dg_syn/dt = ((g_max_alpha * z - g_syn) / tau_alpha)/ms : 1
dV/dt = ((-gL_post * (V - EL_post) - g_syn * (V - E_rev)) / C_post)/ms : 1
dt_next/dt = (0)/ms : 1
dn_left/dt = (0)/ms : 1

"""

# Discontinuous events: name -> (condition, statements)
EVENTS = {
    "event_1": ("(t/ms) >= t_next and n_left > 0", """z = z + exp(1)
        t_next = t_next + t_interval
        n_left = n_left - 1"""),
}


def simulate(duration=50):
    defaultclock.dt = 0.1 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS, events={name: condition for name, (condition, _) in EVENTS.items()})
    group.z = 0
    group.g_syn = 0
    group.V = -70
    group.t_next = 10
    group.n_left = 1
    for name, (_, statements) in EVENTS.items():
        group.run_on_event(name, statements)
    monitor = StateMonitor(group, ["z","g_syn","V","t_next"], record=0)
    run(duration * ms)
    return monitor


if __name__ == "__main__":
    result = simulate()
    for name in ["z","g_syn","V","t_next"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
