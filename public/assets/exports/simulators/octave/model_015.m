% MODEL-015: Electrical Gap-Junction Ohmic Coupling Model
% Equations and default parameters of the CORTEXIA browser model.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-KANDEL-2021. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_015();   columns of Y: V1, V2, t_ref1, t_ref2, n_spikes
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_015(T, dt)
  if nargin < 1, T = 400; end
  if nargin < 2, dt = 0.05; end
  p.g_gap = 1.5;
  p.I_cell2 = 0;
  p.C_m = 200;
  p.g_L = 10;
  p.E_L = -65;
  p.Delta_T = 2;
  p.V_T = -50;
  p.V_reset = -62;
  p.tau_ref = 1;
  p.I_amp = 60;
  p.t_on = 20;
  y = [-65; -65; 0; 0; 0];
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
  g_gap = p.g_gap; I_cell2 = p.I_cell2; C_m = p.C_m; g_L = p.g_L; E_L = p.E_L; Delta_T = p.Delta_T; V_T = p.V_T; V_reset = p.V_reset; tau_ref = p.tau_ref; I_amp = p.I_amp; t_on = p.t_on;
  V1 = y(1); V2 = y(2); t_ref1 = y(3); t_ref2 = y(4); n_spikes = y(5);
  if t >= t_on
    I_ext = I_amp;
  else
    I_ext = 0;
  end
  x_raw1 = (V1 - V_T) / Delta_T;
  if x_raw1 > 20
    x_cap1 = 20;
  else
    x_cap1 = x_raw1;
  end
  if t < t_ref1
    rate_V1 = 0;
  else
    rate_V1 = (-g_L * (V1 - E_L) + g_L * Delta_T * exp(x_cap1) + g_gap * (V2 - V1) + I_ext) / C_m;
  end
  x_raw2 = (V2 - V_T) / Delta_T;
  if x_raw2 > 20
    x_cap2 = 20;
  else
    x_cap2 = x_raw2;
  end
  if t < t_ref2
    rate_V2 = 0;
  else
    rate_V2 = (-g_L * (V2 - E_L) + g_L * Delta_T * exp(x_cap2) + g_gap * (V1 - V2) + I_cell2) / C_m;
  end
  dy = zeros(5, 1);
  dy(1) = rate_V1;
  dy(2) = rate_V2;
  dy(3) = 0;
  dy(4) = 0;
  dy(5) = 0;
end

function y = events(t, y, p)
  g_gap = p.g_gap; I_cell2 = p.I_cell2; C_m = p.C_m; g_L = p.g_L; E_L = p.E_L; Delta_T = p.Delta_T; V_T = p.V_T; V_reset = p.V_reset; tau_ref = p.tau_ref; I_amp = p.I_amp; t_on = p.t_on;
  V1 = y(1); V2 = y(2); t_ref1 = y(3); t_ref2 = y(4); n_spikes = y(5);
  if t >= t_on
    I_ext = I_amp;
  else
    I_ext = 0;
  end
  x_raw1 = (V1 - V_T) / Delta_T;
  if x_raw1 > 20
    x_cap1 = 20;
  else
    x_cap1 = x_raw1;
  end
  if t < t_ref1
    rate_V1 = 0;
  else
    rate_V1 = (-g_L * (V1 - E_L) + g_L * Delta_T * exp(x_cap1) + g_gap * (V2 - V1) + I_ext) / C_m;
  end
  x_raw2 = (V2 - V_T) / Delta_T;
  if x_raw2 > 20
    x_cap2 = 20;
  else
    x_cap2 = x_raw2;
  end
  if t < t_ref2
    rate_V2 = 0;
  else
    rate_V2 = (-g_L * (V2 - E_L) + g_L * Delta_T * exp(x_cap2) + g_gap * (V1 - V2) + I_cell2) / C_m;
  end
  if V1 > 0
    y(1) = V_reset;
    y(3) = t + tau_ref;
    y(5) = n_spikes + 1;
  end
  g_gap = p.g_gap; I_cell2 = p.I_cell2; C_m = p.C_m; g_L = p.g_L; E_L = p.E_L; Delta_T = p.Delta_T; V_T = p.V_T; V_reset = p.V_reset; tau_ref = p.tau_ref; I_amp = p.I_amp; t_on = p.t_on;
  V1 = y(1); V2 = y(2); t_ref1 = y(3); t_ref2 = y(4); n_spikes = y(5);
  if t >= t_on
    I_ext = I_amp;
  else
    I_ext = 0;
  end
  x_raw1 = (V1 - V_T) / Delta_T;
  if x_raw1 > 20
    x_cap1 = 20;
  else
    x_cap1 = x_raw1;
  end
  if t < t_ref1
    rate_V1 = 0;
  else
    rate_V1 = (-g_L * (V1 - E_L) + g_L * Delta_T * exp(x_cap1) + g_gap * (V2 - V1) + I_ext) / C_m;
  end
  x_raw2 = (V2 - V_T) / Delta_T;
  if x_raw2 > 20
    x_cap2 = 20;
  else
    x_cap2 = x_raw2;
  end
  if t < t_ref2
    rate_V2 = 0;
  else
    rate_V2 = (-g_L * (V2 - E_L) + g_L * Delta_T * exp(x_cap2) + g_gap * (V1 - V2) + I_cell2) / C_m;
  end
  if V2 > 0
    y(2) = V_reset;
    y(4) = t + tau_ref;
    y(5) = n_spikes + 1;
  end
end
