% MODEL-007: Quadratic Integrate-and-Fire (QIF / Theta-Neuron)
% Equations and default parameters of the CORTEXIA browser model.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-GERSTNER-2014. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_007();   columns of Y: V, n_spikes
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_007(T, dt)
  if nargin < 1, T = 1000; end
  if nargin < 2, dt = 0.05; end
  p.a0_QIF = 0.08;
  p.V_c_QIF = -55;
  p.V_rest_QIF = -65;
  p.tau_m_QIF = 20;
  p.R_m_QIF = 100;
  p.V_peak_QIF = 30;
  p.V_reset_QIF = -65;
  p.I_amp = 40;
  p.t_on = 20;
  y = [-65; 0];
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
  a0_QIF = p.a0_QIF; V_c_QIF = p.V_c_QIF; V_rest_QIF = p.V_rest_QIF; tau_m_QIF = p.tau_m_QIF; R_m_QIF = p.R_m_QIF; V_peak_QIF = p.V_peak_QIF; V_reset_QIF = p.V_reset_QIF; I_amp = p.I_amp; t_on = p.t_on;
  V = y(1); n_spikes = y(2);
  if t >= t_on
    I_ext = I_amp;
  else
    I_ext = 0;
  end
  dy = zeros(2, 1);
  dy(1) = (a0_QIF * (V - V_rest_QIF) * (V - V_c_QIF) + R_m_QIF * I_ext * 0.001) / tau_m_QIF;
  dy(2) = 0;
end

function y = events(t, y, p)
  a0_QIF = p.a0_QIF; V_c_QIF = p.V_c_QIF; V_rest_QIF = p.V_rest_QIF; tau_m_QIF = p.tau_m_QIF; R_m_QIF = p.R_m_QIF; V_peak_QIF = p.V_peak_QIF; V_reset_QIF = p.V_reset_QIF; I_amp = p.I_amp; t_on = p.t_on;
  V = y(1); n_spikes = y(2);
  if t >= t_on
    I_ext = I_amp;
  else
    I_ext = 0;
  end
  if V > V_peak_QIF
    y(1) = V_reset_QIF;
    y(2) = n_spikes + 1;
  end
end
