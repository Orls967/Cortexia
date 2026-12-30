% MODEL-006: Conductance-Based Leaky Integrate-and-Fire (COBA-LIF)
% Equations and default parameters of the CORTEXIA browser model. The random spike trains of the app are replaced by their mean input, so the result is deterministic.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-DESTEXHE-1994, REF-GERSTNER-2014. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_006();   columns of Y: V, gE, gI, t_ref_end, n_spikes
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_006(T, dt)
  if nargin < 1, T = 1000; end
  if nargin < 2, dt = 0.1; end
  p.C_m_COBA = 200;
  p.g_L_COBA = 10;
  p.E_L = -70;
  p.V_th = -50;
  p.V_reset = -65;
  p.tau_ref = 2;
  p.E_E = 0;
  p.E_I = -75;
  p.tau_E = 5;
  p.tau_I = 10;
  p.w_E = 0.6;
  p.w_I = 2;
  p.rate_E = 3000;
  p.rate_I = 600;
  y = [-70; 0; 0; 0; 0];
  n = round(T / dt);
  t = (0:n)' * dt;
  Y = zeros(n + 1, numel(y));
  for k = 1:n + 1
    y = events(t(k) + 1e-9, y, p);
    Y(k, :) = y';
    k1 = derivatives(t(k), y, p);
    k2 = derivatives(t(k) + dt / 2, y + dt / 2 * k1, p);
    k3 = derivatives(t(k) + dt / 2, y + dt / 2 * k2, p);
    k4 = derivatives(t(k) + dt, y + dt * k3, p);
    y = y + dt / 6 * (k1 + 2 * k2 + 2 * k3 + k4);
  end
end

function dy = derivatives(t, y, p)
  C_m_COBA = p.C_m_COBA; g_L_COBA = p.g_L_COBA; E_L = p.E_L; V_th = p.V_th; V_reset = p.V_reset; tau_ref = p.tau_ref; E_E = p.E_E; E_I = p.E_I; tau_E = p.tau_E; tau_I = p.tau_I; w_E = p.w_E; w_I = p.w_I; rate_E = p.rate_E; rate_I = p.rate_I;
  V = y(1); gE = y(2); gI = y(3); t_ref_end = y(4); n_spikes = y(5);
  if t < t_ref_end
    rate_V = 0;
  else
    rate_V = (-g_L_COBA * (V - E_L) - gE * (V - E_E) - gI * (V - E_I)) / C_m_COBA;
  end
  dy = zeros(5, 1);
  dy(1) = rate_V;
  dy(2) = -gE / tau_E + w_E * rate_E * 0.001;
  dy(3) = -gI / tau_I + w_I * rate_I * 0.001;
  dy(4) = 0;
  dy(5) = 0;
end

function y = events(t, y, p)
  C_m_COBA = p.C_m_COBA; g_L_COBA = p.g_L_COBA; E_L = p.E_L; V_th = p.V_th; V_reset = p.V_reset; tau_ref = p.tau_ref; E_E = p.E_E; E_I = p.E_I; tau_E = p.tau_E; tau_I = p.tau_I; w_E = p.w_E; w_I = p.w_I; rate_E = p.rate_E; rate_I = p.rate_I;
  V = y(1); gE = y(2); gI = y(3); t_ref_end = y(4); n_spikes = y(5);
  if t < t_ref_end
    rate_V = 0;
  else
    rate_V = (-g_L_COBA * (V - E_L) - gE * (V - E_E) - gI * (V - E_I)) / C_m_COBA;
  end
  if V > V_th
    y(1) = V_reset;
    y(4) = t + tau_ref;
    y(5) = n_spikes + 1;
  end
end
