% MODEL-016: Tsodyks-Markram Short-Term Synaptic Plasticity (STP)
% Equations and default parameters of the CORTEXIA browser model.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-TSODYKS-1997. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_016();   columns of Y: u, x, g_syn, t_next, n_left
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_016(T, dt)
  if nargin < 1, T = 800; end
  if nargin < 2, dt = 0.1; end
  p.U0_STP = 0.5;
  p.tau_rec_STP = 800;
  p.tau_facil_STP = 20;
  p.g_max = 5;
  p.tau_syn = 3;
  p.t_interval = 50;
  y = [0.5; 1; 0; 50; 10];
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
  U0_STP = p.U0_STP; tau_rec_STP = p.tau_rec_STP; tau_facil_STP = p.tau_facil_STP; g_max = p.g_max; tau_syn = p.tau_syn; t_interval = p.t_interval;
  u = y(1); x = y(2); g_syn = y(3); t_next = y(4); n_left = y(5);

  dy = zeros(5, 1);
  dy(1) = (U0_STP - u) / tau_facil_STP;
  dy(2) = (1 - x) / tau_rec_STP;
  dy(3) = -g_syn / tau_syn;
  dy(4) = 0;
  dy(5) = 0;
end

function y = events(t, y, p)
  U0_STP = p.U0_STP; tau_rec_STP = p.tau_rec_STP; tau_facil_STP = p.tau_facil_STP; g_max = p.g_max; tau_syn = p.tau_syn; t_interval = p.t_interval;
  u = y(1); x = y(2); g_syn = y(3); t_next = y(4); n_left = y(5);

  if t >= t_next && n_left > 0
    y(3) = g_syn + g_max * (u + U0_STP * (1 - u)) * x;
    y(2) = x - (u + U0_STP * (1 - u)) * x;
    y(1) = u + U0_STP * (1 - u);
    y(4) = t_next + t_interval;
    y(5) = n_left - 1;
  end
end
