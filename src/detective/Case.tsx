<<<<<<< HEAD
import {useState} from "react";import {motion} from "framer-motion";import Robot from "./Robot";import Chakli from "../components/Chakli";import Exhibit from "./Exhibit";import Films from "./Films";import Runaway from "../components/Runaway";import {useSession} from "../hooks/useSession";import {opening,exhibits,scans,questions,charges,papa} from "../config/case";import {paper,chime,bang,pop} from "../sfx";
=======
import {useState} from "react";import {motion} from "framer-motion";import Robot from "./Robot";import Exhibit from "./Exhibit";import Films from "./Films";import Runaway from "../components/Runaway";import {useSession} from "../hooks/useSession";import {opening,exhibits,scans,questions,charges,papa} from "../config/case";import {paper,chime,bang,pop} from "../sfx";
>>>>>>> 8ffa19c6f9f5686da9f23b6389d172012858c5b7
export default function Case({done}:{done:()=>void}){
 const [p,setP]=useSession("phase",0),[solved,setSolved]=useSession<number[]>("solved",[]),[open,setOpen]=useState<number|null>(null),[line,setLine]=useState(0),[seen,setSeen]=useState<number[]>([]),[q,setQ]=useState<number|null>(null),[scan,setScan]=useState(false),[found,setFound]=useState(false),[plea,setPlea]=useState(""),[films,setFilms]=useSession("films",false);
 const next=()=>{setP(p+1);setSeen([]);scrollTo(0,0)};
 const back=p>0&&<button className="mt-4 !border-0 text-sm" onClick={()=>setP(p-1)}>Back</button>;
 if(p===1&&open!==null)return <Exhibit key={open} id={open} solved={solved.includes(open)} onSolve={()=>setSolved(s=>s.includes(open)?s:[...s,open])} back={()=>setOpen(null)}/>;
 if(p===2&&!films)return <Films done={()=>{setFilms(true);scrollTo(0,0)}}/>;
 return <motion.section key={p} initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.45}} className={`card text-center ${p===6?"gold":""}`}>
 {p===0&&<><p className="text-sm tracking-wide text-[#82CFC3]">Confidential investigation, case no. 2027-001</p><h1>The Case of Siiya 🔎</h1><p>An unusual investigation into the suspicious case of Harshad's heart.</p><p className="text-sm my-2">Subject: Harshad Lokare. Status: Unresolved.</p>
  <Robot say={opening[line]} mood={line?"suspicious":"idle"}/>{line<2?<button onClick={()=>setLine(line+1)}>Tell me more</button>:<><button id="yes" className="main" onClick={()=>{paper();next()}}>Accept the case 🔎</button><Runaway/></>}</>}
<<<<<<< HEAD
 {p===1&&<><h2>Investigation dashboard</h2><p className="text-sm">Evidence collected: {solved.length} of 5</p><progress className="w-full mb-3" value={solved.length} max={5}/>
  <Robot say={solved.length===5?"All exhibits secured. Excellent work, Madam!":"Current mission: open the next exhibit."} mood={solved.length===5?"party":"idle"}/>
  <div className="grid sm:grid-cols-2 gap-3 text-left">{exhibits.map(([e,t],i)=>{const got=solved.includes(i),can=got||i===0||solved.includes(i-1);return <button key={t} disabled={!can} onClick={()=>setOpen(i)} className={`!rounded-xl !text-left py-3 ${got?"!border-[#82CFC3] bg-[#82CFC3]/10":""}`}><span className="text-2xl mr-2">{got?(e||<Chakli/>):can?"📁":"🔒"}</span>Exhibit {"ABCDE"[i]}: {t}<small className="block">{got?"Evidence collected ✓":can?"Ready to investigate":"Locked"}</small></button>})}</div>
  <button className={`mt-4 ${solved.length===5?"main":""}`} onClick={next}>{solved.length===5?"Analyse our similarities":"Skip the evidence"}</button></>}
=======
 {p===1&&<><h2>Investigation dashboard</h2><p className="text-sm">Evidence collected: {solved.length} of 4</p><progress className="w-full mb-3" value={solved.length} max={4}/>
  <Robot say={solved.length===4?"All exhibits secured. Excellent work, Madam!":"Current mission: open the next exhibit."} mood={solved.length===4?"party":"idle"}/>
  <div className="grid sm:grid-cols-2 gap-3 text-left">{exhibits.map(([e,t],i)=>{const got=solved.includes(i),can=got||i===0||solved.includes(i-1);return <button key={t} disabled={!can} onClick={()=>setOpen(i)} className={`!rounded-xl !text-left py-3 ${got?"!border-[#82CFC3] bg-[#82CFC3]/10":""}`}><span className="text-2xl mr-2">{can?e:"🔒"}</span>Exhibit {"ABCD"[i]}: {t}<small className="block">{got?"Evidence collected ✓":can?"Ready to investigate":"Locked"}</small></button>})}</div>
  <button className={`mt-4 ${solved.length===4?"main":""}`} onClick={next}>{solved.length===4?"Analyse our similarities":"Skip the evidence"}</button></>}
