TITLE MODEL-001: Hodgkin-Huxley Conductance-Based Membrane Model
COMMENT
  MODEL-001: Hodgkin-Huxley Conductance-Based Membrane Model
  Equations and default parameters of the CORTEXIA browser model.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-HH-1952, REF-DAYAN-2001. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel001, and use a fixed step of 0.01 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel001
    RANGE V, m, h, n, C_m, g_Na_max, g_K_max, g_L, E_Na, E_K, E_L, T_celsius, I_amp, t_on, I_ext, phi, x_am, am, bm, ah, bh, x_ln, ln, an, bn
}

UNITSOFF

PARAMETER {
    C_m = 1
    g_Na_max = 120
    g_K_max = 36
    g_L = 0.3
    E_Na = 50
    E_K = -77
    E_L = -54.387
    T_celsius = 6.3
    I_amp = 10
    t_on = 5
}

STATE {
    V
    m
    h
    n
}

ASSIGNED {
    dt
    I_ext
    phi
    x_am
    am
    bm
    ah
    bh
    x_ln
    ln
    an
    bn
}

INITIAL {
    V = -65
    m = 0.05293
    h = 0.59612
    n = 0.31768
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
    V' = (I_ext - g_Na_max * m^3 * h * (V - E_Na) - g_K_max * n^4 * (V - E_K) - g_L * (V - E_L)) / C_m
    m' = phi * (am * (1 - m) - bm * m)
    h' = phi * (ah * (1 - h) - bh * h)
    n' = phi * (an * (1 - n) - bn * n)
}

PROCEDURE rates() {
    if (t >= t_on) {
        I_ext = I_amp
    } else {
        I_ext = 0
    }
    phi = 3^((T_celsius - 6.3) / 10)
    x_am = (V + 40) / 10
    if (fabs(x_am) < 0.000001) {
        am = 1 + x_am / 2
    } else {
        am = x_am / (1 - exp(-x_am))
    }
    bm = 4 * exp(-(V + 65) / 18)
    ah = 0.07 * exp(-(V + 65) / 20)
    bh = 1 / (1 + exp(-(V + 35) / 10))
    x_ln = (V + 55) / 10
    if (fabs(x_ln) < 0.000001) {
        ln = 1 + x_ln / 2
    } else {
        ln = x_ln / (1 - exp(-x_ln))
    }
    an = 0.1 * ln
    bn = 0.125 * exp(-(V + 65) / 80)
}

UNITSON
