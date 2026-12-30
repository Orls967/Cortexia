% MODEL-021: Brunel Sparse Balanced Recurrent E/I Spiking Network
% Equations and default parameters of the CORTEXIA browser model. One neuron of the network with the mean external drive and no recurrent input. The full random network is in the Brian2 export.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-BRUNEL-2000, REF-VANVREESWIJK-1996. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_021();   columns of Y: V, t_ref_end, n_spikes
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_021(T, dt)
  if nargin < 1, T = 1000; end
  if nargin < 2, dt = 0.1; end
  p.eta_Brunel = 2;
  p.tau_m = 20;
  p.V_th = 20;
  p.V_reset = 10;
  p.tau_ref = 2;
  y = [10; 0; 0];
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
  eta_Brunel = p.eta_Brunel; tau_m = p.tau_m; V_th = p.V_th; V_reset = p.V_reset; tau_ref = p.tau_ref;
  V = y(1); t_ref_end = y(2); n_spikes = y(3);
  if t < t_ref_end
    rate_V = 0;
  else
    rate_V = (eta_Brunel * V_th - V) / tau_m;
  end
  dy = zeros(3, 1);
  dy(1) = rate_V;
  dy(2) = 0;
  dy(3) = 0;
end

function y = events(t, y, p)
  eta_Brunel = p.eta_Brunel; tau_m = p.tau_m; V_th = p.V_th; V_reset = p.V_reset; tau_ref = p.tau_ref;
  V = y(1); t_ref_end = y(2); n_spikes = y(3);
  if t < t_ref_end
    rate_V = 0;
  else
    rate_V = (eta_Brunel * V_th - V) / tau_m;
  end
  if V > V_th
    y(1) = V_reset;
    y(2) = t + tau_ref;
    y(3) = n_spikes + 1;
  end
end
