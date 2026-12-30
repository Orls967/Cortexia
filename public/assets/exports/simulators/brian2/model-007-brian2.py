"""MODEL-007: Quadratic Integrate-and-Fire (QIF / Theta-Neuron)
Equations and default parameters of the CORTEXIA browser model.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-GERSTNER-2014. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-007-brian2.py
"""
from brian2 import NeuronGroup, StateMonitor, defaultclock, ms, run

PARAMETERS = {
    "a0_QIF": 0.08,
    "V_c_QIF": -55.0,
    "V_rest_QIF": -65.0,
    "tau_m_QIF": 20.0,
    "R_m_QIF": 100.0,
    "V_peak_QIF": 30.0,
    "V_reset_QIF": -65.0,
    "I_amp": 40.0,
    "t_on": 20.0,
}

EQUATIONS = """
dV/dt = ((a0_QIF * (V - V_rest_QIF) * (V - V_c_QIF) + R_m_QIF * I_ext * 0.001) / tau_m_QIF)/ms : 1
dn_spikes/dt = (0)/ms : 1
I_ext = int((t/ms) >= t_on)*(I_amp) + int(not ((t/ms) >= t_on))*(0) : 1
"""

# Discontinuous events: name -> (condition, statements)
EVENTS = {
    "event_1": ("V > V_peak_QIF", """V = V_reset_QIF
        n_spikes = n_spikes + 1"""),
}


def simulate(duration=1000):
    defaultclock.dt = 0.05 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS, events={name: condition for name, (condition, _) in EVENTS.items()})
    group.V = -65
    group.n_spikes = 0
    for name, (_, statements) in EVENTS.items():
        group.run_on_event(name, statements)
    monitor = StateMonitor(group, ["V","n_spikes"], record=0)
    run(duration * ms)
    return monitor


if __name__ == "__main__":
    result = simulate()
    for name in ["V","n_spikes"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
