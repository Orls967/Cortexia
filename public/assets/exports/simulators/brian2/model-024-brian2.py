"""MODEL-024: Pair-Based & Triplet Spike-Timing-Dependent Plasticity (STDP)
Equations and default parameters of the CORTEXIA browser model.
Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
References: REF-BI-POO-1998, REF-GERSTNER-2014. For education and research, not for clinical use.

All quantities are plain numbers in the units above; time enters as t/ms.
Usage: python model-024-brian2.py
"""
from brian2 import NeuronGroup, StateMonitor, defaultclock, ms, run

PARAMETERS = {
    "tau_plus_STDP": 16.8,
    "tau_minus_STDP": 33.7,
    "A_plus_STDP": 0.01,
    "A_minus_STDP": 0.0105,
    "w_min": 0.0,
    "w_max": 1.0,
    "t_interval": 200.0,
}

EQUATIONS = """
dw/dt = (0)/ms : 1
dx_pre/dt = (-x_pre / tau_plus_STDP)/ms : 1
dy_post/dt = (-y_post / tau_minus_STDP)/ms : 1
dt_pre/dt = (0)/ms : 1
dn_pre/dt = (0)/ms : 1
dt_post/dt = (0)/ms : 1
dn_post/dt = (0)/ms : 1
w_dep = int(w - A_minus_STDP * y_post < w_min)*(w_min) + int(not (w - A_minus_STDP * y_post < w_min))*(w - A_minus_STDP * y_post) : 1
w_pot = int(w + A_plus_STDP * x_pre > w_max)*(w_max) + int(not (w + A_plus_STDP * x_pre > w_max))*(w + A_plus_STDP * x_pre) : 1
"""

# Discontinuous events: name -> (condition, statements)
EVENTS = {
    "event_1": ("(t/ms) >= t_pre and n_pre > 0", """w = w_dep
        x_pre = x_pre + 1
        t_pre = t_pre + t_interval
        n_pre = n_pre - 1"""),
    "event_2": ("(t/ms) >= t_post and n_post > 0", """w = w_pot
        y_post = y_post + 1
        t_post = t_post + t_interval
        n_post = n_post - 1"""),
}


def simulate(duration=12500):
    defaultclock.dt = 0.1 * ms
    group = NeuronGroup(1, EQUATIONS, method="rk4", namespace=PARAMETERS, events={name: condition for name, (condition, _) in EVENTS.items()})
    group.w = 0.5
    group.x_pre = 0
    group.y_post = 0
    group.t_pre = 150
    group.n_pre = 60
    group.t_post = 160
    group.n_post = 60
    for name, (_, statements) in EVENTS.items():
        group.run_on_event(name, statements)
    monitor = StateMonitor(group, ["w","x_pre","y_post","t_pre"], record=0)
    run(duration * ms)
    return monitor


if __name__ == "__main__":
    result = simulate()
    for name in ["w","x_pre","y_post","t_pre"]:
        values = getattr(result, name)[0]
        print(f"{name}: start {values[0]:.4g}, end {values[-1]:.4g}, range {values.min():.4g} to {values.max():.4g}")
