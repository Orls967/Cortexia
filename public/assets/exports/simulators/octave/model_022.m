% MODEL-022: Vogels Inhibitory-Plasticity Balanced E/I Network
% Equations and default parameters of the CORTEXIA browser model. One excitatory neuron with a plastic inhibitory pathway that fires regularly at 100 Hz; it settles at the target rate rho0_Vogels. The full network is in the Brian2 export.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-VOGELS-2011. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_022();   columns of Y: V, gI, x_pre, x_post, w, t_ref_end, n_spikes, t_next, n_left
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_022(T, dt)
  if nargin < 1, T = 60000; end
  if nargin < 2, dt = 0.1; end
  p.rho0_Vogels = 5;
  p.eta_Vogels = 0.005;
  p.tau_STDP = 20;
  p.g_I_total = 20;
  p.g_E_mean = 2;
  p.I_bg = 200;
  p.C_m = 200;
  p.g_L = 10;
  p.E_L = -60;
  p.V_th = -50;
  p.V_reset = -60;
  p.tau_ref = 5;
  p.E_I = -80;
  p.tau_I = 10;
  p.w_max = 3;
  p.t_interval = 10;
  y = [-60; 0; 0; 0; 0.02; 0; 0; 20; 1000000];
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
  rho0_Vogels = p.rho0_Vogels; eta_Vogels = p.eta_Vogels; tau_STDP = p.tau_STDP; g_I_total = p.g_I_total; g_E_mean = p.g_E_mean; I_bg = p.I_bg; C_m = p.C_m; g_L = p.g_L; E_L = p.E_L; V_th = p.V_th; V_reset = p.V_reset; tau_ref = p.tau_ref; E_I = p.E_I; tau_I = p.tau_I; w_max = p.w_max; t_interval = p.t_interval;
  V = y(1); gI = y(2); x_pre = y(3); x_post = y(4); w = y(5); t_ref_end = y(6); n_spikes = y(7); t_next = y(8); n_left = y(9);
  alpha = 2 * rho0_Vogels * 0.001 * tau_STDP;
  if w + eta_Vogels * (x_post - alpha) < 0
    w_pre = 0;
  else
    w_pre = w + eta_Vogels * (x_post - alpha);
  end
  if w + eta_Vogels * x_pre > w_max
    w_post = w_max;
  else
    w_post = w + eta_Vogels * x_pre;
  end
  if t < t_ref_end
    rate_V = 0;
  else
    rate_V = (-g_L * (V - E_L) - g_E_mean * V - gI * (V - E_I) + I_bg) / C_m;
  end
  dy = zeros(9, 1);
  dy(1) = rate_V;
  dy(2) = -gI / tau_I;
  dy(3) = -x_pre / tau_STDP;
  dy(4) = -x_post / tau_STDP;
  dy(5) = 0;
  dy(6) = 0;
  dy(7) = 0;
  dy(8) = 0;
  dy(9) = 0;
end

function y = events(t, y, p)
  rho0_Vogels = p.rho0_Vogels; eta_Vogels = p.eta_Vogels; tau_STDP = p.tau_STDP; g_I_total = p.g_I_total; g_E_mean = p.g_E_mean; I_bg = p.I_bg; C_m = p.C_m; g_L = p.g_L; E_L = p.E_L; V_th = p.V_th; V_reset = p.V_reset; tau_ref = p.tau_ref; E_I = p.E_I; tau_I = p.tau_I; w_max = p.w_max; t_interval = p.t_interval;
  V = y(1); gI = y(2); x_pre = y(3); x_post = y(4); w = y(5); t_ref_end = y(6); n_spikes = y(7); t_next = y(8); n_left = y(9);
  alpha = 2 * rho0_Vogels * 0.001 * tau_STDP;
  if w + eta_Vogels * (x_post - alpha) < 0
    w_pre = 0;
  else
    w_pre = w + eta_Vogels * (x_post - alpha);
  end
  if w + eta_Vogels * x_pre > w_max
    w_post = w_max;
  else
    w_post = w + eta_Vogels * x_pre;
  end
  if t < t_ref_end
    rate_V = 0;
  else
    rate_V = (-g_L * (V - E_L) - g_E_mean * V - gI * (V - E_I) + I_bg) / C_m;
  end
  if t >= t_next && n_left > 0
    y(2) = gI + g_I_total * w;
    y(5) = w_pre;
    y(3) = x_pre + 1;
    y(8) = t_next + t_interval;
    y(9) = n_left - 1;
  end
  rho0_Vogels = p.rho0_Vogels; eta_Vogels = p.eta_Vogels; tau_STDP = p.tau_STDP; g_I_total = p.g_I_total; g_E_mean = p.g_E_mean; I_bg = p.I_bg; C_m = p.C_m; g_L = p.g_L; E_L = p.E_L; V_th = p.V_th; V_reset = p.V_reset; tau_ref = p.tau_ref; E_I = p.E_I; tau_I = p.tau_I; w_max = p.w_max; t_interval = p.t_interval;
  V = y(1); gI = y(2); x_pre = y(3); x_post = y(4); w = y(5); t_ref_end = y(6); n_spikes = y(7); t_next = y(8); n_left = y(9);
  alpha = 2 * rho0_Vogels * 0.001 * tau_STDP;
  if w + eta_Vogels * (x_post - alpha) < 0
    w_pre = 0;
  else
    w_pre = w + eta_Vogels * (x_post - alpha);
  end
  if w + eta_Vogels * x_pre > w_max
    w_post = w_max;
  else
    w_post = w + eta_Vogels * x_pre;
  end
  if t < t_ref_end
    rate_V = 0;
  else
    rate_V = (-g_L * (V - E_L) - g_E_mean * V - gI * (V - E_I) + I_bg) / C_m;
  end
  if V > V_th
    y(1) = V_reset;
    y(5) = w_post;
    y(4) = x_post + 1;
    y(6) = t + tau_ref;
    y(7) = n_spikes + 1;
  end
end
