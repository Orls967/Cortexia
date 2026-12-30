TITLE MODEL-022: Vogels Inhibitory-Plasticity Balanced E/I Network
COMMENT
  MODEL-022: Vogels Inhibitory-Plasticity Balanced E/I Network
  Equations and default parameters of the CORTEXIA browser model. One excitatory neuron with a plastic inhibitory pathway that fires regularly at 100 Hz; it settles at the target rate rho0_Vogels. The full network is in the Brian2 export.
  Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
  References: REF-VOGELS-2011. For education and research, not for clinical use.

  Point process with its own state variables (it does not use the section's voltage v).
  Compile with nrnivmodl, insert as CortexiaModel022, and use a fixed step of 0.1 ms (cvode off).
ENDCOMMENT

NEURON {
    POINT_PROCESS CortexiaModel022
    RANGE V, gI, x_pre, x_post, w, t_ref_end, n_spikes, t_next, n_left, rho0_Vogels, eta_Vogels, tau_STDP, g_I_total, g_E_mean, I_bg, C_m, g_L, E_L, V_th, V_reset, tau_ref, E_I, tau_I, w_max, t_interval, alpha, w_pre, w_post, rate_V
}

UNITSOFF

PARAMETER {
    rho0_Vogels = 5
    eta_Vogels = 0.005
    tau_STDP = 20
    g_I_total = 20
    g_E_mean = 2
    I_bg = 200
    C_m = 200
    g_L = 10
    E_L = -60
    V_th = -50
    V_reset = -60
    tau_ref = 5
    E_I = -80
    tau_I = 10
    w_max = 3
    t_interval = 10
}

STATE {
    V
    gI
    x_pre
    x_post
    w
    t_ref_end
    n_spikes
    t_next
    n_left
}

ASSIGNED {
    dt
    alpha
    w_pre
    w_post
    rate_V
}

INITIAL {
    V = -60
    gI = 0
    x_pre = 0
    x_post = 0
    w = 0.02
    t_ref_end = 0
    n_spikes = 0
    t_next = 20
    n_left = 1000000
    rates()
}

BREAKPOINT {
    SOLVE states METHOD derivimplicit
}

DERIVATIVE states {
    rates()
    V' = rate_V
    gI' = -gI / tau_I
    x_pre' = -x_pre / tau_STDP
    x_post' = -x_post / tau_STDP
    w' = 0
    t_ref_end' = 0
    n_spikes' = 0
    t_next' = 0
    n_left' = 0
}

BEFORE STEP {
    rates()
    if (t >= t_next && n_left > 0) {
        gI = gI + g_I_total * w
        w = w_pre
        x_pre = x_pre + 1
        t_next = t_next + t_interval
        n_left = n_left - 1
    }
    rates()
    if (V > V_th) {
        V = V_reset
        w = w_post
        x_post = x_post + 1
        t_ref_end = t + tau_ref
        n_spikes = n_spikes + 1
    }
}

PROCEDURE rates() {
    alpha = 2 * rho0_Vogels * 0.001 * tau_STDP
    if (w + eta_Vogels * (x_post - alpha) < 0) {
        w_pre = 0
    } else {
        w_pre = w + eta_Vogels * (x_post - alpha)
    }
    if (w + eta_Vogels * x_pre > w_max) {
        w_post = w_max
    } else {
        w_post = w + eta_Vogels * x_pre
    }
    if (t < t_ref_end) {
        rate_V = 0
    } else {
        rate_V = (-g_L * (V - E_L) - g_E_mean * V - gI * (V - E_I) + I_bg) / C_m
    }
}

UNITSON
