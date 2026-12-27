import { useState } from 'react';
// [unit, title, exact file name on your PC]
const items:[string,string,string][]=[
['Quantum Mechanics','Quantum Mechanics notes','1.Quantum Mechanics.pdf'],
['Electromagnetic Theory','Electrodynamics notes','2.Electrodynamics.pdf'],
['Mathematical Methods','Mathematical Physics notes','3.Mathematical Physics.pdf'],
['Classical Mechanics','Classical Mechanics notes','4.Classical Mechanics.pdf'],
['Condensed Matter','Solid State Physics notes','5.solid-state-physics_compressed.pdf'],
['Thermodynamics and Statistical','Thermodynamics and Statistical notes','6.Thermodynamics and Statistical.pdf'],
['Electronics and Experimental','Electronics notes','7.electronics_compressed.pdf'],
['Nuclear and Particle','Nuclear and Particle Physics notes','8.Nuclear _ Particle Physics.pdf'],
['Atomic and Molecular','Atomic and Molecular Physics notes','9.Atomic _ Molecular Physics.pdf'],
['Mathematical Methods','Fundamental Math and Physics for Scientists and Engineers','Fundamental Math and Physics for Scientists and Engineers-book39.pdf'],
['Mathematical Methods','Mathematics for Physicists','mathematics for physicists.pdf'],
['Electromagnetic Theory','Jackson, Classical Electrodynamics, 3rd edition','Jackson - Classical Electrodynamics 3rd edition.pdf'],
['Electromagnetic Theory','Jackson (second copy)','Jackson-ClassicalElectrodynamics-1.pdf'],
['Electromagnetic Theory','Jackson (third copy)','Jackson-ClassicalElectrodynamics.pdf'],
['General and problem books','A Guide to Physics Problems, Part 1','A Guide to Physics Problems, Part 1 - Mechanics, Relativity, and Electrodynamics.pdf'],
['General and problem books','A Guide to Physics Problems, Part 2','A Guide to Physics Problems Part 2.pdf'],
['General and problem books','The Feynman Lectures on Physics','20. Feynman et al. - The Feynman Lectures on Physics Volumes 1 - 3 (1963).pdf'],
['General and problem books','Cambridge Handbook of Physics Formulas','The_Cambridge_Handbook_of_Physics_Formulas.pdf'],
['Extra reading','Cosmology','cosmology.pdf'],
['Extra reading',"Gravity Kills Schrödinger's Cat",'Gravity_Kills_Schrodingers_Cat.pdf']];

export default function Resources(){
 const [files,setFiles]=useState<Record<string,string>>({}),[unit,setUnit]=useState('All');
 return <section><h2>Resources</h2>
  <p>Select the PDFs from your own folder to open them here. They stay on your device.</p>
  <input type="file" multiple accept="application/pdf" onChange={e=>setFiles(Object.fromEntries(Array.from(e.target.files||[]).map(f=>[f.name,URL.createObjectURL(f)])))}/>
  <p><select value={unit} onChange={e=>setUnit(e.target.value)}>{['All',...new Set(items.map(i=>i[0]))].map(u=><option key={u}>{u}</option>)}</select></p>
  <ul>{items.filter(i=>unit==='All'||i[0]===unit).map(([u,t,f])=><li key={f}>{t} <small>({u})</small> {files[f]?<a href={files[f]} target="_blank" rel="noreferrer">Open</a>:<small>not selected</small>}</li>)}</ul>
  <p><a href="https://www.feynmanlectures.caltech.edu" target="_blank" rel="noreferrer">Feynman Lectures, free official online edition</a></p>
 </section>;
}
