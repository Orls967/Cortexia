TITLE MODEL-009: Izhikevich 2D Phenomenological Spiking Model
COMMENT
  MODEL-009: Izhikevich 2D Phenomenological Spiking Model
  Equations and default parameters of the CORTEXIA browser model.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-IZHIKEVICH-2003. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel009, and use a fixed step of 0.05 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel009
    RANGE V, u, n_spikes, a_Izh, b_Izh, c_Izh, d_Izh, I_amp, t_on, I_ext
}

UNITSOFF

PARAMETER {
    a_Izh = 0.02
    b_Izh = 0.2
    c_Izh = -65
    d_Izh = 8
    I_amp = 10
    t_on = 20
}

STATE {
    V
    u
    n_spikes
}

ASSIGNED {
    dt
    I_ext
}

INITIAL {
    V = -65
    u = -13
    n_spikes = 0
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
    V' = 0.04 * V^2 + 5 * V + 140 - u + I_ext
    u' = a_Izh * (b_Izh * V - u)
    n_spikes' = 0
}

BEFORE STEP {
    rates()
    if (V > 30) {
        V = c_Izh
        u = u + d_Izh
        n_spikes = n_spikes + 1
    }
}

PROCEDURE rates() {
    if (t >= t_on) {
        I_ext = I_amp
    } else {
        I_ext = 0
    }
}

UNITSON
