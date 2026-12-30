% MODEL-005: Current-Based Leaky Integrate-and-Fire (CUBA-LIF)
% Equations and default parameters of the CORTEXIA browser model.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-ABBOTT-1999, REF-DAYAN-2001. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_005();   columns of Y: V, t_ref_end, n_spikes
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_005(T, dt)
  if nargin < 1, T = 500; end
  if nargin < 2, dt = 0.1; end
  p.tau_m_LIF = 20;
  p.R_m_LIF = 100;
  p.V_th_LIF = -50;
  p.V_reset_LIF = -65;
  p.tau_ref_LIF = 2;
  p.E_L_LIF = -70;
  p.I_amp = 300;
  p.t_on = 20;
  y = [-70; 0; 0];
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
  tau_m_LIF = p.tau_m_LIF; R_m_LIF = p.R_m_LIF; V_th_LIF = p.V_th_LIF; V_reset_LIF = p.V_reset_LIF; tau_ref_LIF = p.tau_ref_LIF; E_L_LIF = p.E_L_LIF; I_amp = p.I_amp; t_on = p.t_on;
  V = y(1); t_ref_end = y(2); n_spikes = y(3);
  if t >= t_on
    I_ext = I_amp;
  else
    I_ext = 0;
  end
  if t < t_ref_end
    rate_V = 0;
  else
    rate_V = (E_L_LIF - V + R_m_LIF * I_ext * 0.001) / tau_m_LIF;
  end
  dy = zeros(3, 1);
  dy(1) = rate_V;
  dy(2) = 0;
  dy(3) = 0;
end

function y = events(t, y, p)
  tau_m_LIF = p.tau_m_LIF; R_m_LIF = p.R_m_LIF; V_th_LIF = p.V_th_LIF; V_reset_LIF = p.V_reset_LIF; tau_ref_LIF = p.tau_ref_LIF; E_L_LIF = p.E_L_LIF; I_amp = p.I_amp; t_on = p.t_on;
  V = y(1); t_ref_end = y(2); n_spikes = y(3);
  if t >= t_on
    I_ext = I_amp;
  else
    I_ext = 0;
  end
  if t < t_ref_end
    rate_V = 0;
  else
    rate_V = (E_L_LIF - V + R_m_LIF * I_ext * 0.001) / tau_m_LIF;
  end
  if V > V_th_LIF
    y(1) = V_reset_LIF;
    y(2) = t + tau_ref_LIF;
    y(3) = n_spikes + 1;
  end
end
