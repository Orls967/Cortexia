% MODEL-013: Bi-Exponential AMPA & GABA_A Conductance Synapse
% Equations and default parameters of the CORTEXIA browser model. Current clamp: the postsynaptic membrane is free to move.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-DESTEXHE-1994, REF-SIGEL-2012. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_013();   columns of Y: r_A, d_A, r_G, d_G, V, t_next, n_left
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_013(T, dt)
  if nargin < 1, T = 50; end
  if nargin < 2, dt = 0.05; end
  p.tau_r_AMPA = 0.4;
  p.tau_d_AMPA = 2;
  p.g_AMPA = 1;
  p.E_AMPA = 0;
  p.tau_r_GABAA = 0.5;
  p.tau_d_GABAA = 8;
  p.g_GABA = 1;
  p.E_GABAA = -75;
  p.C_post = 200;
  p.gL_post = 10;
  p.EL_post = -70;
  p.t_interval = 20;
  y = [0; 0; 0; 0; -70; 10; 1];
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
  tau_r_AMPA = p.tau_r_AMPA; tau_d_AMPA = p.tau_d_AMPA; g_AMPA = p.g_AMPA; E_AMPA = p.E_AMPA; tau_r_GABAA = p.tau_r_GABAA; tau_d_GABAA = p.tau_d_GABAA; g_GABA = p.g_GABA; E_GABAA = p.E_GABAA; C_post = p.C_post; gL_post = p.gL_post; EL_post = p.EL_post; t_interval = p.t_interval;
  r_A = y(1); d_A = y(2); r_G = y(3); d_G = y(4); V = y(5); t_next = y(6); n_left = y(7);
  q_A = tau_r_AMPA / tau_d_AMPA;
  norm_A = 1 / (q_A^(tau_r_AMPA / (tau_d_AMPA - tau_r_AMPA)) - q_A^(tau_d_AMPA / (tau_d_AMPA - tau_r_AMPA)));
  q_G = tau_r_GABAA / tau_d_GABAA;
  norm_G = 1 / (q_G^(tau_r_GABAA / (tau_d_GABAA - tau_r_GABAA)) - q_G^(tau_d_GABAA / (tau_d_GABAA - tau_r_GABAA)));
  gA = g_AMPA * norm_A * (d_A - r_A);
  gG = g_GABA * norm_G * (d_G - r_G);
  dy = zeros(7, 1);
  dy(1) = -r_A / tau_r_AMPA;
  dy(2) = -d_A / tau_d_AMPA;
  dy(3) = -r_G / tau_r_GABAA;
  dy(4) = -d_G / tau_d_GABAA;
  dy(5) = (-gL_post * (V - EL_post) - gA * (V - E_AMPA) - gG * (V - E_GABAA)) / C_post;
  dy(6) = 0;
  dy(7) = 0;
end

function y = events(t, y, p)
  tau_r_AMPA = p.tau_r_AMPA; tau_d_AMPA = p.tau_d_AMPA; g_AMPA = p.g_AMPA; E_AMPA = p.E_AMPA; tau_r_GABAA = p.tau_r_GABAA; tau_d_GABAA = p.tau_d_GABAA; g_GABA = p.g_GABA; E_GABAA = p.E_GABAA; C_post = p.C_post; gL_post = p.gL_post; EL_post = p.EL_post; t_interval = p.t_interval;
  r_A = y(1); d_A = y(2); r_G = y(3); d_G = y(4); V = y(5); t_next = y(6); n_left = y(7);
  q_A = tau_r_AMPA / tau_d_AMPA;
  norm_A = 1 / (q_A^(tau_r_AMPA / (tau_d_AMPA - tau_r_AMPA)) - q_A^(tau_d_AMPA / (tau_d_AMPA - tau_r_AMPA)));
  q_G = tau_r_GABAA / tau_d_GABAA;
  norm_G = 1 / (q_G^(tau_r_GABAA / (tau_d_GABAA - tau_r_GABAA)) - q_G^(tau_d_GABAA / (tau_d_GABAA - tau_r_GABAA)));
  gA = g_AMPA * norm_A * (d_A - r_A);
  gG = g_GABA * norm_G * (d_G - r_G);
  if t >= t_next && n_left > 0
    y(1) = r_A + 1;
    y(2) = d_A + 1;
    y(3) = r_G + 1;
    y(4) = d_G + 1;
    y(6) = t_next + t_interval;
    y(7) = n_left - 1;
  end
end
