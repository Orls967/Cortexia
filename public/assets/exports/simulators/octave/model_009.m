% MODEL-009: Izhikevich 2D Phenomenological Spiking Model
% Equations and default parameters of the CORTEXIA browser model.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-IZHIKEVICH-2003. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_009();   columns of Y: V, u, n_spikes
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_009(T, dt)
  if nargin < 1, T = 1000; end
  if nargin < 2, dt = 0.05; end
  p.a_Izh = 0.02;
  p.b_Izh = 0.2;
  p.c_Izh = -65;
  p.d_Izh = 8;
  p.I_amp = 10;
  p.t_on = 20;
  y = [-65; -13; 0];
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
  a_Izh = p.a_Izh; b_Izh = p.b_Izh; c_Izh = p.c_Izh; d_Izh = p.d_Izh; I_amp = p.I_amp; t_on = p.t_on;
  V = y(1); u = y(2); n_spikes = y(3);
  if t >= t_on
    I_ext = I_amp;
  else
    I_ext = 0;
  end
  dy = zeros(3, 1);
  dy(1) = 0.04 * V^2 + 5 * V + 140 - u + I_ext;
  dy(2) = a_Izh * (b_Izh * V - u);
  dy(3) = 0;
end

function y = events(t, y, p)
  a_Izh = p.a_Izh; b_Izh = p.b_Izh; c_Izh = p.c_Izh; d_Izh = p.d_Izh; I_amp = p.I_amp; t_on = p.t_on;
  V = y(1); u = y(2); n_spikes = y(3);
  if t >= t_on
    I_ext = I_amp;
  else
    I_ext = 0;
  end
  if V > 30
    y(1) = c_Izh;
    y(2) = u + d_Izh;
    y(3) = n_spikes + 1;
  end
end
