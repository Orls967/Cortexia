TITLE MODEL-012: Alpha-Function Postsynaptic Conductance Model
COMMENT
  MODEL-012: Alpha-Function Postsynaptic Conductance Model
  Equations and default parameters of the CORTEXIA browser model. Current clamp: the postsynaptic membrane is free to depolarize.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-DAYAN-2001, REF-DESTEXHE-1994. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel012, and use a fixed step of 0.1 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel012
    RANGE z, g_syn, V, t_next, n_left, g_max_alpha, tau_alpha, E_rev, C_post, gL_post, EL_post, t_interval
}

UNITSOFF

PARAMETER {
    g_max_alpha = 2
    tau_alpha = 2
    E_rev = 0
    C_post = 200
    gL_post = 10
    EL_post = -70
    t_interval = 20
}

STATE {
    z
    g_syn
    V
    t_next
    n_left
}

ASSIGNED {
    dt
}

INITIAL {
    z = 0
    g_syn = 0
    V = -70
    t_next = 10
    n_left = 1
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
    z' = -z / tau_alpha
    g_syn' = (g_max_alpha * z - g_syn) / tau_alpha
    V' = (-gL_post * (V - EL_post) - g_syn * (V - E_rev)) / C_post
    t_next' = 0
    n_left' = 0
}

BEFORE STEP {
    rates()
    if (t >= t_next && n_left > 0) {
        z = z + exp(1)
        t_next = t_next + t_interval
        n_left = n_left - 1
    }
}

PROCEDURE rates() {
    : no auxiliary quantities
}

UNITSON
