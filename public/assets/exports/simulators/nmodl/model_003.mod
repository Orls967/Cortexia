TITLE MODEL-003: Connor-Stevens Transient A-Current Conductance Model
COMMENT
  MODEL-003: Connor-Stevens Transient A-Current Conductance Model
  Equations and default parameters of the CORTEXIA browser model.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-DAYAN-2001. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel003, and use a fixed step of 0.01 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel003
    RANGE V, m, h, n, a, b, g_A_max, E_A, g_Na_CS, g_K_CS, g_L_CS, C_m_CS, E_Na_CS, E_K_CS, E_L_CS, I_amp, t_on, I_ext, x_lm, lm, am, bm, ah, bh, x_ln, ln, an, bn, a_ss, tau_a, b_ss, tau_b
}

UNITSOFF

PARAMETER {
    g_A_max = 47.7
    E_A = -75
    g_Na_CS = 120
    g_K_CS = 20
    g_L_CS = 0.3
    C_m_CS = 1
    E_Na_CS = 55
    E_K_CS = -72
    E_L_CS = -17
    I_amp = 12
    t_on = 20
}

STATE {
    V
    m
    h
    n
    a
    b
}

ASSIGNED {
    dt
    I_ext
    x_lm
    lm
    am
    bm
    ah
    bh
    x_ln
    ln
    an
    bn
    a_ss
    tau_a
    b_ss
    tau_b
}

INITIAL {
    V = -68
    m = 0.010041258
    h = 0.96602141
    n = 0.15562712
    a = 0.54031151
    b = 0.28913062
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
    V' = (I_ext - g_Na_CS * m^3 * h * (V - E_Na_CS) - g_K_CS * n^4 * (V - E_K_CS) - g_A_max * a^3 * b * (V - E_A) - g_L_CS * (V - E_L_CS)) / C_m_CS
    m' = am * (1 - m) - bm * m
    h' = ah * (1 - h) - bh * h
    n' = an * (1 - n) - bn * n
    a' = (a_ss - a) / tau_a
    b' = (b_ss - b) / tau_b
}

PROCEDURE rates() {
    if (t >= t_on) {
        I_ext = I_amp
    } else {
        I_ext = 0
    }
    x_lm = 0.1 * (V + 29.7)
    if (fabs(x_lm) < 0.000001) {
        lm = 1 + x_lm / 2
    } else {
        lm = x_lm / (1 - exp(-x_lm))
    }
    am = 3.8 * lm
    bm = 15.2 * exp(-0.0556 * (V + 54.7))
    ah = 0.266 * exp(-0.05 * (V + 48))
    bh = 3.8 / (1 + exp(-0.1 * (V + 18)))
    x_ln = 0.1 * (V + 45.7)
    if (fabs(x_ln) < 0.000001) {
        ln = 1 + x_ln / 2
    } else {
        ln = x_ln / (1 - exp(-x_ln))
    }
    an = 0.2 * ln
    bn = 0.25 * exp(-0.0125 * (V + 55.7))
    a_ss = (0.0761 * exp(0.0314 * (V + 94.22)) / (1 + exp(0.0346 * (V + 1.17))))^(1 / 3)
    tau_a = 0.3632 + 1.158 / (1 + exp(0.0497 * (V + 55.96)))
    b_ss = (1 / (1 + exp(0.0688 * (V + 53.3))))^4
    tau_b = 1.24 + 2.678 / (1 + exp(0.0624 * (V + 50)))
}

UNITSON
