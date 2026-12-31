import {useEffect,useState} from "react";import {motion} from "framer-motion";import {hearts} from "../config/content";
type P={done:()=>void};
export function Hearts({done}:P){
 const [on,setOn]=useState(false),[t,setT]=useState(30),[score,setScore]=useState(0),[list,setList]=useState<{id:number,x:number}[]>([]),[msg,setMsg]=useState("");
 const won=score>=10,live=on&&!won&&t>0;
 useEffect(()=>{if(!live)return;const a=setInterval(()=>setT(v=>v-1),1000),b=setInterval(()=>setList(l=>[...l.slice(-7),{id:Date.now(),x:Math.random()*82}]),750);return()=>{clearInterval(a);clearInterval(b)}},[live]);
 const start=()=>{setOn(true);setT(30);setScore(0);setList([]);setMsg("")};
 return <section className="card text-center"><h2>Siiya, Catch My Hearts 💗</h2><p>Harshad is throwing his hearts your way. Catch 10 before time runs out; each one has a message for you.</p>
 <p>{t}s left, {score}/10</p><progress className="w-full" value={score} max={10}/>
 <div className="relative h-80 overflow-hidden rounded-3xl bg-black/20 my-3 touch-manipulation">
 {live&&list.map(h=><motion.button key={h.id} aria-label="Catch heart" initial={{top:"-15%"}} animate={{top:"105%"}} transition={{duration:3.5,ease:"linear"}} style={{left:h.x+"%"}} className="absolute !border-0 !p-2 text-4xl" onPointerDown={()=>{setScore(s=>Math.min(10,s+1));setMsg(hearts[Math.floor(Math.random()*hearts.length)]);setList(l=>l.filter(x=>x.id!==h.id))}} onKeyDown={e=>{if(e.key==="Enter"){setScore(s=>Math.min(10,s+1));setList(l=>l.filter(x=>x.id!==h.id))}}}>💗</motion.button>)}
 {!live&&<div className="absolute inset-0 grid place-content-center gap-4 p-4">{won?<p className="hand">🎉 You did it, Siiya! ❤️{"\n"}10 hearts collected, but I still have unlimited hugs waiting for you.</p>:on&&<p>So close! Those hearts were shy. Try again?</p>}<button className="main" onClick={start}>{on?"Restart":"Start"}</button></div>}</div>
 <p className="hand min-h-10" aria-live="polite">{msg}</p><button onClick={done}>{won?"Next":"Skip for now"}</button></section>;
}
