import { useState } from 'react';
const O='https://ocw.mit.edu/courses/';
// unit | topic | title | platform | instructor | type | url
type R=string[];
const base:R[]=[
['Mathematical Methods','Mathematical physics','Selected Topics in Mathematical Physics','NPTEL, IIT Madras','V. Balakrishnan','Course','https://nptel.ac.in/courses/115106086/'],
['Classical Mechanics','Lagrangian and Hamiltonian mechanics','8.09 Classical Mechanics III: notes','MIT OCW','','Notes',O+'physics/8-09-classical-mechanics-iii-fall-2014/lecture-notes/MIT8_09F14_Chapter_1.pdf'],
['Classical Mechanics','Classical mechanics','The Theoretical Minimum','Stanford Continuing Studies','Leonard Susskind','Video courses','https://theoreticalminimum.com/courses'],
['Electromagnetic Theory','Electrodynamics and relativity','8.07 Electromagnetism II (2005, archived)','MIT OCW','Edmund Bertschinger','Course materials','https://dspace.mit.edu/bitstream/handle/1721.1/90373/8-07-fall-2005/contents/index.htm'],
['Quantum Mechanics','Wave mechanics','8.04 Quantum Physics I','MIT OCW','','Video lectures',O+'physics/8-04-quantum-physics-i-spring-2016/video-lectures/'],
['Quantum Mechanics','Introductory physics including quantum','Yale physics courses','Open Yale Courses','','Course list','https://oyc.yale.edu/physics'],
['Thermodynamic and Statistical','Classical and quantum statistics','8.333 Statistical Mechanics I','MIT OCW','Mehran Kardar','Videos, notes, problem sets',O+'8-333-statistical-mechanics-i-statistical-mechanics-of-particles-fall-2013/'],
['Atomic and Molecular','Atomic and molecular physics','Atomic and Molecular Physics','NPTEL, IIT Kharagpur','Amal Kumar Das','Course (preview page)','https://onlinecourses.nptel.ac.in/noc25_ph04/preview'],
['Condensed Matter','Crystals and solids','Condensed Matter Physics','NPTEL, IIT Madras','G. Rangarajan','Video course','https://nptel.ac.in/courses/115106061'],
['Nuclear and Particle','Nuclear physics','22.02 Introduction to Applied Nuclear Physics','MIT OCW','Paola Cappellaro','Notes and problem sets',O+'22-02-introduction-to-applied-nuclear-physics-spring-2012/resources/'],
['Nuclear and Particle','Particle physics and field theory','Lectures on Theoretical Physics','University of Cambridge','David Tong','Lecture notes','https://www.damtp.cam.ac.uk/user/tong/teaching.html'],
['Electronics and Experimental','Experimental methods','NPTEL list (find Experimental Physics I)','NPTEL, IIT Kharagpur','Amal Kumar Das','Course list','https://nptel.ac.in/courses?discipline=115%2C104']];
const get=(k:string):any[]=>{try{return JSON.parse(localStorage.getItem(k)||'[]')}catch{return []}};
const put=(k:string,v:unknown)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{/* unavailable */}};

export default function Lectures({unit}:{unit?:string}){
 const [sel,setSel]=useState('All'),[marks,setMarks]=useState<string[]>(()=>get('lecMarks')),[added,setAdded]=useState<R[]>(()=>get('lecAdded')),[title,setTitle]=useState(''),[url,setUrl]=useState('');
 const all=[...base,...added], names=[...new Set(base.map(r=>r[0]))];
 const list=all.filter(r=>unit?unit.startsWith(r[0]):sel==='All'||(sel==='Bookmarks'?marks.includes(r[6]):r[0]===sel));
 const mark=(u:string)=>{const n=marks.includes(u)?marks.filter(x=>x!==u):[...marks,u];setMarks(n);put('lecMarks',n)};
 return <section><h3>Recommended lectures and external resources</h3>
  {!unit && <select value={sel} onChange={e=>setSel(e.target.value)}>{['All','Bookmarks',...names].map(n=><option key={n}>{n}</option>)}</select>}
  {list.map(([u,topic,t,platform,who,type,link])=><article key={link}>
   <h4><a href={link} target="_blank" rel="noreferrer">{t}</a></h4>
   <p>{platform}{who&&`, ${who}`}<br/>{u}: {topic}<br/>{type}. English. Duration not listed. Check access terms on the site.</p>
   <button className="secondary" onClick={()=>mark(link)}>{marks.includes(link)?'Remove bookmark':'Bookmark'}</button></article>)}
  {!unit && sel!=='All' && sel!=='Bookmarks' && <p><input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)}/><input placeholder="https://…" value={url} onChange={e=>setUrl(e.target.value)}/>
   <button className="secondary" onClick={()=>{if(!title||!url.startsWith('https://')||all.some(r=>r[6]===url))return;const n=[...added,[sel,'Added link',title,new URL(url).hostname,'','Link',url]];setAdded(n);put('lecAdded',n);setTitle('');setUrl('')}}>Add link (this browser only)</button></p>}
 </section>;
}
