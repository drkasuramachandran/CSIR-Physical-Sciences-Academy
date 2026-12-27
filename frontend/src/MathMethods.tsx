import { useState } from 'react';
import Lectures from './Lectures';
import { units, extraMath } from './units';
const M='Mathematical Methods of Physics';
import { partc } from './partc';
import { bank, hints, Num } from './bank';

const math = [
 { t:'Eigenvalues and Cayley–Hamilton', theory:'Av = λv has non-zero solutions only if det(A − λI) = 0. Every square matrix satisfies its own characteristic equation.',
   steps:['For 2×2: det(A − λI) = λ² − (tr A)λ + det A','Cayley–Hamilton: A² − (tr A)A + (det A)I = 0','If det A ≠ 0: A⁻¹ = [(tr A)I − A] / det A'],
   q:'A = [[2,1],[1,2]]. Find tr(A³).', ans:28, sol:['λ² − 4λ + 3 = 0, so λ = 1, 3','tr(A³) = Σλ³ = 1 + 27 = 28'], trap:'(tr A)³ = 64 is not tr(A³).' },
 { t:'Fourier series', theory:'A piecewise-smooth 2π-periodic function expands in sines and cosines. At a jump the series gives the midpoint.',
   steps:['bₙ = (1/π)∫ f(x) sin nx dx over one period','Square wave f = sgn x: bₙ = 2(1 − cos nπ)/(nπ)','So f = (4/π) Σ sin(nx)/n for odd n'],
   q:'Using Parseval on the square wave, find Σ 1/n² over odd n (3 decimals).', ans:1.234, sol:['(1/π)∫f² dx = 2 = Σbₙ² = (16/π²)Σ1/n²','Σ = π²/8 ≈ 1.234'], trap:'Even harmonics vanish.' },
 { t:'Residue theorem', theory:'For a closed anticlockwise contour, ∮f dz = 2πi × (sum of enclosed residues).',
   steps:['Laurent series: f = Σaₙ(z − z₀)ⁿ, residue = a₋₁','Only (z − z₀)⁻¹ has a non-zero loop integral, 2πi','Pole of order m: a₋₁ = lim d^(m−1)/dz^(m−1)[(z−z₀)^m f]/(m−1)!'],
   q:'Evaluate ∫ dx/(x²+1)² from −∞ to ∞ (3 decimals).', ans:1.571, sol:['Close in the upper half plane; double pole at z = i','Residue = d/dz (z+i)⁻² at i = 1/(4i)','Integral = 2πi/(4i) = π/2 ≈ 1.571'], trap:'z = −i lies outside the contour.' },
 { t:'Poisson distribution', theory:'P(k) = e^(−λ) λ^k / k! describes counts of rare independent events. Mean and variance both equal λ.',
   steps:['Start from binomial C(n,k)p^k(1−p)^(n−k)','Let n → ∞ with np = λ fixed','C(n,k)/n^k → 1/k! and (1−λ/n)^n → e^(−λ)'],
   q:'For λ = 3, find P(k ≥ 2) (3 decimals).', ans:0.801, sol:['P(0)+P(1) = e⁻³(1+3) = 0.199','P(k≥2) = 1 − 0.199 = 0.801'], trap:'Do not omit P(0).' },
];

function Line({ pts }: { pts:[number,number][] }) {
  return <polyline fill="none" stroke="var(--accent)" strokeWidth="2" points={pts.map(p=>p.join(',')).join(' ')}/>;
}

function Lab() {
  const [n,setN]=useState(5), [a,setA]=useState(2), [b,setB]=useState(1);
  const wave:[number,number][] = Array.from({length:401},(_,i)=>{
    const x=-Math.PI+i*Math.PI/200; let y=0;
    for(let k=1;k<=n;k+=2) y+=4/Math.PI*Math.sin(k*x)/k;
    return [i, 80-50*y];
  });
  const circle:[number,number][] = Array.from({length:101},(_,i)=>{
    const t=i*Math.PI/50, x=Math.cos(t), y=Math.sin(t);
    return [100+22*(a*x+b*y), 100-22*(b*x+a*y)];
  });
  return <>
    <h3>Fourier synthesis: harmonics up to n = {n}</h3>
    <input type="range" min="1" max="99" step="2" value={n} onChange={e=>setN(+e.target.value)}/>
    <svg viewBox="0 0 400 160" width="100%"><Line pts={wave}/></svg>
    <p>The overshoot at each jump narrows but does not vanish (Gibbs phenomenon).</p>
    <h3>Unit circle under M = [[{a},{b}],[{b},{a}]]</h3>
    <label>a <input type="range" min="-2" max="2" step="0.5" value={a} onChange={e=>setA(+e.target.value)}/></label>
    <label> b <input type="range" min="-2" max="2" step="0.5" value={b} onChange={e=>setB(+e.target.value)}/></label>
    <svg viewBox="0 0 200 200" width="260"><Line pts={circle}/></svg>
    <p>Eigenvalues: {a+b} along (1,1) and {a-b} along (1,−1).</p>
  </>;
}

