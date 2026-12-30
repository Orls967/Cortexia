"""MODEL-016: Tsodyks-Markram Short-Term Synaptic Plasticity (STP)
Equations and default parameters of the CORTEXIA browser model.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-TSODYKS-1997. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-016-brian2.py
"""
from brian2 import NeuronGroup, StateMonitor, defaultclock, ms, run

PARAMETERS = {
    "U0_STP": 0.5,
    "tau_rec_STP": 800.0,
    "tau_facil_STP": 20.0,
    "g_max": 5.0,
    "tau_syn": 3.0,
    "t_interval": 50.0,
}

EQUATIONS = """
du/dt = ((U0_STP - u) / tau_facil_STP)/ms : 1
dx/dt = ((1 - x) / tau_rec_STP)/ms : 1
dg_syn/dt = (-g_syn / tau_syn)/ms : 1
dt_next/dt = (0)/ms : 1
dn_left/dt = (0)/ms : 1

"""

# Discontinuous events: name -> (condition, statements)
EVENTS = {
    "event_1": ("(t/ms) >= t_next and n_left > 0", """g_syn = g_syn + g_max * (u + U0_STP * (1 - u)) * x
        x = x - (u + U0_STP * (1 - u)) * x
        u = u + U0_STP * (1 - u)
        t_next = t_next + t_interval
        n_left = n_left - 1"""),
}


def simulate(duration=800):
    defaultclock.dt = 0.1 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS, events={name: condition for name, (condition, _) in EVENTS.items()})
    group.u = 0.5
    group.x = 1
    group.g_syn = 0
    group.t_next = 50
    group.n_left = 10
    for name, (_, statements) in EVENTS.items():
        group.run_on_event(name, statements)
    monitor = StateMonitor(group, ["u","x","g_syn","t_next"], record=0)
    run(duration * ms)
    return monitor


if __name__ == "__main__":
    result = simulate()
    for name in ["u","x","g_syn","t_next"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
