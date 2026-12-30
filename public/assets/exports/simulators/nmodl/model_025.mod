TITLE MODEL-025: Multiplicative Homeostatic Synaptic Scaling Model
COMMENT
  MODEL-025: Multiplicative Homeostatic Synaptic Scaling Model
  Equations and default parameters of the CORTEXIA browser model.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-TURRIGIANO-2008. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel025, and use a fixed step of 10 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel025
    RANGE r_bar, w1, w2, w3, w4, w5, w6, w7, w8, r_target_Homeo, tau_H_Homeo, tau_r, gamma_H, x_in, input_scale, t_perturb, gain, rate, err
}

UNITSOFF

PARAMETER {
    r_target_Homeo = 5
    tau_H_Homeo = 5000
    tau_r = 1000
    gamma_H = 0.25
    x_in = 1.25
    input_scale = 0.5
    t_perturb = 5000
}

STATE {
    r_bar
    w1
    w2
    w3
    w4
    w5
    w6
    w7
    w8
}

ASSIGNED {
    dt
    gain
    rate
    err
}

INITIAL {
    r_bar = 5
    w1 = 0.2
    w2 = 0.285714286
    w3 = 0.371428571
    w4 = 0.457142857
    w5 = 0.542857143
    w6 = 0.628571429
    w7 = 0.714285714
    w8 = 0.8
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
    r_bar' = (rate - r_bar) / tau_r
    w1' = err * w1
    w2' = err * w2
    w3' = err * w3
    w4' = err * w4
    w5' = err * w5
    w6' = err * w6
    w7' = err * w7
    w8' = err * w8
}

PROCEDURE rates() {
    if (t >= t_perturb) {
        gain = input_scale
    } else {
        gain = 1
    }
    rate = x_in * gain * (w1 + w2 + w3 + w4 + w5 + w6 + w7 + w8)
    err = gamma_H * (r_target_Homeo - r_bar) / tau_H_Homeo
}

UNITSON
