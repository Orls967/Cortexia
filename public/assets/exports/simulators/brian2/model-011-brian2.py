"""MODEL-011: Single-Exponential Current-Based Synapse
Equations and default parameters of the CORTEXIA browser model.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-DAYAN-2001. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-011-brian2.py
"""
from brian2 import NeuronGroup, StateMonitor, defaultclock, ms, run

PARAMETERS = {
    "tau_syn_cuba": 5.0,
    "w_syn_cuba": 50.0,
    "C_post": 200.0,
    "gL_post": 10.0,
    "EL_post": -70.0,
    "t_interval": 20.0,
}

EQUATIONS = """
ds_syn/dt = (-s_syn / tau_syn_cuba)/ms : 1
dV/dt = ((-gL_post * (V - EL_post) + w_syn_cuba * s_syn) / C_post)/ms : 1
dt_next/dt = (0)/ms : 1
dn_left/dt = (0)/ms : 1

"""

# Discontinuous events: name -> (condition, statements)
EVENTS = {
    "event_1": ("(t/ms) >= t_next and n_left > 0", """s_syn = s_syn + 1
        t_next = t_next + t_interval
        n_left = n_left - 1"""),
}


def simulate(duration=100):
    defaultclock.dt = 0.1 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS, events={name: condition for name, (condition, _) in EVENTS.items()})
    group.s_syn = 0
    group.V = -70
    group.t_next = 11.5
    group.n_left = 1
    for name, (_, statements) in EVENTS.items():
        group.run_on_event(name, statements)
    monitor = StateMonitor(group, ["s_syn","V","t_next","n_left"], record=0)
    run(duration * ms)
    return monitor


if __name__ == "__main__":
    result = simulate()
    for name in ["s_syn","V","t_next","n_left"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
