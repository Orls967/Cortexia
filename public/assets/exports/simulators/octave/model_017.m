% MODEL-017: Wilson-Cowan Excitatory-Inhibitory Population Model
% Equations and default parameters of the CORTEXIA browser model.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-WILSON-COWAN-1972. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_017();   columns of Y: rE, rI
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_017(T, dt)
  if nargin < 1, T = 500; end
  if nargin < 2, dt = 0.1; end
  p.w_EE_WC = 16;
  p.w_EI_WC = 12;
  p.w_IE_WC = 15;
  p.w_II = 3;
  p.P_ext_WC = 1.25;
  p.Q_ext = 0;
  p.tau_E = 10;
  p.tau_I = 20;
  p.a_E = 1.3;
  p.theta_E = 4;
  p.a_I = 2;
  p.theta_I = 3.7;
  p.r_E = 1;
  p.r_I = 1;
  y = [0.1; 0.05];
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
  w_EE_WC = p.w_EE_WC; w_EI_WC = p.w_EI_WC; w_IE_WC = p.w_IE_WC; w_II = p.w_II; P_ext_WC = p.P_ext_WC; Q_ext = p.Q_ext; tau_E = p.tau_E; tau_I = p.tau_I; a_E = p.a_E; theta_E = p.theta_E; a_I = p.a_I; theta_I = p.theta_I; r_E = p.r_E; r_I = p.r_I;
  rE = y(1); rI = y(2);
  S_E = 1 / (1 + exp(-a_E * (w_EE_WC * rE - w_EI_WC * rI + P_ext_WC - theta_E))) - 1 / (1 + exp(a_E * theta_E));
  S_I = 1 / (1 + exp(-a_I * (w_IE_WC * rE - w_II * rI + Q_ext - theta_I))) - 1 / (1 + exp(a_I * theta_I));
  dy = zeros(2, 1);
  dy(1) = (-rE + (1 - r_E * rE) * S_E) / tau_E;
  dy(2) = (-rI + (1 - r_I * rI) * S_I) / tau_I;
end

function y = events(t, y, p)
  % This model has no discontinuous events.
end
