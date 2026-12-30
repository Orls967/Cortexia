% MODEL-008: Adaptive Exponential Integrate-and-Fire (AdEx)
% Equations and default parameters of the CORTEXIA browser model.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-BRETTE-GERSTNER-2005, REF-GERSTNER-2014. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_008();   columns of Y: V, w, n_spikes
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_008(T, dt)
  if nargin < 1, T = 500; end
  if nargin < 2, dt = 0.01; end
  p.Delta_T_AdEx = 2;
  p.V_T_AdEx = -50.4;
  p.a_AdEx = 4;
  p.b_AdEx = 80.5;
  p.tau_w_AdEx = 144;
  p.C_m = 281;
  p.g_L = 30;
  p.E_L = -70.6;
  p.V_reset = -70.6;
  p.V_peak = 0;
  p.I_amp = 1000;
  p.t_on = 20;
  y = [-70.6; 0; 0];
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
  Delta_T_AdEx = p.Delta_T_AdEx; V_T_AdEx = p.V_T_AdEx; a_AdEx = p.a_AdEx; b_AdEx = p.b_AdEx; tau_w_AdEx = p.tau_w_AdEx; C_m = p.C_m; g_L = p.g_L; E_L = p.E_L; V_reset = p.V_reset; V_peak = p.V_peak; I_amp = p.I_amp; t_on = p.t_on;
  V = y(1); w = y(2); n_spikes = y(3);
  if t >= t_on
    I_ext = I_amp;
  else
    I_ext = 0;
  end
  x_raw = (V - V_T_AdEx) / Delta_T_AdEx;
  if x_raw > 20
    x_cap = 20;
  else
    x_cap = x_raw;
  end
  if V > V_peak
    V_cap = V_peak;
  else
    V_cap = V;
  end
  dy = zeros(3, 1);
  dy(1) = (-g_L * (V - E_L) + g_L * Delta_T_AdEx * exp(x_cap) - w + I_ext) / C_m;
  dy(2) = (a_AdEx * (V_cap - E_L) - w) / tau_w_AdEx;
  dy(3) = 0;
end

function y = events(t, y, p)
  Delta_T_AdEx = p.Delta_T_AdEx; V_T_AdEx = p.V_T_AdEx; a_AdEx = p.a_AdEx; b_AdEx = p.b_AdEx; tau_w_AdEx = p.tau_w_AdEx; C_m = p.C_m; g_L = p.g_L; E_L = p.E_L; V_reset = p.V_reset; V_peak = p.V_peak; I_amp = p.I_amp; t_on = p.t_on;
  V = y(1); w = y(2); n_spikes = y(3);
  if t >= t_on
    I_ext = I_amp;
  else
    I_ext = 0;
  end
  x_raw = (V - V_T_AdEx) / Delta_T_AdEx;
  if x_raw > 20
    x_cap = 20;
  else
    x_cap = x_raw;
  end
  if V > V_peak
    V_cap = V_peak;
  else
    V_cap = V;
  end
  if V > V_peak
    y(1) = V_reset;
    y(2) = w + b_AdEx;
    y(3) = n_spikes + 1;
  end
end
