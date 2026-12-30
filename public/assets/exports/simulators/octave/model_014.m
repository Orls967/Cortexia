% MODEL-014: Voltage-Dependent NMDA Mg2+-Block Coincidence Synapse
% Equations and default parameters of the CORTEXIA browser model. Current clamp: the magnesium block changes with the postsynaptic voltage.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-TRAYNELIS-2010, REF-DESTEXHE-1994. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_014();   columns of Y: A_NMDA, B_NMDA, V, t_next, n_left
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_014(T, dt)
  if nargin < 1, T = 400; end
  if nargin < 2, dt = 0.1; end
  p.tau_d_NMDA = 100;
  p.Mg_out_NMDA = 1;
  p.tau_r_NMDA = 2;
  p.g_NMDA = 1;
  p.E_NMDA = 0;
  p.C_post = 200;
  p.gL_post = 10;
  p.EL_post = -70;
  p.t_interval = 20;
  y = [0; 0; -70; 10; 1];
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
  tau_d_NMDA = p.tau_d_NMDA; Mg_out_NMDA = p.Mg_out_NMDA; tau_r_NMDA = p.tau_r_NMDA; g_NMDA = p.g_NMDA; E_NMDA = p.E_NMDA; C_post = p.C_post; gL_post = p.gL_post; EL_post = p.EL_post; t_interval = p.t_interval;
  A_NMDA = y(1); B_NMDA = y(2); V = y(3); t_next = y(4); n_left = y(5);
  q_N = tau_r_NMDA / tau_d_NMDA;
  norm_N = 1 / (q_N^(tau_r_NMDA / (tau_d_NMDA - tau_r_NMDA)) - q_N^(tau_d_NMDA / (tau_d_NMDA - tau_r_NMDA)));
  unblock = 1 / (1 + Mg_out_NMDA / 3.57 * exp(-0.062 * V));
  g_open = g_NMDA * norm_N * (B_NMDA - A_NMDA) * unblock;
  dy = zeros(5, 1);
  dy(1) = -A_NMDA / tau_r_NMDA;
  dy(2) = -B_NMDA / tau_d_NMDA;
  dy(3) = (-gL_post * (V - EL_post) - g_open * (V - E_NMDA)) / C_post;
  dy(4) = 0;
  dy(5) = 0;
end

function y = events(t, y, p)
  tau_d_NMDA = p.tau_d_NMDA; Mg_out_NMDA = p.Mg_out_NMDA; tau_r_NMDA = p.tau_r_NMDA; g_NMDA = p.g_NMDA; E_NMDA = p.E_NMDA; C_post = p.C_post; gL_post = p.gL_post; EL_post = p.EL_post; t_interval = p.t_interval;
  A_NMDA = y(1); B_NMDA = y(2); V = y(3); t_next = y(4); n_left = y(5);
  q_N = tau_r_NMDA / tau_d_NMDA;
  norm_N = 1 / (q_N^(tau_r_NMDA / (tau_d_NMDA - tau_r_NMDA)) - q_N^(tau_d_NMDA / (tau_d_NMDA - tau_r_NMDA)));
  unblock = 1 / (1 + Mg_out_NMDA / 3.57 * exp(-0.062 * V));
  g_open = g_NMDA * norm_N * (B_NMDA - A_NMDA) * unblock;
  if t >= t_next && n_left > 0
    y(1) = A_NMDA + 1;
    y(2) = B_NMDA + 1;
    y(4) = t_next + t_interval;
    y(5) = n_left - 1;
  end
end
