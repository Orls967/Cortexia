% MODEL-020: Feedforward Spiking Cascade / Synfire Network
% Equations and default parameters of the CORTEXIA browser model. Reduced chain: one representative neuron per layer (4 layers) that receives the mean synchronous volley of the previous layer.
% Units: ms, mV; currents, conductances and capacitances as in the app (µA/cm2, mS/cm2, µF/cm2 or pA, nS, pF).
% References: REF-DAYAN-2001, REF-GERSTNER-2014. For education and research, not for clinical use.
%
% Usage: [t, Y] = model_020();   columns of Y: V1, t_ref1, t_arr1, t_fire1, V2, t_ref2, t_arr2, t_fire2, V3, t_ref3, t_arr3, t_fire3, V4, t_ref4, t_arr4, t_fire4
% Runs in GNU Octave and MATLAB without extra packages (fixed-step Runge-Kutta 4).
function [t, Y] = model_020(T, dt)
  if nargin < 1, T = 120; end
  if nargin < 2, dt = 0.1; end
  p.p_ff_SNN = 0.25;
  p.J_ff_SNN = 0.4;
  p.M_layer = 150;
  p.bg_mean = 8;
  p.delay_ff = 1.5;
  p.E_L = -70;
  p.V_th = -55;
  p.V_reset = -70;
  p.tau_m = 20;
  p.tau_ref = 2;
  y = [-62; 0; 50; -1; -62; 0; 1000000; -1; -62; 0; 1000000; -1; -62; 0; 1000000; -1];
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
  p_ff_SNN = p.p_ff_SNN; J_ff_SNN = p.J_ff_SNN; M_layer = p.M_layer; bg_mean = p.bg_mean; delay_ff = p.delay_ff; E_L = p.E_L; V_th = p.V_th; V_reset = p.V_reset; tau_m = p.tau_m; tau_ref = p.tau_ref;
  V1 = y(1); t_ref1 = y(2); t_arr1 = y(3); t_fire1 = y(4); V2 = y(5); t_ref2 = y(6); t_arr2 = y(7); t_fire2 = y(8); V3 = y(9); t_ref3 = y(10); t_arr3 = y(11); t_fire3 = y(12); V4 = y(13); t_ref4 = y(14); t_arr4 = y(15); t_fire4 = y(16);
  volley = p_ff_SNN * M_layer * J_ff_SNN;
  if t < t_ref1
    rate_V1 = 0;
  else
    rate_V1 = (E_L + bg_mean - V1) / tau_m;
  end
  if t < t_ref2
    rate_V2 = 0;
  else
    rate_V2 = (E_L + bg_mean - V2) / tau_m;
  end
  if t < t_ref3
    rate_V3 = 0;
  else
    rate_V3 = (E_L + bg_mean - V3) / tau_m;
  end
  if t < t_ref4
    rate_V4 = 0;
  else
    rate_V4 = (E_L + bg_mean - V4) / tau_m;
  end
  dy = zeros(16, 1);
  dy(1) = rate_V1;
  dy(2) = 0;
  dy(3) = 0;
  dy(4) = 0;
  dy(5) = rate_V2;
  dy(6) = 0;
  dy(7) = 0;
  dy(8) = 0;
  dy(9) = rate_V3;
  dy(10) = 0;
  dy(11) = 0;
  dy(12) = 0;
  dy(13) = rate_V4;
  dy(14) = 0;
  dy(15) = 0;
  dy(16) = 0;
end

