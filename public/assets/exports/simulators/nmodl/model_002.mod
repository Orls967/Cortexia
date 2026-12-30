TITLE MODEL-002: Morris-Lecar Ca2+/K+ Conductance Model
COMMENT
  MODEL-002: Morris-Lecar Ca2+/K+ Conductance Model
  Equations and default parameters of the CORTEXIA browser model.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-MORRIS-LECAR-1981, REF-GERSTNER-2014. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel002, and use a fixed step of 0.05 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel002
    RANGE V, W, C_m_ML, g_Ca_ML, g_K_ML, g_L_ML, E_Ca, E_K_ML, E_L_ML, V_1, V_2, V_3, V_4, phi_ML, I_amp, t_on, I_ext, m_ss, w_ss, w_speed
}

UNITSOFF

PARAMETER {
    C_m_ML = 20
    g_Ca_ML = 4.4
    g_K_ML = 8
    g_L_ML = 2
    E_Ca = 120
    E_K_ML = -84
    E_L_ML = -60
    V_1 = -1.2
    V_2 = 18
    V_3 = 2
    V_4 = 30
    phi_ML = 0.04
    I_amp = 100
    t_on = 20
}

STATE {
    V
    W
}

ASSIGNED {
    dt
    I_ext
    m_ss
    w_ss
    w_speed
}

INITIAL {
    V = -60
    W = 0.0149
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
    V' = (I_ext - g_Ca_ML * m_ss * (V - E_Ca) - g_K_ML * W * (V - E_K_ML) - g_L_ML * (V - E_L_ML)) / C_m_ML
    W' = phi_ML * (w_ss - W) * w_speed
}

PROCEDURE rates() {
    if (t >= t_on) {
        I_ext = I_amp
    } else {
        I_ext = 0
    }
    m_ss = 0.5 * (1 + tanh((V - V_1) / V_2))
    w_ss = 0.5 * (1 + tanh((V - V_3) / V_4))
    w_speed = cosh((V - V_3) / (2 * V_4))
}

UNITSON