>>>>>>> 8ffa19c6f9f5686da9f23b6389d172012858c5b7
 {p===2&&<><Robot say={seen.length===3?"Compatibility anomalies detected. An arranged marriage that feels like it arranged itself.":"Activate each scanner, Madam."} mood={seen.length===3?"shocked":"scan"}/>
  <div className="grid gap-3">{scans.map(([t,r],i)=><button key={t} className="relative overflow-hidden !rounded-xl py-3" onClick={()=>{pop();if(!seen.includes(i))setSeen([...seen,i])}}><b>{t}</b>{seen.includes(i)&&<><motion.i aria-hidden className="absolute inset-y-0 w-1 bg-[#82CFC3]" initial={{left:"0%"}} animate={{left:"100%",opacity:0}} transition={{duration:1}}/><small className="block">{r}</small></>}</button>)}</div>
  <button className="main mt-4" onClick={next}>Interrogate the suspect</button></>}
 {p===3&&<div className="rounded-2xl bg-black/50 p-3 shadow-[inset_0_60px_60px_-40px_#E9C98E55]"><h2>Interrogation room</h2><Robot say={q===null?"The suspect is now available for questioning.":seen.length>4?"Suspect has requested legal representation. I recommend ignoring it.":"Noted. Suspect is still smiling."} mood="suspicious"/>
  {q!==null&&<motion.p key={q} initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} className="hand panel mb-3">🧑‍💻 “{questions[q][1]}”</motion.p>}
  <div className="grid gap-2">{questions.map(([t],i)=><button key={t} className={q===i?"main":""} onClick={()=>{pop();setQ(i);if(!seen.includes(i))setSeen([...seen,i])}}>{t}</button>)}</div><button className="main mt-4" onClick={next}>Examine the final file</button></div>}
 {p===4&&<><Robot say={found?"The suspect is completely, genuinely and hopelessly in love with you.":"One final piece of evidence. Ordinary logic cannot analyse it."} mood={found?"shocked":"serious"}/>
  <div className="relative panel overflow-hidden text-5xl py-8">{found?"❤️":"🔐"}{scan&&!found&&<motion.i aria-hidden className="absolute inset-x-0 h-1 bg-[#82CFC3] shadow-[0_0_20px_#82CFC3]" initial={{top:"0%"}} animate={{top:["0%","100%","0%","100%"]}} transition={{duration:2.6}} onAnimationComplete={()=>{setFound(true);chime()}}/>}</div>
  {found?<><h2 className="mt-3">The real reason behind this investigation</h2><button className="main" onClick={next}>Go to court</button></>:<button className="main mt-4" disabled={scan} onClick={()=>{setScan(true);pop()}}>Scan final evidence</button>}</>}
 {p===5&&<><h1>The Court of Love</h1><ol className="list-decimal list-inside text-left panel my-3">{charges.map(c=><li key={c}>{c}</li>)}</ol>
  {!plea?<><p>Your verdict, Your Honour?</p><div className="flex justify-center gap-3 mt-3">{["GUILTY","NOT GUILTY"].map(v=><button key={v} onClick={()=>{setPlea(v);bang()}}>{v}</button>)}</div></>:<>
  <motion.div aria-hidden className="text-6xl origin-bottom-right" animate={{rotate:[-50,20,-25,15,0]}}>🔨</motion.div><p>{plea==="GUILTY"?"Judge Siiya agrees. Sharp as a CA.":"Objection overruled! The evidence is too sweet."}</p>
  <motion.div initial={{scale:3,opacity:0}} animate={{scale:1,opacity:1,rotate:-4}} className="stamp my-3">Guilty of loving Sakshi</motion.div><p><b>Sentence: lifetime commitment to making you smile.</b><br/>No appeal. No cancellation. Lifetime validity.</p>
  {Array.from({length:18},(_,i)=><motion.i key={i} aria-hidden className="absolute top-0 size-2 bg-[#E9C98E]" style={{left:i*5.5+"%"}} animate={{y:400,rotate:360,opacity:0}} transition={{duration:2,delay:i%4*.15}}/>)}
  <button className="main mt-4" onClick={next}>Close the case</button></>}</>}
 {p===6&&<><Robot say="I have completed the investigation. But one thing I cannot calculate: how much this person wants to be there for you." mood="serious"/><motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1,duration:2}} className="hand">{papa}</motion.p><button className="main mt-5" onClick={done}>Continue our little journey</button></>}
 {back}</motion.section>;
}
