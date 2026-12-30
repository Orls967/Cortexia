TITLE MODEL-023: Rate-Based Hebbian, Oja PCA & BCM Plasticity Model
COMMENT
  MODEL-023: Rate-Based Hebbian, Oja PCA & BCM Plasticity Model
  Equations and default parameters of the CORTEXIA browser model. Oja's rule averaged over the input distribution: the random inputs enter through their covariance matrix.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-OJA-1982, REF-BCM-1982, REF-DAYAN-2001. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel023, and use a fixed step of 1 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel023
    RANGE w1, w2, alpha_Oja, tau_w, rho_in, sigma_1, sigma_2, C12, Cw1, Cw2, y2_mean
}

UNITSOFF

PARAMETER {
    alpha_Oja = 1
    tau_w = 500
    rho_in = 0.8
    sigma_1 = 1
    sigma_2 = 0.7
}

STATE {
    w1
    w2
}

ASSIGNED {
    dt
    C12
    Cw1
    Cw2
    y2_mean
}

INITIAL {
    w1 = 0.5
    w2 = 0.2
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
    w1' = (Cw1 - alpha_Oja * y2_mean * w1) / tau_w
    w2' = (Cw2 - alpha_Oja * y2_mean * w2) / tau_w
}

PROCEDURE rates() {
    C12 = rho_in * sigma_1 * sigma_2
    Cw1 = sigma_1^2 * w1 + C12 * w2
    Cw2 = C12 * w1 + sigma_2^2 * w2
    y2_mean = w1 * Cw1 + w2 * Cw2
}

UNITSON
