% MODEL-001: Hodgkin-Huxley Conductance-Based Membrane Model
% Equations and default parameters of the CORTEXIA browser model.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-HH-1952, REF-DAYAN-2001. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_001();   columns of Y: V, m, h, n
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_001(T, dt)
  if nargin < 1, T = 50; end
  if nargin < 2, dt = 0.01; end
  p.C_m = 1;
  p.g_Na_max = 120;
  p.g_K_max = 36;
  p.g_L = 0.3;
  p.E_Na = 50;
  p.E_K = -77;
  p.E_L = -54.387;
  p.T_celsius = 6.3;
  p.I_amp = 10;
  p.t_on = 5;
  y = [-65; 0.05293; 0.59612; 0.31768];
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
  C_m = p.C_m; g_Na_max = p.g_Na_max; g_K_max = p.g_K_max; g_L = p.g_L; E_Na = p.E_Na; E_K = p.E_K; E_L = p.E_L; T_celsius = p.T_celsius; I_amp = p.I_amp; t_on = p.t_on;
  V = y(1); m = y(2); h = y(3); n = y(4);
  if t >= t_on
    I_ext = I_amp;
  else
    I_ext = 0;
  end
  phi = 3^((T_celsius - 6.3) / 10);
  x_am = (V + 40) / 10;
  if abs(x_am) < 0.000001
    am = 1 + x_am / 2;
  else
    am = x_am / (1 - exp(-x_am));
  end
  bm = 4 * exp(-(V + 65) / 18);
  ah = 0.07 * exp(-(V + 65) / 20);
  bh = 1 / (1 + exp(-(V + 35) / 10));
  x_ln = (V + 55) / 10;
  if abs(x_ln) < 0.000001
    ln = 1 + x_ln / 2;
  else
    ln = x_ln / (1 - exp(-x_ln));
  end
  an = 0.1 * ln;
  bn = 0.125 * exp(-(V + 65) / 80);
  dy = zeros(4, 1);
  dy(1) = (I_ext - g_Na_max * m^3 * h * (V - E_Na) - g_K_max * n^4 * (V - E_K) - g_L * (V - E_L)) / C_m;
  dy(2) = phi * (am * (1 - m) - bm * m);
  dy(3) = phi * (ah * (1 - h) - bh * h);
  dy(4) = phi * (an * (1 - n) - bn * n);
end

function y = events(t, y, p)
  % This model has no discontinuous events.
end
