// [question, answer, hint, steps separated by |]
export const partc:Record<string,[string,number,string,string][]>={
'Mathematical Methods of Physics':[
['∫₀^∞ x²/(x⁴+1) dx',1.111,'Close in the upper half plane.','The integrand is even, so the answer is half the integral over the real line|Poles enclosed: z = e^(iπ/4), e^(3iπ/4); the arc vanishes|Simple-pole residue: z²/4z³ = 1/4z|Sum = (e^(−iπ/4)+e^(−3iπ/4))/4 = −i√2/4|Half of 2πi × sum = π/(2√2) = 1.111'],
['∫₀^2π dθ/(5+4cos θ)',2.094,'Put z = e^(iθ).','cos θ = (z+1/z)/2 and dθ = dz/iz|Integral = ∮ dz / [i(2z²+5z+2)]|Roots: z = −½ (inside), −2 (outside)|Residue of 1/(2z²+5z+2) at −½ is 1/(4z+5) = 1/3|Result = (1/i)(2πi)(1/3) = 2π/3']],
'Classical Mechanics':[
['Bead on a hoop rotating at ω = 4 rad/s, with g/(ω²R) = ½. Small-oscillation frequency (rad/s) about the tilted equilibrium?',3.464,'Expand the effective potential.','U/mR² = −(g/R)cos θ − ½ω² sin²θ|U′ = 0 gives cos θ₀ = g/(ω²R) = ½|At θ₀, U″/mR² = ω² sin²θ₀|Ω = ω sin θ₀ = 4 × 0.866 = 3.464'],
['For V = kr⁴, ratio of radial to orbital frequency for a nearly circular orbit.',2.449,'Use the effective potential.','V_eff = L²/2mr² + krⁿ|Circular orbit: L²/mr³ = nkr^(n−1)|V_eff″ = (n+2)L²/mr⁴|So ω_r² = (n+2)ω₀²|For n = 4 the ratio is √6 = 2.449']],
'Electromagnetic Theory':[
['Air-filled waveguide, wide side 3 cm, TE₁₀ at 6 GHz. Phase velocity divided by c?',1.807,'Find the cut-off first.','f_c = c/2a = 4.997 GHz|k_z = (ω/c)√(1−(f_c/f)²)|v_p/c = 1/√(1−0.6936)|= 1.807'],
['Perpendicular fields E = 0.6cB, B = 5 T. Magnetic field (T) in the frame where E vanishes?',4,'B² − E²/c² is invariant.','E·B = 0 and E < cB, so such a frame exists|B′² = B² − E²/c²|B′² = 25(1−0.36) = 16|B′ = 4 T']],
'Quantum Mechanics':[
['Infinite well, perturbation V₀ on 0 < x < L/4. First-order ground-state shift in units of V₀?',0.0908,'Integrate |ψ₁|².','E¹ = ⟨ψ₁|V|ψ₁⟩|= V₀ (2/L)∫₀^(L/4) sin²(πx/L) dx|= V₀ [x/L − sin(2πx/L)/2π] from 0 to L/4|= V₀ (¼ − 1/2π) = 0.0908 V₀'],
['H = [[0,3],[3,8]]. Exact ground energy minus its second-order estimate (coupling as perturbation)?',0.125,'Solve both ways.','Exact: λ² − 8λ − 9 = 0, so ground = −1|Unperturbed levels are 0 and 8; first-order shift is zero|Second order: 3²/(0−8) = −1.125|Difference: −1 − (−1.125) = 0.125']],
'Thermodynamic and Statistical Physics':[
['Two identical bosons in levels 0, ε, 2ε at kT = ε. Probability of the ground state?',0.586,'List the six states.','Total energies in ε: 0,1,2,2,3,4|Z = 1+e⁻¹+2e⁻²+e⁻³+e⁻⁴|Z = 1.7067|P = 1/Z = 0.586'],
['1D Ising chain, zero field, J/kT = 1. Mean energy per bond in units of J?',-0.762,'Bonds are independent.','Set τᵢ = sᵢsᵢ₊₁ = ±1 (open chain)|Z_bond = 2 cosh βJ|⟨E⟩ = −∂ ln Z/∂β = −J tanh βJ|= −0.762 J']],
'Electronics and Experimental Methods':[
['Schmitt trigger: ±10 V saturation, feedback divider 1 kΩ (to ground) and 9 kΩ. Hysteresis width (V)?',2,'Find both thresholds.','Feedback fraction β = 1/(1+9) = 0.1|Upper threshold = +1 V|Lower threshold = −1 V|Width = 2 V'],
['Least-squares slope for (0,1), (1,3), (2,4).',1.5,'Subtract the means.','x̄ = 1, ȳ = 8/3|Σ(x−x̄)(y−ȳ) = 3|Σ(x−x̄)² = 2|Slope = 1.5']],
'Atomic and Molecular Physics':[
['CO with B = 1.93 cm⁻¹ at 300 K (kT/hc = 208.5 cm⁻¹). Most populated J?',7,'Include degeneracy 2J+1.','N_J ∝ (2J+1) exp[−hcBJ(J+1)/kT]|Set dN_J/dJ = 0|J = √(kT/2hcB) − ½|= 7.35 − 0.5 = 6.85, so J = 7'],
['Number of lines in the weak-field Zeeman pattern of ²P₃/₂ → ²S₁/₂.',6,'Apply ΔM = 0, ±1.','Upper g = 4/3 with four M states; lower g = 2 with two|From M′ = +½: M = 3/2, ½, −½|From M′ = −½: M = ½, −½, −3/2|The g values differ, so all 6 lines are distinct']],
'Condensed Matter Physics':[
['Tight-binding chain E = −2t cos ka, t = 1 eV, a = 0.3 nm. m*/mₑ at band bottom (ħ²/mₑ = 0.0762 eV nm²)?',0.423,'Use band curvature.','d²E/dk² at k = 0 is 2ta²|m* = ħ²/(2ta²)|m*/mₑ = 0.0762/(2×0.09)|= 0.423'],
['Josephson frequency (MHz) for 1 μV across a junction.',483.6,'The carriers are pairs.','Phase: dφ/dt = 2eV/ħ|f = 2eV/h|2e/h = 483.6 THz/V|At 1 μV, f = 483.6 MHz']],
'Nuclear and Particle Physics':[
['Threshold lab kinetic energy (MeV) for pp → ppπ⁰ (m_p = 938.3, m_π = 135).',279.7,'Use the invariant s.','At threshold √s = 2m_p + m_π|Fixed target: s = 4m_p² + 2m_pT|T = 2m_π + m_π²/2m_p|= 270 + 9.7 = 279.7'],
['Parent half-life 2 h, daughter 1 h, no daughter at start. Time (h) of maximum daughter number?',2,'Use the Bateman solution.','N₂ ∝ e^(−λ₁t) − e^(−λ₂t)|dN₂/dt = 0 gives t = ln(λ₂/λ₁)/(λ₂−λ₁)|λ₂ = 2λ₁ = ln 2 per hour|t = ln 2/(ln 2/2) = 2 h']]};
