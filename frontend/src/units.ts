type Row=[string,string,string,string,number,string,string];
const L=(r:Row[])=>r.map(([t,theory,steps,q,ans,sol,trap])=>({t,theory,steps:steps.split('|'),q,ans,sol:sol.split('|'),trap}));
export const extraMath=L([
['Vector calculus','The divergence theorem equates outward flux with the volume integral of divergence.','Flux = ∮F·dS|∮F·dS = ∫(∇·F)dV','Flux of F = r through the unit sphere (3 decimals).',12.566,'∇·r = 3|3 × 4π/3 = 4π','Do not use the surface area as the volume.'],
['Second-order ODEs','For y″ + ω²y = 0 the solution is A cos ωx + B sin ωx.','Try y = e^(mx)|m² + ω² = 0 gives m = ±iω|Fix A, B from initial conditions',"y″+4y=0, y(0)=0, y′(0)=2. Find y(π/4).",1,'y = sin 2x|y(π/4) = 1',"y′(0) is ωB, not B."]]);
export const units:Record<string,ReturnType<typeof L>>={
'Classical Mechanics':L([
['Lagrangian mechanics','Motion makes the action ∫L dt stationary, with L = T − V.','L = ½ml²θ̇² + mgl cos θ|Euler–Lagrange: θ̈ + (g/l) sin θ = 0|Small angles: ω² = g/l','Period in s of a 1 m pendulum, g = 9.8 m/s².',2.007,'T = 2π√(l/g)|T = 2.007 s','Valid only for small amplitude.'],
['Central forces','Angular momentum is conserved; inverse-square orbits are conics.','mω²r = GMm/r²|T² = 4π²r³/GM','Circular orbit radius doubles. Period ratio?',2.828,'T ∝ r^(3/2)|2^(3/2) = 2.828','T is not proportional to r.']]),
'Electromagnetic Theory':L([
['Gauss law','Net electric flux equals enclosed charge divided by ε₀.','∮E·dS = q/ε₀|Spherical symmetry: E·4πr² = q/ε₀','E in V/m at 1 m from 1 nC.',8.988,'E = kq/r²|8.988×10⁹ × 10⁻⁹ = 8.988','Convert nC to C.'],
['Waves in dielectrics','Maxwell equations give a wave speed 1/√(με).','Take curl of Faraday law|∇²E = με ∂²E/∂t²|v = c/√(εᵣμᵣ)','Speed for εᵣ = 2.25, μᵣ = 1, in units of 10⁸ m/s.',1.999,'n = 1.5|v = 2.998/1.5','n is √εᵣ, not εᵣ.']]),
'Quantum Mechanics':L([
['Infinite square well','Boundary conditions quantise the energy.','ψ = √(2/L) sin(nπx/L)|Eₙ = n²h²/8mL²','Ground energy in eV of an electron in a 1 nm box.',0.376,'E₁ = h²/8mL²|= 6.02×10⁻²⁰ J = 0.376 eV','n starts at 1.'],
['Harmonic oscillator','Ladder operators give equally spaced levels.','H = ħω(a†a + ½)|Eₙ = (n + ½)ħω','E for n = 2 in units of ħω.',2.5,'2 + ½ = 2.5','Keep the zero-point energy.']]),
'Thermodynamic and Statistical Physics':L([
['Carnot cycle','Two isotherms and two adiabats give the maximum efficiency.','Reversible: Q₁/T₁ = Q₂/T₂|η = 1 − T₂/T₁','Efficiency between 500 K and 300 K.',0.4,'1 − 300/500 = 0.4','Use kelvin.'],
['Two-level system','Boltzmann weights set the level populations.','Z = 1 + e^(−Δ/kT)|p = 1/(e^(Δ/kT)+1)','Excited fraction when Δ = kT.',0.269,'p = 1/(e+1) = 0.269','e⁻¹ alone is not normalised.']]),
'Electronics and Experimental Methods':L([
['Inverting amplifier','An ideal op-amp with negative feedback holds a virtual ground.','No input current|Vin/R = −Vout/Rf','Gain for Rf = 10 kΩ, R = 2 kΩ.',-5,'−Rf/R = −5','Keep the minus sign.'],
['Error propagation','Independent relative errors add in quadrature, weighted by powers.','P = V²/R|(δP/P)² = (2δV/V)² + (δR/R)²','Percent error in P for 1% in V and 2% in R.',2.828,'√(2² + 2²) = 2.828','The power 2 multiplies the V error.']]),
'Atomic and Molecular Physics':L([
['Hydrogen spectrum','Levels are Eₙ = −13.606/n² eV.','ΔE = 13.606(1/n₁² − 1/n₂²)|λ = 1239.84/ΔE nm','Wavelength in nm of 3 → 2 (ignore reduced mass).',656.1,'ΔE = 1.890 eV|λ = 656.1 nm','Use 1/n², not 1/n.'],
['Landé g factor','LS coupling fixes the weak-field Zeeman splitting.','g = 1 + [J(J+1)+S(S+1)−L(L+1)]/[2J(J+1)]','g for ²P₃/₂.',1.333,'L=1, S=½, J=3/2|g = 4/3','Use J(J+1), not J².']]),
'Condensed Matter Physics':L([
['FCC packing','An fcc cell holds four atoms touching along the face diagonal.','4r = √2 a|fraction = 4(4πr³/3)/a³','Packing fraction of fcc.',0.74,'π/(3√2) = 0.740','bcc touches along the body diagonal.'],
['Free electron gas','The Fermi energy depends on electron density.','kF = (3π²n)^(1/3)|E_F = ħ²kF²/2m','n increases 8 times. E_F ratio?',4,'E_F ∝ n^(2/3)|8^(2/3) = 4','The exponent is 2/3 in 3D.']]),
'Nuclear and Particle Physics':L([
['Radioactive decay','Decay is random with a constant probability per unit time.','dN/dt = −λN|N = N₀e^(−λt)|T½ = ln2/λ','Fraction left after 15 d if T½ = 5 d.',0.125,'Three half-lives|(½)³ = 0.125','Decay is not linear.'],
['Nuclear radius','Nuclear density is roughly constant.','Volume ∝ A|R = r₀A^(1/3)','R in fm for A = 64, r₀ = 1.2 fm.',4.8,'64^(1/3) = 4|R = 4.8 fm','Cube root, not square root.']])};
