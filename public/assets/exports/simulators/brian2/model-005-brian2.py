"""MODEL-005: Current-Based Leaky Integrate-and-Fire (CUBA-LIF)
Equations and default parameters of the CORTEXIA browser model.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-ABBOTT-1999, REF-DAYAN-2001. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-005-brian2.py
"""
from brian2 import NeuronGroup, StateMonitor, defaultclock, ms, run

PARAMETERS = {
    "tau_m_LIF": 20.0,
    "R_m_LIF": 100.0,
    "V_th_LIF": -50.0,
    "V_reset_LIF": -65.0,
    "tau_ref_LIF": 2.0,
    "E_L_LIF": -70.0,
    "I_amp": 300.0,
    "t_on": 20.0,
}

EQUATIONS = """
dV/dt = (rate_V)/ms : 1
dt_ref_end/dt = (0)/ms : 1
dn_spikes/dt = (0)/ms : 1
I_ext = int((t/ms) >= t_on)*(I_amp) + int(not ((t/ms) >= t_on))*(0) : 1
rate_V = int((t/ms) < t_ref_end)*(0) + int(not ((t/ms) < t_ref_end))*((E_L_LIF - V + R_m_LIF * I_ext * 0.001) / tau_m_LIF) : 1
"""

# Discontinuous events: name -> (condition, statements)
EVENTS = {
    "event_1": ("V > V_th_LIF", """V = V_reset_LIF
        t_ref_end = (t/ms) + tau_ref_LIF
        n_spikes = n_spikes + 1"""),
}


def simulate(duration=500):
    defaultclock.dt = 0.1 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS, events={name: condition for name, (condition, _) in EVENTS.items()})
    group.V = -70
    group.t_ref_end = 0
    group.n_spikes = 0
    for name, (_, statements) in EVENTS.items():
        group.run_on_event(name, statements)
    monitor = StateMonitor(group, ["V","t_ref_end","n_spikes"], record=0)
    run(duration * ms)
    return monitor


if __name__ == "__main__":
    result = simulate()
    for name in ["V","t_ref_end","n_spikes"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
