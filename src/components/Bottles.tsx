import {useEffect,useState} from "react";import {AnimatePresence,motion} from "framer-motion";import {crack,paper,chime} from "../sfx";import {bottles} from "../config/content";
function Bottle({open}:{open?:boolean}){
 return <svg viewBox="0 0 60 140" className="w-full h-full overflow-visible" aria-hidden>
 <motion.rect x="22" y="2" width="16" height="18" rx="4" fill="#b98556" animate={open?{y:-60,x:30,rotate:160,opacity:0}:{}} transition={{delay:.9,duration:.8,ease:"easeOut"}}/>
 <path d="M23 18h14v24c0 8 17 12 17 30v52q0 12-12 12H18Q6 136 6 124V72c0-18 17-22 17-30z" fill="#9fe8e055" stroke="#c9fff6" strokeWidth="2"/>
 <rect x="18" y="70" width="24" height="46" rx="4" fill="#fff0cf"/><path d="M18 90h24" stroke="#c0392b" strokeWidth="4"/>
 {open&&<><motion.path d="M30 68l-7 14 11 9-12 15 9 10-5 16M23 106l-14 6M34 91l17-7" fill="none" stroke="#fff" strokeWidth="2" initial={{pathLength:0,opacity:0}} animate={{pathLength:1,opacity:1}} transition={{delay:.9,duration:.25}}/>{[0,1,2,3,4,5,6,7].map(k=><motion.path key={k} d="M30 85l7 4-6 6z" fill="#c9fff6" initial={{opacity:0}} animate={{x:Math.cos(k*.8)*75,y:Math.sin(k*.8)*75,rotate:220,opacity:[0,1,0]}} transition={{delay:1,duration:.8}}/>)}</>}
 <path d="M13 72v50" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".6"/></svg>;
}
const top=["11%","78%","84%","38%","88%"];
export default function Bottles(){
 const [i,setI]=useState<number|null>(null),[seen,setSeen]=useState<number[]>([]);
 useEffect(()=>{if(i===null)return;const t=[setTimeout(crack,900),setTimeout(paper,2500),setTimeout(chime,3600)];return()=>t.forEach(clearTimeout)},[i]);
 return <><div className="fixed inset-0 z-0 overflow-hidden">{bottles.map((b,n)=><div key={n} className="drift absolute left-0" style={{top:top[n],animationDuration:`${18+n*4}s`,animationDelay:`-${n*7}s`,animationDirection:n%2?"alternate-reverse":"alternate"}}>
 <motion.button aria-label={`Open bottle: ${b.label}`} className="relative !border-0 !p-0 w-12 h-24 block" animate={{y:[0,-12,0],rotate:[-18,18,-18]}} transition={{duration:4+n*.5,repeat:Infinity,ease:"easeInOut"}} onClick={()=>{setI(n);if(!seen.includes(n))setSeen([...seen,n])}}><Bottle/>
 <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 text-xs whitespace-nowrap">{seen.includes(n)?"Read ✓":"✨"}</span></motion.button></div>)}</div>
 <AnimatePresence>{i!==null&&<motion.div role="dialog" aria-label={bottles[i].label} className="fixed inset-0 z-30 bg-[#070a1ff2] overflow-hidden grid place-items-center p-5" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.5}}>
  <div key={i} className="relative w-full max-w-sm h-[min(420px,90dvh)] grid place-items-center">
  <motion.div className="[grid-area:1/1] w-28 h-64" initial={{y:220,scale:.4,rotate:-40,opacity:0}} animate={{y:[220,0,0,120],scale:[.4,1,1,.8],rotate:[-40,0,0,0],opacity:[0,1,1,0]}} transition={{duration:2.8,times:[0,.3,.72,1],ease:"easeInOut"}}><Bottle open/></motion.div>
  <motion.div aria-hidden className="[grid-area:1/1] w-6 h-28 rounded-full bg-amber-100 border-y-8 border-amber-300" initial={{y:30,opacity:0}} animate={{y:[30,30,-150,0],opacity:[0,1,1,0],rotate:[0,0,0,90],scale:[1,1,1,2]}} transition={{delay:1.3,duration:1.6,times:[0,.1,.55,1],ease:"easeInOut"}}/>
  <motion.div className="[grid-area:1/1] w-full rounded-lg border-y-[14px] border-amber-700 bg-amber-50 px-6 py-8 text-slate-800 shadow-[0_0_60px_#f3d9a477]" initial={{clipPath:"inset(50% 0 50% 0)",opacity:0}} animate={{clipPath:"inset(0% 0 0% 0)",opacity:1}} transition={{delay:2.8,duration:1.1,ease:"easeInOut"}}>
   <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:3.6,duration:1}}><h2 className="!text-amber-900">{bottles[i].label}</h2><p className="hand my-4">{bottles[i].text}</p><button className="main" onClick={()=>setI(null)}>Read ✓ Float it back</button></motion.div></motion.div>
  </div></motion.div>}</AnimatePresence></>;
}
