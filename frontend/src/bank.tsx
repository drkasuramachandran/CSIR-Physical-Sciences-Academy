import { useState } from 'react';
// [question, answer, hint, solution]
type N=[string,number,string,string];
export const bank:Record<string,N[]>={
'Mathematical Methods of Physics':[
['Largest eigenvalue of [[3,1],[2,4]].',5,'Use trace and determinant.','λ² − 7λ + 10 = 0, so λ = 2, 5.'],
['Magnitude of ∮ e^z/z dz on the unit circle.',6.283,'Find the residue at 0.','Residue = 1, so |2πi| = 6.283.']],
'Classical Mechanics':[
['A solid cylinder rolls from rest down a height of 1 m (g = 9.8). Speed in m/s?',3.615,'Include rotational energy.','mgh = ¾mv², v = √(4gh/3) = 3.615.'],
['Two 2 kg masses joined by a spring, k = 100 N/m. Angular frequency in rad/s?',10,'Use the reduced mass.','μ = 1 kg, ω = √(k/μ) = 10.']],
'Electromagnetic Theory':[
['Energy in J stored in 2 μF at 100 V.',0.01,'U depends on V².','U = ½CV² = 0.01 J.'],
['Force per metre between parallel wires, 1 A each, 1 m apart, in 10⁻⁷ N/m.',2,'Field of one wire acts on the other.','F/L = μ₀I²/2πd = 2×10⁻⁷.'],
['Brewster angle in degrees, air to glass n = 1.5.',56.31,'Reflected and refracted rays are perpendicular.','θ = arctan 1.5 = 56.31°.']],
'Quantum Mechanics':[
['de Broglie wavelength in nm of an electron accelerated through 100 V.',0.123,'p = √(2meV).','λ ≈ 1.226/√V nm = 0.123.'],
['Oscillator state (|0⟩ + √3|1⟩)/2. ⟨E⟩ in ħω?',1.25,'Weight by squared coefficients.','¼(0.5) + ¾(1.5) = 1.25.']],
'Thermodynamic and Statistical Physics':[
['Entropy change in J/K: 1 mol ideal gas doubles its volume isothermally.',5.763,'ΔS = nR ln(V₂/V₁).','8.314 × ln 2 = 5.763.'],
['rms speed in m/s of N₂ (28 g/mol) at 300 K.',517,'Use molar mass in kg.','√(3RT/M) = 517.']],
'Electronics and Experimental Methods':[
['Cut-off frequency in Hz of an RC low-pass, 1 kΩ and 1 μF.',159.15,'Set ωRC = 1.','f = 1/(2πRC) = 159.15.'],
['Resolution in mV of a 10-bit ADC with 5.12 V range.',5,'Count the levels.','5.12 V / 1024 = 5 mV.'],
['Percent statistical error for 10000 counts.',1,'Poisson: σ = √N.','100/√10000 = 1%.']],
'Atomic and Molecular Physics':[
['μ_B B/h in GHz for B = 1 T.',14,'μ_B = 9.274×10⁻²⁴ J/T.','μ_B B/h = 14.00 GHz.'],
['Rigid rotor line J = 0→1 is at 115 GHz. J = 1→2 in GHz?',230,'ν = 2B(J+1).','Twice the first line: 230.']],
'Condensed Matter Physics':[
['First-order Bragg angle in degrees: d = 0.2 nm, λ = 0.1 nm.',14.48,'2d sin θ = nλ.','sin θ = 0.25, θ = 14.48°.'],
['|Hall coefficient| in 10⁻¹⁰ m³/C for n = 10²⁸ m⁻³.',6.242,'One carrier type.','R = 1/ne = 6.242×10⁻¹⁰.']],
'Nuclear and Particle Physics':[
['Deuteron binding energy in MeV (H 1.007825, n 1.008665, D 2.014102 u).',2.224,'Find the mass defect.','0.002388 u × 931.494 = 2.224.'],
['Activity in Bq: N = 10⁶, half-life 693 s.',1000,'A = λN.','λ = ln2/693 ≈ 0.001 s⁻¹, A ≈ 1000.']]};

export const hints=['Use tr(Aⁿ) = Σλⁿ.','Average f² over one period.','The pole at i is double.','Use the complement.','Apply the divergence theorem.','The solution is a pure sine.','Small-angle pendulum.','Balance gravity and centripetal force.','Use spherical symmetry.','Find the refractive index.','Use the n = 1 level.','Do not drop the zero-point term.','Use the temperature ratio.','Normalise the Boltzmann weights.','Virtual ground.','Add in quadrature.','Find ΔE first.','Identify L, S and J.','Atoms touch on the face diagonal.','Power law in n.','Count half-lives.','R scales as A^(1/3).'];

export function Num({q,ans,hint,sol}:{q:string,ans:number,hint:string,sol:string}){
 const [v,setV]=useState(''),[h,setH]=useState(false),[a,setA]=useState(false);
 const ok=Math.abs(Number(v)-ans)<=Math.max(.002,.002*Math.abs(ans));
 return <article><h3>{q}</h3>
  <input inputMode="decimal" placeholder="Your answer" value={v} onChange={e=>setV(e.target.value)}/>
  {v.trim() && <b> {ok?'Correct':'Not yet'}</b>}
  <div><button className="secondary" onClick={()=>setH(!h)}>Hint</button><button className="secondary" onClick={()=>setA(!a)}>Answer and solution</button></div>
  {h && <p>Hint: {hint}</p>}{a && <p style={{whiteSpace:'pre-line',lineHeight:1.8}}>Answer: {ans}{'\n'}{sol}</p>}
 </article>;
}
