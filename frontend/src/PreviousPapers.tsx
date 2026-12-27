import { useState } from 'react';
const parts={A:2,B:3.5,C:5};
const parse=(s:string)=>s.toUpperCase().split(/[,\s]+/).filter(Boolean);
const load=():string[]=>{try{return JSON.parse(localStorage.getItem('pyq')||'[]')}catch{return []}};

export default function PreviousPapers(){
 const [session,setSession]=useState(''),[part,setPart]=useState<'A'|'B'|'C'>('B'),[url,setUrl]=useState(''),
  [mine,setMine]=useState(''),[key,setKey]=useState(''),[result,setResult]=useState(''),[history,setHistory]=useState(load);
 function score(){
  const a=parse(mine),k=parse(key);
  if(!k.length||a.length!==k.length){setResult(`Enter one entry per question in both boxes (yours: ${a.length}, key: ${k.length}). Use - for skipped.`);return;}
  const right=a.filter((x,i)=>x!=='-'&&x===k[i]).length, wrong=a.filter((x,i)=>x!=='-'&&x!==k[i]).length;
  const marks=(right-wrong*.25)*parts[part];
  const line=`${session||'Untitled paper'}, Part ${part}: ${right} right, ${wrong} wrong, ${marks} marks`;
  const next=[line,...history].slice(0,50);
  setResult(line);setHistory(next);
  try{localStorage.setItem('pyq',JSON.stringify(next))}catch{/* storage unavailable */}
 }
 return <section>
  <h2>Previous year question papers</h2>
  <p>Download papers and answer keys from the official sources: <a href="https://csirhrdg.res.in" target="_blank" rel="noreferrer">CSIR HRDG</a> and <a href="https://csirnet.nta.nic.in" target="_blank" rel="noreferrer">NTA CSIR-NET</a>.</p>
  <p><label>Open a downloaded paper (stays on this device) <input type="file" accept="application/pdf" onChange={e=>{const f=e.target.files?.[0];if(f){if(url)URL.revokeObjectURL(url);setUrl(URL.createObjectURL(f));setSession(f.name.replace(/\.pdf$/i,''))}}}/></label></p>
  {url && <><a href={url} target="_blank" rel="noreferrer">Open in a new tab</a><iframe title="Question paper" src={url} style={{width:'100%',height:'70vh'}}/></>}
  <h3>Answer sheet and scoring</h3>
  <p><input placeholder="Session, e.g. June 2024" value={session} onChange={e=>setSession(e.target.value)}/>
  <select value={part} onChange={e=>setPart(e.target.value as 'A'|'B'|'C')}>{Object.entries(parts).map(([p,m])=><option key={p} value={p}>Part {p} (+{m}, −{m/4})</option>)}</select></p>
  <p>Your options in order, e.g. 1,3,-,2<br/><textarea rows={3} value={mine} onChange={e=>setMine(e.target.value)}/></p>
  <p>Official key in the same order<br/><textarea rows={3} value={key} onChange={e=>setKey(e.target.value)}/></p>
  <button className="primary" onClick={score}>Check score</button>
  <p>{result}</p>
  {history.length>0 && <><h3>Past attempts</h3><ul>{history.map((h,i)=><li key={i}>{h}</li>)}</ul></>}
 </section>;
}