function y = events(t, y, p)
  p_ff_SNN = p.p_ff_SNN; J_ff_SNN = p.J_ff_SNN; M_layer = p.M_layer; bg_mean = p.bg_mean; delay_ff = p.delay_ff; E_L = p.E_L; V_th = p.V_th; V_reset = p.V_reset; tau_m = p.tau_m; tau_ref = p.tau_ref;
  V1 = y(1); t_ref1 = y(2); t_arr1 = y(3); t_fire1 = y(4); V2 = y(5); t_ref2 = y(6); t_arr2 = y(7); t_fire2 = y(8); V3 = y(9); t_ref3 = y(10); t_arr3 = y(11); t_fire3 = y(12); V4 = y(13); t_ref4 = y(14); t_arr4 = y(15); t_fire4 = y(16);
  volley = p_ff_SNN * M_layer * J_ff_SNN;
  if t < t_ref1
    rate_V1 = 0;
  else
    rate_V1 = (E_L + bg_mean - V1) / tau_m;
  end
  if t < t_ref2
    rate_V2 = 0;
  else
    rate_V2 = (E_L + bg_mean - V2) / tau_m;
  end
  if t < t_ref3
    rate_V3 = 0;
  else
    rate_V3 = (E_L + bg_mean - V3) / tau_m;
  end
  if t < t_ref4
    rate_V4 = 0;
  else
    rate_V4 = (E_L + bg_mean - V4) / tau_m;
  end
  if t >= t_arr1
    y(1) = V1 + volley;
    y(3) = 1000000;
  end
  p_ff_SNN = p.p_ff_SNN; J_ff_SNN = p.J_ff_SNN; M_layer = p.M_layer; bg_mean = p.bg_mean; delay_ff = p.delay_ff; E_L = p.E_L; V_th = p.V_th; V_reset = p.V_reset; tau_m = p.tau_m; tau_ref = p.tau_ref;
  V1 = y(1); t_ref1 = y(2); t_arr1 = y(3); t_fire1 = y(4); V2 = y(5); t_ref2 = y(6); t_arr2 = y(7); t_fire2 = y(8); V3 = y(9); t_ref3 = y(10); t_arr3 = y(11); t_fire3 = y(12); V4 = y(13); t_ref4 = y(14); t_arr4 = y(15); t_fire4 = y(16);
  volley = p_ff_SNN * M_layer * J_ff_SNN;
  if t < t_ref1
    rate_V1 = 0;
  else
    rate_V1 = (E_L + bg_mean - V1) / tau_m;
  end
  if t < t_ref2
    rate_V2 = 0;
  else
    rate_V2 = (E_L + bg_mean - V2) / tau_m;
  end
  if t < t_ref3
    rate_V3 = 0;
  else
    rate_V3 = (E_L + bg_mean - V3) / tau_m;
  end
  if t < t_ref4
    rate_V4 = 0;
  else
    rate_V4 = (E_L + bg_mean - V4) / tau_m;
  end
  if V1 > V_th
    y(1) = V_reset;
    y(2) = t + tau_ref;
    y(4) = t;
    y(7) = t + delay_ff;
  end
  p_ff_SNN = p.p_ff_SNN; J_ff_SNN = p.J_ff_SNN; M_layer = p.M_layer; bg_mean = p.bg_mean; delay_ff = p.delay_ff; E_L = p.E_L; V_th = p.V_th; V_reset = p.V_reset; tau_m = p.tau_m; tau_ref = p.tau_ref;
  V1 = y(1); t_ref1 = y(2); t_arr1 = y(3); t_fire1 = y(4); V2 = y(5); t_ref2 = y(6); t_arr2 = y(7); t_fire2 = y(8); V3 = y(9); t_ref3 = y(10); t_arr3 = y(11); t_fire3 = y(12); V4 = y(13); t_ref4 = y(14); t_arr4 = y(15); t_fire4 = y(16);
  volley = p_ff_SNN * M_layer * J_ff_SNN;
  if t < t_ref1
    rate_V1 = 0;
  else
    rate_V1 = (E_L + bg_mean - V1) / tau_m;
  end
  if t < t_ref2
    rate_V2 = 0;
  else
    rate_V2 = (E_L + bg_mean - V2) / tau_m;
  end
  if t < t_ref3
    rate_V3 = 0;
  else
    rate_V3 = (E_L + bg_mean - V3) / tau_m;
  end
  if t < t_ref4
    rate_V4 = 0;
  else
    rate_V4 = (E_L + bg_mean - V4) / tau_m;
  end
  if t >= t_arr2
    y(5) = V2 + volley;
    y(7) = 1000000;
  end
  p_ff_SNN = p.p_ff_SNN; J_ff_SNN = p.J_ff_SNN; M_layer = p.M_layer; bg_mean = p.bg_mean; delay_ff = p.delay_ff; E_L = p.E_L; V_th = p.V_th; V_reset = p.V_reset; tau_m = p.tau_m; tau_ref = p.tau_ref;
  V1 = y(1); t_ref1 = y(2); t_arr1 = y(3); t_fire1 = y(4); V2 = y(5); t_ref2 = y(6); t_arr2 = y(7); t_fire2 = y(8); V3 = y(9); t_ref3 = y(10); t_arr3 = y(11); t_fire3 = y(12); V4 = y(13); t_ref4 = y(14); t_arr4 = y(15); t_fire4 = y(16);
  volley = p_ff_SNN * M_layer * J_ff_SNN;
  if t < t_ref1
    rate_V1 = 0;
  else
    rate_V1 = (E_L + bg_mean - V1) / tau_m;
  end
  if t < t_ref2
    rate_V2 = 0;
  else
    rate_V2 = (E_L + bg_mean - V2) / tau_m;
  end
  if t < t_ref3
    rate_V3 = 0;
  else
    rate_V3 = (E_L + bg_mean - V3) / tau_m;
  end
  if t < t_ref4
    rate_V4 = 0;
  else
    rate_V4 = (E_L + bg_mean - V4) / tau_m;
  end
  if V2 > V_th
    y(5) = V_reset;
    y(6) = t + tau_ref;
    y(8) = t;
    y(11) = t + delay_ff;
  end
  p_ff_SNN = p.p_ff_SNN; J_ff_SNN = p.J_ff_SNN; M_layer = p.M_layer; bg_mean = p.bg_mean; delay_ff = p.delay_ff; E_L = p.E_L; V_th = p.V_th; V_reset = p.V_reset; tau_m = p.tau_m; tau_ref = p.tau_ref;
  V1 = y(1); t_ref1 = y(2); t_arr1 = y(3); t_fire1 = y(4); V2 = y(5); t_ref2 = y(6); t_arr2 = y(7); t_fire2 = y(8); V3 = y(9); t_ref3 = y(10); t_arr3 = y(11); t_fire3 = y(12); V4 = y(13); t_ref4 = y(14); t_arr4 = y(15); t_fire4 = y(16);
  volley = p_ff_SNN * M_layer * J_ff_SNN;
  if t < t_ref1
    rate_V1 = 0;
  else
    rate_V1 = (E_L + bg_mean - V1) / tau_m;
  end
  if t < t_ref2
    rate_V2 = 0;
  else
    rate_V2 = (E_L + bg_mean - V2) / tau_m;
  end
  if t < t_ref3
    rate_V3 = 0;
  else
    rate_V3 = (E_L + bg_mean - V3) / tau_m;
  end
  if t < t_ref4
    rate_V4 = 0;
  else
    rate_V4 = (E_L + bg_mean - V4) / tau_m;
  end
  if t >= t_arr3
    y(9) = V3 + volley;
    y(11) = 1000000;
  end
  p_ff_SNN = p.p_ff_SNN; J_ff_SNN = p.J_ff_SNN; M_layer = p.M_layer; bg_mean = p.bg_mean; delay_ff = p.delay_ff; E_L = p.E_L; V_th = p.V_th; V_reset = p.V_reset; tau_m = p.tau_m; tau_ref = p.tau_ref;
  V1 = y(1); t_ref1 = y(2); t_arr1 = y(3); t_fire1 = y(4); V2 = y(5); t_ref2 = y(6); t_arr2 = y(7); t_fire2 = y(8); V3 = y(9); t_ref3 = y(10); t_arr3 = y(11); t_fire3 = y(12); V4 = y(13); t_ref4 = y(14); t_arr4 = y(15); t_fire4 = y(16);
  volley = p_ff_SNN * M_layer * J_ff_SNN;
  if t < t_ref1
    rate_V1 = 0;
  else
    rate_V1 = (E_L + bg_mean - V1) / tau_m;
  end
  if t < t_ref2
    rate_V2 = 0;
  else
    rate_V2 = (E_L + bg_mean - V2) / tau_m;
  end
  if t < t_ref3
    rate_V3 = 0;
  else
    rate_V3 = (E_L + bg_mean - V3) / tau_m;
  end
  if t < t_ref4
    rate_V4 = 0;
  else
    rate_V4 = (E_L + bg_mean - V4) / tau_m;
  end
  if V3 > V_th
    y(9) = V_reset;
    y(10) = t + tau_ref;
    y(12) = t;
    y(15) = t + delay_ff;
  end
  p_ff_SNN = p.p_ff_SNN; J_ff_SNN = p.J_ff_SNN; M_layer = p.M_layer; bg_mean = p.bg_mean; delay_ff = p.delay_ff; E_L = p.E_L; V_th = p.V_th; V_reset = p.V_reset; tau_m = p.tau_m; tau_ref = p.tau_ref;
  V1 = y(1); t_ref1 = y(2); t_arr1 = y(3); t_fire1 = y(4); V2 = y(5); t_ref2 = y(6); t_arr2 = y(7); t_fire2 = y(8); V3 = y(9); t_ref3 = y(10); t_arr3 = y(11); t_fire3 = y(12); V4 = y(13); t_ref4 = y(14); t_arr4 = y(15); t_fire4 = y(16);
  volley = p_ff_SNN * M_layer * J_ff_SNN;
  if t < t_ref1
    rate_V1 = 0;
  else
    rate_V1 = (E_L + bg_mean - V1) / tau_m;
  end
  if t < t_ref2
    rate_V2 = 0;
  else
    rate_V2 = (E_L + bg_mean - V2) / tau_m;
  end
  if t < t_ref3
    rate_V3 = 0;
  else
    rate_V3 = (E_L + bg_mean - V3) / tau_m;
  end
  if t < t_ref4
    rate_V4 = 0;
  else
    rate_V4 = (E_L + bg_mean - V4) / tau_m;
  end
  if t >= t_arr4
    y(13) = V4 + volley;
    y(15) = 1000000;
  end
  p_ff_SNN = p.p_ff_SNN; J_ff_SNN = p.J_ff_SNN; M_layer = p.M_layer; bg_mean = p.bg_mean; delay_ff = p.delay_ff; E_L = p.E_L; V_th = p.V_th; V_reset = p.V_reset; tau_m = p.tau_m; tau_ref = p.tau_ref;
  V1 = y(1); t_ref1 = y(2); t_arr1 = y(3); t_fire1 = y(4); V2 = y(5); t_ref2 = y(6); t_arr2 = y(7); t_fire2 = y(8); V3 = y(9); t_ref3 = y(10); t_arr3 = y(11); t_fire3 = y(12); V4 = y(13); t_ref4 = y(14); t_arr4 = y(15); t_fire4 = y(16);
  volley = p_ff_SNN * M_layer * J_ff_SNN;
  if t < t_ref1
    rate_V1 = 0;
  else
    rate_V1 = (E_L + bg_mean - V1) / tau_m;
  end
  if t < t_ref2
    rate_V2 = 0;
  else
    rate_V2 = (E_L + bg_mean - V2) / tau_m;
  end
  if t < t_ref3
    rate_V3 = 0;
  else
    rate_V3 = (E_L + bg_mean - V3) / tau_m;
  end
  if t < t_ref4
    rate_V4 = 0;
  else
    rate_V4 = (E_L + bg_mean - V4) / tau_m;
  end
  if V4 > V_th
    y(13) = V_reset;
    y(14) = t + tau_ref;
    y(16) = t;
  end
end
