TITLE MODEL-004: FitzHugh-Nagumo Phase-Plane Excitable Model
COMMENT
  MODEL-004: FitzHugh-Nagumo Phase-Plane Excitable Model
  Equations and default parameters of the CORTEXIA browser model.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-FITZHUGH-1961, REF-NAGUMO-1962. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel004, and use a fixed step of 0.05 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel004
    RANGE V, W, a_FHN, b_FHN, eps_FHN, I_amp, t_on, I_ext
}

UNITSOFF

PARAMETER {
    a_FHN = 0.7
    b_FHN = 0.8
    eps_FHN = 0.08
    I_amp = 0.5
    t_on = 0
}

STATE {
    V
    W
}

ASSIGNED {
    dt
    I_ext
}

INITIAL {
    V = -1.2
    W = -0.625
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
    V' = V - V^3 / 3 - W + I_ext
    W' = eps_FHN * (V + a_FHN - b_FHN * W)
}

PROCEDURE rates() {
    if (t >= t_on) {
        I_ext = I_amp
    } else {
        I_ext = 0
    }
}

UNITSON
