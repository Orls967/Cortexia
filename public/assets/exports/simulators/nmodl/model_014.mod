TITLE MODEL-014: Voltage-Dependent NMDA Mg2+-Block Coincidence Synapse
COMMENT
  MODEL-014: Voltage-Dependent NMDA Mg2+-Block Coincidence Synapse
  Equations and default parameters of the CORTEXIA browser model. Current clamp: the magnesium block changes with the postsynaptic voltage.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-TRAYNELIS-2010, REF-DESTEXHE-1994. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel014, and use a fixed step of 0.1 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel014
    RANGE A_NMDA, B_NMDA, V, t_next, n_left, tau_d_NMDA, Mg_out_NMDA, tau_r_NMDA, g_NMDA, E_NMDA, C_post, gL_post, EL_post, t_interval, q_N, norm_N, unblock, g_open
}

UNITSOFF

PARAMETER {
    tau_d_NMDA = 100
    Mg_out_NMDA = 1
    tau_r_NMDA = 2
    g_NMDA = 1
    E_NMDA = 0
    C_post = 200
    gL_post = 10
    EL_post = -70
    t_interval = 20
}

STATE {
    A_NMDA
    B_NMDA
    V
    t_next
    n_left
}

ASSIGNED {
    dt
    q_N
    norm_N
    unblock
    g_open
}

INITIAL {
    A_NMDA = 0
    B_NMDA = 0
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
    A_NMDA' = -A_NMDA / tau_r_NMDA
    B_NMDA' = -B_NMDA / tau_d_NMDA
    V' = (-gL_post * (V - EL_post) - g_open * (V - E_NMDA)) / C_post
    t_next' = 0
    n_left' = 0
}

BEFORE STEP {
    rates()
    if (t >= t_next && n_left > 0) {
        A_NMDA = A_NMDA + 1
        B_NMDA = B_NMDA + 1
        t_next = t_next + t_interval
        n_left = n_left - 1
    }
}

PROCEDURE rates() {
    q_N = tau_r_NMDA / tau_d_NMDA
    norm_N = 1 / (q_N^(tau_r_NMDA / (tau_d_NMDA - tau_r_NMDA)) - q_N^(tau_d_NMDA / (tau_d_NMDA - tau_r_NMDA)))
    unblock = 1 / (1 + Mg_out_NMDA / 3.57 * exp(-0.062 * V))
    g_open = g_NMDA * norm_N * (B_NMDA - A_NMDA) * unblock
}

UNITSON
