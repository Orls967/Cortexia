% MODEL-010: Passive Cable & Multi-Compartment Rall Dendritic Model
% Equations and default parameters of the CORTEXIA browser model. Unbranched cable with 10 compartments; current enters at V1.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-RALL-1962, REF-DAYAN-2001. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_010();   columns of Y: V1, V2, V3, V4, V5, V6, V7, V8, V9, V10
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_010(T, dt)
  if nargin < 1, T = 200; end
  if nargin < 2, dt = 0.02; end
  p.lambda_cable = 250;
  p.length_um = 500;
  p.tau_m = 20;
  p.R_inf = 100;
  p.E_L = -70;
  p.I_amp = 100;
  p.t_on = 5;
  y = [-70; -70; -70; -70; -70; -70; -70; -70; -70; -70];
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
  lambda_cable = p.lambda_cable; length_um = p.length_um; tau_m = p.tau_m; R_inf = p.R_inf; E_L = p.E_L; I_amp = p.I_amp; t_on = p.t_on;
  V1 = y(1); V2 = y(2); V3 = y(3); V4 = y(4); V5 = y(5); V6 = y(6); V7 = y(7); V8 = y(8); V9 = y(9); V10 = y(10);
  if t >= t_on
    I_ext = I_amp;
  else
    I_ext = 0;
  end
  G_inf = 1000 / R_inf;
  x_step = length_um / 9;
  g_leak = G_inf * x_step / lambda_cable;
  g_axial = G_inf * lambda_cable / x_step;
  dy = zeros(10, 1);
  dy(1) = (-(0.5 * g_leak) * (V1 - E_L) + g_axial * (V2 - V1) + I_ext) / (tau_m * (0.5 * g_leak));
  dy(2) = (-g_leak * (V2 - E_L) + g_axial * (V1 - V2) + g_axial * (V3 - V2)) / (tau_m * g_leak);
  dy(3) = (-g_leak * (V3 - E_L) + g_axial * (V2 - V3) + g_axial * (V4 - V3)) / (tau_m * g_leak);
  dy(4) = (-g_leak * (V4 - E_L) + g_axial * (V3 - V4) + g_axial * (V5 - V4)) / (tau_m * g_leak);
  dy(5) = (-g_leak * (V5 - E_L) + g_axial * (V4 - V5) + g_axial * (V6 - V5)) / (tau_m * g_leak);
  dy(6) = (-g_leak * (V6 - E_L) + g_axial * (V5 - V6) + g_axial * (V7 - V6)) / (tau_m * g_leak);
  dy(7) = (-g_leak * (V7 - E_L) + g_axial * (V6 - V7) + g_axial * (V8 - V7)) / (tau_m * g_leak);
  dy(8) = (-g_leak * (V8 - E_L) + g_axial * (V7 - V8) + g_axial * (V9 - V8)) / (tau_m * g_leak);
  dy(9) = (-g_leak * (V9 - E_L) + g_axial * (V8 - V9) + g_axial * (V10 - V9)) / (tau_m * g_leak);
  dy(10) = (-(0.5 * g_leak) * (V10 - E_L) + g_axial * (V9 - V10)) / (tau_m * (0.5 * g_leak));
end

function y = events(t, y, p)
  % This model has no discontinuous events.
end
