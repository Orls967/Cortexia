TITLE CORTEXIA MODEL-010 — Passive Cable & Multi-Compartment Rall Dendritic Model
COMMENT
  CORTEXIA v1.0.0 NEURON NMODL Mechanism Export
  Model Family: FAM-06 (Dendritic & Cable Compartmental) | Scale: L2
  Default Solver: SOLVER-CRANK-NICOLSON (dt = 0.05 ms)
  Educational computational neuroscience mechanism; non-clinical.
ENDCOMMENT

NEURON {
    SUFFIX cortexia_model_010
    NONSPECIFIC_CURRENT i
    RANGE gbar, e_rev, tau_w, i
}

UNITS {
    (mA) = (milliamp)
    (mV) = (millivolt)
    (S)  = (siemens)
}

PARAMETER {
    gbar = 0.036 (S/cm2)
    e_rev = -65.0 (mV)
    tau_w = 12.5 (ms)
    vhalf = -40.0 (mV)
    kslope = 6.5 (mV)
}

ASSIGNED {
    v (mV)
    i (mA/cm2)
    w_inf
}

STATE {
    w
}

INITIAL {
    rates(v)
    w = w_inf
}

BREAKPOINT {
    SOLVE states METHOD cnexp
    i = gbar * w * (v - e_rev)
}

DERIVATIVE states {
    rates(v)
    w' = (w_inf - w) / tau_w
}

PROCEDURE rates(v (mV)) {
    w_inf = 1.0 / (1.0 + exp(-(v - vhalf) / kslope))
}
