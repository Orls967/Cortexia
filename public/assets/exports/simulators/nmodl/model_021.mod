TITLE MODEL-021: Brunel Sparse Balanced Recurrent E/I Spiking Network
COMMENT
  MODEL-021: Brunel Sparse Balanced Recurrent E/I Spiking Network
  Equations and default parameters of the CORTEXIA browser model. One neuron of the network with the mean external drive and no recurrent input. The full random network is in the Brian2 export.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-BRUNEL-2000, REF-VANVREESWIJK-1996. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel021, and use a fixed step of 0.1 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel021
    RANGE V, t_ref_end, n_spikes, eta_Brunel, tau_m, V_th, V_reset, tau_ref, rate_V
}

UNITSOFF

PARAMETER {
    eta_Brunel = 2
    tau_m = 20
    V_th = 20
    V_reset = 10
    tau_ref = 2
}

STATE {
    V
    t_ref_end
    n_spikes
}

ASSIGNED {
    dt
    rate_V
}

INITIAL {
    V = 10
    t_ref_end = 0
    n_spikes = 0
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
    V' = rate_V
    t_ref_end' = 0
    n_spikes' = 0
}

BEFORE STEP {
    rates()
    if (V > V_th) {
        V = V_reset
        t_ref_end = t + tau_ref
        n_spikes = n_spikes + 1
    }
}

PROCEDURE rates() {
    if (t < t_ref_end) {
        rate_V = 0
    } else {
        rate_V = (eta_Brunel * V_th - V) / tau_m
    }
}

UNITSON