const sims:[string,(x:number,p:number)=>number][]=[
 ['Particle in a box |ψ|², level p',(x,p)=>Math.sin(p*Math.PI*x)**2],
 ['Fermi–Dirac occupation, temperature p',(x,p)=>1/(Math.exp((x-.5)*40/p)+1)],
 ['Decay, p half-lives across the axis',(x,p)=>2**(-x*p)]];
function Sim({name,f}:{name:string,f:(x:number,p:number)=>number}){
 const [p,setP]=useState(2);
 return <><h3>{name}: p = {p}</h3><input type="range" min="1" max="8" value={p} onChange={e=>setP(+e.target.value)}/>
  <svg viewBox="0 0 400 110" width="100%"><Line pts={Array.from({length:201},(_,i)=>[i*2,105-100*f(i/200,p)])}/></svg></>;
}

export default function Modules(){
 const [u,setU]=useState(M);
 return <><select value={u} onChange={e=>setU(e.target.value)}>{[M,...Object.keys(units)].map(x=><option key={x}>{x}</option>)}</select>
  <Unit key={u} name={u} lessons={u===M?[...math,...extraMath]:units[u]}/></>;
}

const order=[...math,...extraMath,...Object.values(units).flat()].map(l=>l.q);
function Unit({name,lessons}:{name:string,lessons:typeof math}) {
  const [tab,setTab]=useState('Lessons'), [val,setVal]=useState<string[]>([]), [done,setDone]=useState(false);
  const result = lessons.map((l,i)=>!val[i]?.trim()?0:Math.abs(Number(val[i])-l.ans)<=Math.max(.002,.002*Math.abs(l.ans))?1:-1);
  return <section>
    <h2>{name}</h2>
    <div>{['Lessons','Numerical Studio','Part C','Virtual Lab','Unit Test'].map(x=>
      <button key={x} className={tab===x?'primary':'secondary'} onClick={()=>setTab(x)}>{x}</button>)}</div>
    {tab==='Lessons' && lessons.map(l=><article key={l.t}><h3>{l.t}</h3><p>{l.theory}</p>
      <details><summary>Derivation</summary><ol>{l.steps.map(s=><li key={s}>{s}</li>)}</ol></details></article>)}
    {tab==='Numerical Studio' && <>
      {lessons.map(l=><Num key={l.q} q={l.q} ans={l.ans} hint={hints[order.indexOf(l.q)]} sol={l.sol.join('; ')+'. Common mistake: '+l.trap}/>)}
      {bank[name].map(([q,ans,hint,sol])=><Num key={q} q={q} ans={ans} hint={hint} sol={sol}/>)}
    </>}
    {tab==='Part C' && partc[name].map(([q,ans,hint,steps])=><Num key={q} q={q} ans={ans} hint={hint} sol={steps.split('|').map((x,i)=>`Step ${i+1}. ${x}`).join('\n')}/>)}
    {tab==='Lessons' && <Lectures unit={name}/>}
    {tab==='Virtual Lab' && <>{name===M && <Lab/>}{sims.map(([n,f])=><Sim key={n} name={n} f={f}/>)}</>}
    {tab==='Unit Test' && <>
      <p>Numerical answers, tolerance ±0.2% (at least ±0.002). Practice scoring: +5 correct, 0 wrong.</p>
      {lessons.map((l,i)=><p key={l.t}>{l.q}<br/><input inputMode="decimal" value={val[i]||''} disabled={done}
        onChange={e=>{const v=[...val];v[i]=e.target.value;setVal(v)}}/>
        {done && <b> {result[i]===1?'Correct':`Answer: ${l.ans}. Revise ${l.t}`}</b>}</p>)}
      <button className="primary" onClick={()=>{if(done)setVal([]);setDone(!done)}}>{done?'Retake':'Submit'}</button>
      {done && <p>Score: {result.filter(r=>r===1).length*5} / {lessons.length*5}</p>}
    </>}
  </section>;
}
