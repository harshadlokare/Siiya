import {useState} from "react";import {MotionConfig,motion} from "framer-motion";
import {caNote,letter,caption} from "./config/content";import Case from "./detective/Case";import Scratch from "./components/Scratch";import {useSession} from "./hooks/useSession";import {Hearts} from "./components/Play";import Bottles from "./components/Bottles";import Finale from "./components/Finale";
export default function App(){
 const [s,setS]=useSession("stage",0),[open,setOpen]=useState(false);
 const go=(n:number)=>{setS(n);setOpen(false);scrollTo(0,0)},next=()=>go(s+1),replay=()=>{try{sessionStorage.clear()}catch{}location.reload()};
 return <MotionConfig reducedMotion="user">{Array.from({length:30},(_,i)=><i key={i} className="star" style={{left:(i*37)%100+"%",top:(i*53)%100+"%",animationDelay:(i%7)/2+"s"}}/>)}
 <p className="absolute top-4 left-4 z-10 text-xs">Chapter {s+1} of 6<progress aria-label="Journey progress" className="block w-28 h-1" value={s+1} max={6}/></p>
 <Bottles/><main className="relative min-h-dvh flex flex-col items-center justify-center px-3 pt-20 pb-32">
 {s===0&&<Case done={next}/>}{s===1&&<Hearts done={next}/>}
 {s===2&&<section className="card text-center"><h2>One last exhibit: us</h2><Scratch/><p className="hand mt-4">{caption}</p><button className="main mt-4" onClick={next}>Continue our little journey</button></section>}
 {s===3&&<section className="card text-center"><h2>2027 Is Your Year Too! ✨</h2>
 <svg viewBox="0 0 300 80" className="w-full my-4" aria-label="A road leading to May 2027"><motion.path d="M10 65C90 5 180 100 285 20" fill="none" stroke="#f3d9a4" strokeWidth="4" initial={{pathLength:0}} animate={{pathLength:1}} transition={{duration:2.5}}/><circle cx="10" cy="65" r="6" fill="#f4b8cf"/><text x="285" y="16" textAnchor="middle" fontSize="18">⭐</text><text x="260" y="48" fill="#fff" fontSize="10">May 2027</text></svg>
 <p>{caNote}</p><button className="main mt-5" onClick={next}>There's a letter for you</button></section>}
 {s===4&&<section className={`card text-center ${open?"gold":""}`}>{open?<><motion.p initial={{clipPath:"inset(0 0 100% 0)"}} animate={{clipPath:"inset(0 0 0% 0)"}} transition={{duration:3}} className="hand text-left paper">{letter}</motion.p><button className="main mt-6" onClick={next}>One more surprise ✨</button></>:<><h2>A letter I wanted to give you in person...</h2><div aria-hidden className="relative mx-auto my-6 w-64 h-40 bg-rose-100 rounded-lg"><div className="absolute inset-x-0 top-0 h-24 bg-rose-200 [clip-path:polygon(0_0,100%_0,50%_100%)]"/><span className="absolute left-1/2 top-16 -translate-x-1/2 size-14 grid place-content-center rounded-full bg-red-800 text-2xl">❤</span></div><button className="main" onClick={()=>setOpen(true)}>Open Your Letter 💌</button></>}</section>}
 {s===5&&<Finale replay={replay} story={()=>{sessionStorage.setItem("phase","1");go(0)}}/>}
 {s>0&&s<5&&<button className="mt-4" onClick={()=>go(s-1)}>Back to the previous part</button>}
 </main></MotionConfig>;
}
