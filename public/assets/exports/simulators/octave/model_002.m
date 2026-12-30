% MODEL-002: Morris-Lecar Ca2+/K+ Conductance Model
% Equations and default parameters of the CORTEXIA browser model.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-MORRIS-LECAR-1981, REF-GERSTNER-2014. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_002();   columns of Y: V, W
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_002(T, dt)
  if nargin < 1, T = 600; end
  if nargin < 2, dt = 0.05; end
  p.C_m_ML = 20;
  p.g_Ca_ML = 4.4;
  p.g_K_ML = 8;
  p.g_L_ML = 2;
  p.E_Ca = 120;
  p.E_K_ML = -84;
  p.E_L_ML = -60;
  p.V_1 = -1.2;
  p.V_2 = 18;
  p.V_3 = 2;
  p.V_4 = 30;
  p.phi_ML = 0.04;
  p.I_amp = 100;
  p.t_on = 20;
  y = [-60; 0.0149];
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
  C_m_ML = p.C_m_ML; g_Ca_ML = p.g_Ca_ML; g_K_ML = p.g_K_ML; g_L_ML = p.g_L_ML; E_Ca = p.E_Ca; E_K_ML = p.E_K_ML; E_L_ML = p.E_L_ML; V_1 = p.V_1; V_2 = p.V_2; V_3 = p.V_3; V_4 = p.V_4; phi_ML = p.phi_ML; I_amp = p.I_amp; t_on = p.t_on;
  V = y(1); W = y(2);
  if t >= t_on
    I_ext = I_amp;
  else
    I_ext = 0;
  end
  m_ss = 0.5 * (1 + tanh((V - V_1) / V_2));
  w_ss = 0.5 * (1 + tanh((V - V_3) / V_4));
  w_speed = cosh((V - V_3) / (2 * V_4));
  dy = zeros(2, 1);
  dy(1) = (I_ext - g_Ca_ML * m_ss * (V - E_Ca) - g_K_ML * W * (V - E_K_ML) - g_L_ML * (V - E_L_ML)) / C_m_ML;
  dy(2) = phi_ML * (w_ss - W) * w_speed;
end

function y = events(t, y, p)
  % This model has no discontinuous events.
end
