# MODEL-021: Brunel Sparse Balanced Recurrent E/I Spiking Network
# Equations and default parameters of the CORTEXIA browser model. One neuron of the network with the mean external drive and no recurrent input. The full random network is in the Brian2 export.
# Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
# References: REF-BRUNEL-2000, REF-VANVREESWIJK-1996. For education and research, not for clinical use.
#
# Usage: include("model_021.jl"); t, Y = simulate()   # columns of Y: V, t_ref_end, n_spikes
# Needs Julia 1.7 or newer and no packages (fixed-step Runge-Kutta 4).

const PARAMETERS = (eta_Brunel = 2.0, tau_m = 20.0, V_th = 20.0, V_reset = 10.0, tau_ref = 2.0,)
const INITIAL = Float64[10, 0, 0]

function derivatives(t, y, p)
    (; eta_Brunel, tau_m, V_th, V_reset, tau_ref) = p
    V, t_ref_end, n_spikes = y
    rate_V = t < t_ref_end ? 0 : (eta_Brunel * V_th - V) / tau_m
    return Float64[
        rate_V,  # dV/dt
        0,  # dt_ref_end/dt
        0,  # dn_spikes/dt
    ]
end

function events!(t, y, p)
    (; eta_Brunel, tau_m, V_th, V_reset, tau_ref) = p
    V, t_ref_end, n_spikes = y
    rate_V = t < t_ref_end ? 0 : (eta_Brunel * V_th - V) / tau_m
    if V > V_th
        y[1] = V_reset
        y[2] = t + tau_ref
        y[3] = n_spikes + 1
    end
    return y
end

function simulate(; T = 1000, dt = 0.1, p = PARAMETERS)
    n = round(Int, T / dt)
    t = collect(0:n) .* dt
    Y = zeros(n + 1, length(INITIAL))
    y = copy(INITIAL)
    for k in 1:n+1
        events!(t[k] + 1e-9, y, p)
        Y[k, :] .= y
        k1 = derivatives(t[k], y, p)
        k2 = derivatives(t[k] + dt / 2, y .+ dt / 2 .* k1, p)
        k3 = derivatives(t[k] + dt / 2, y .+ dt / 2 .* k2, p)
        k4 = derivatives(t[k] + dt, y .+ dt .* k3, p)
        y = y .+ dt / 6 .* (k1 .+ 2 .* k2 .+ 2 .* k3 .+ k4)
    end
    return t, Y
end
