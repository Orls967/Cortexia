TITLE MODEL-024: Pair-Based & Triplet Spike-Timing-Dependent Plasticity (STDP)
COMMENT
  MODEL-024: Pair-Based & Triplet Spike-Timing-Dependent Plasticity (STDP)
  Equations and default parameters of the CORTEXIA browser model.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-BI-POO-1998, REF-GERSTNER-2014. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel024, and use a fixed step of 0.1 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel024
    RANGE w, x_pre, y_post, t_pre, n_pre, t_post, n_post, tau_plus_STDP, tau_minus_STDP, A_plus_STDP, A_minus_STDP, w_min, w_max, t_interval, w_dep, w_pot
}

UNITSOFF

PARAMETER {
    tau_plus_STDP = 16.8
    tau_minus_STDP = 33.7
    A_plus_STDP = 0.01
    A_minus_STDP = 0.0105
    w_min = 0
    w_max = 1
    t_interval = 200
}

STATE {
    w
    x_pre
    y_post
    t_pre
    n_pre
    t_post
    n_post
}

ASSIGNED {
    dt
    w_dep
    w_pot
}

INITIAL {
    w = 0.5
    x_pre = 0
    y_post = 0
    t_pre = 150
    n_pre = 60
    t_post = 160
    n_post = 60
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
    w' = 0
    x_pre' = -x_pre / tau_plus_STDP
    y_post' = -y_post / tau_minus_STDP
    t_pre' = 0
    n_pre' = 0
    t_post' = 0
    n_post' = 0
}

BEFORE STEP {
    rates()
    if (t >= t_pre && n_pre > 0) {
        w = w_dep
        x_pre = x_pre + 1
        t_pre = t_pre + t_interval
        n_pre = n_pre - 1
    }
    rates()
    if (t >= t_post && n_post > 0) {
        w = w_pot
        y_post = y_post + 1
        t_post = t_post + t_interval
        n_post = n_post - 1
    }
}

PROCEDURE rates() {
    if (w - A_minus_STDP * y_post < w_min) {
        w_dep = w_min
    } else {
        w_dep = w - A_minus_STDP * y_post
    }
    if (w + A_plus_STDP * x_pre > w_max) {
        w_pot = w_max
    } else {
        w_pot = w + A_plus_STDP * x_pre
    }
}

UNITSON
