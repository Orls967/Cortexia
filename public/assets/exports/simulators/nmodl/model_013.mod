TITLE MODEL-013: Bi-Exponential AMPA & GABA_A Conductance Synapse
COMMENT
  MODEL-013: Bi-Exponential AMPA & GABA_A Conductance Synapse
  Equations and default parameters of the CORTEXIA browser model. Current clamp: the postsynaptic membrane is free to move.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-DESTEXHE-1994, REF-SIGEL-2012. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel013, and use a fixed step of 0.05 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel013
    RANGE r_A, d_A, r_G, d_G, V, t_next, n_left, tau_r_AMPA, tau_d_AMPA, g_AMPA, E_AMPA, tau_r_GABAA, tau_d_GABAA, g_GABA, E_GABAA, C_post, gL_post, EL_post, t_interval, q_A, norm_A, q_G, norm_G, gA, gG
}

UNITSOFF

PARAMETER {
    tau_r_AMPA = 0.4
    tau_d_AMPA = 2
    g_AMPA = 1
    E_AMPA = 0
    tau_r_GABAA = 0.5
    tau_d_GABAA = 8
    g_GABA = 1
    E_GABAA = -75
    C_post = 200
    gL_post = 10
    EL_post = -70
    t_interval = 20
}

STATE {
    r_A
    d_A
    r_G
    d_G
    V
    t_next
    n_left
}

ASSIGNED {
    dt
    q_A
    norm_A
    q_G
    norm_G
    gA
    gG
}

INITIAL {
    r_A = 0
    d_A = 0
    r_G = 0
    d_G = 0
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
    r_A' = -r_A / tau_r_AMPA
    d_A' = -d_A / tau_d_AMPA
    r_G' = -r_G / tau_r_GABAA
    d_G' = -d_G / tau_d_GABAA
    V' = (-gL_post * (V - EL_post) - gA * (V - E_AMPA) - gG * (V - E_GABAA)) / C_post
    t_next' = 0
    n_left' = 0
}

BEFORE STEP {
    rates()
    if (t >= t_next && n_left > 0) {
        r_A = r_A + 1
        d_A = d_A + 1
        r_G = r_G + 1
        d_G = d_G + 1
        t_next = t_next + t_interval
        n_left = n_left - 1
    }
}

PROCEDURE rates() {
    q_A = tau_r_AMPA / tau_d_AMPA
    norm_A = 1 / (q_A^(tau_r_AMPA / (tau_d_AMPA - tau_r_AMPA)) - q_A^(tau_d_AMPA / (tau_d_AMPA - tau_r_AMPA)))
    q_G = tau_r_GABAA / tau_d_GABAA
    norm_G = 1 / (q_G^(tau_r_GABAA / (tau_d_GABAA - tau_r_GABAA)) - q_G^(tau_d_GABAA / (tau_d_GABAA - tau_r_GABAA)))
    gA = g_AMPA * norm_A * (d_A - r_A)
    gG = g_GABA * norm_G * (d_G - r_G)
}

UNITSON
