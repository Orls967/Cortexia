"""MODEL-008: Adaptive Exponential Integrate-and-Fire (AdEx)
Equations and default parameters of the CORTEXIA browser model.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-BRETTE-GERSTNER-2005, REF-GERSTNER-2014. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-008-brian2.py
"""
from brian2 import NeuronGroup, StateMonitor, defaultclock, ms, run

PARAMETERS = {
    "Delta_T_AdEx": 2.0,
    "V_T_AdEx": -50.4,
    "a_AdEx": 4.0,
    "b_AdEx": 80.5,
    "tau_w_AdEx": 144.0,
    "C_m": 281.0,
    "g_L": 30.0,
    "E_L": -70.6,
    "V_reset": -70.6,
    "V_peak": 0.0,
    "I_amp": 1000.0,
    "t_on": 20.0,
}

EQUATIONS = """
dV/dt = ((-g_L * (V - E_L) + g_L * Delta_T_AdEx * exp(x_cap) - w + I_ext) / C_m)/ms : 1
dw/dt = ((a_AdEx * (V_cap - E_L) - w) / tau_w_AdEx)/ms : 1
dn_spikes/dt = (0)/ms : 1
I_ext = int((t/ms) >= t_on)*(I_amp) + int(not ((t/ms) >= t_on))*(0) : 1
x_raw = (V - V_T_AdEx) / Delta_T_AdEx : 1
x_cap = int(x_raw > 20)*(20) + int(not (x_raw > 20))*(x_raw) : 1
V_cap = int(V > V_peak)*(V_peak) + int(not (V > V_peak))*(V) : 1
"""

# Discontinuous events: name -> (condition, statements)
EVENTS = {
    "event_1": ("V > V_peak", """V = V_reset
        w = w + b_AdEx
        n_spikes = n_spikes + 1"""),
}


def simulate(duration=500):
    defaultclock.dt = 0.01 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS, events={name: condition for name, (condition, _) in EVENTS.items()})
    group.V = -70.6
    group.w = 0
    group.n_spikes = 0
    for name, (_, statements) in EVENTS.items():
        group.run_on_event(name, statements)
    monitor = StateMonitor(group, ["V","w","n_spikes"], record=0)
    run(duration * ms)
    return monitor


if __name__ == "__main__":
    result = simulate()
    for name in ["V","w","n_spikes"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
