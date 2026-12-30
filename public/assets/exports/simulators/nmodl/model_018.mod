TITLE MODEL-018: Jansen-Rit Cortical Column Neural Mass Model
COMMENT
  MODEL-018: Jansen-Rit Cortical Column Neural Mass Model
  Equations and default parameters of the CORTEXIA browser model. The random pulse input is replaced by its mean, p_mean. EEG signal = y1 - y2.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-JANSEN-RIT-1995, REF-BUZSAKI-2012. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel018, and use a fixed step of 0.5 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel018
    RANGE y0, y1, y2, y3, y4, y5, A_JR, B_JR, C_JR, a_rate, b_rate, p_mean, v0, e0, r_slope, S_pyr, S_exc, S_inh
}

UNITSOFF

PARAMETER {
    A_JR = 3.25
    B_JR = 22
    C_JR = 135
    a_rate = 100
    b_rate = 50
    p_mean = 220
    v0 = 6
    e0 = 2.5
    r_slope = 0.56
}

STATE {
    y0
    y1
    y2
    y3
    y4
    y5
}

ASSIGNED {
    dt
    S_pyr
    S_exc
    S_inh
}

INITIAL {
    y0 = 0
    y1 = 0
    y2 = 0
    y3 = 0
    y4 = 0
    y5 = 0
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
    y0' = 0.001 * y3
    y1' = 0.001 * y4
    y2' = 0.001 * y5
    y3' = 0.001 * (A_JR * a_rate * S_pyr - 2 * a_rate * y3 - a_rate^2 * y0)
    y4' = 0.001 * (A_JR * a_rate * (p_mean + 0.8 * C_JR * S_exc) - 2 * a_rate * y4 - a_rate^2 * y1)
    y5' = 0.001 * (B_JR * b_rate * 0.25 * C_JR * S_inh - 2 * b_rate * y5 - b_rate^2 * y2)
}

PROCEDURE rates() {
    S_pyr = 2 * e0 / (1 + exp(r_slope * (v0 - (y1 - y2))))
    S_exc = 2 * e0 / (1 + exp(r_slope * (v0 - C_JR * y0)))
    S_inh = 2 * e0 / (1 + exp(r_slope * (v0 - 0.25 * C_JR * y0)))
}

UNITSON
