"""MODEL-009: Izhikevich 2D Phenomenological Spiking Model
Equations and default parameters of the CORTEXIA browser model.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-IZHIKEVICH-2003. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-009-brian2.py
"""
from brian2 import NeuronGroup, StateMonitor, defaultclock, ms, run

PARAMETERS = {
    "a_Izh": 0.02,
    "b_Izh": 0.2,
    "c_Izh": -65.0,
    "d_Izh": 8.0,
    "I_amp": 10.0,
    "t_on": 20.0,
}

EQUATIONS = """
dV/dt = (0.04 * V**2 + 5 * V + 140 - u + I_ext)/ms : 1
du/dt = (a_Izh * (b_Izh * V - u))/ms : 1
dn_spikes/dt = (0)/ms : 1
I_ext = int((t/ms) >= t_on)*(I_amp) + int(not ((t/ms) >= t_on))*(0) : 1
"""

# Discontinuous events: name -> (condition, statements)
EVENTS = {
    "event_1": ("V > 30", """V = c_Izh
        u = u + d_Izh
        n_spikes = n_spikes + 1"""),
}


def simulate(duration=1000):
    defaultclock.dt = 0.05 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS, events={name: condition for name, (condition, _) in EVENTS.items()})
    group.V = -65
    group.u = -13
    group.n_spikes = 0
    for name, (_, statements) in EVENTS.items():
        group.run_on_event(name, statements)
    monitor = StateMonitor(group, ["V","u","n_spikes"], record=0)
    run(duration * ms)
    return monitor


if __name__ == "__main__":
    result = simulate()
    for name in ["V","u","n_spikes"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
