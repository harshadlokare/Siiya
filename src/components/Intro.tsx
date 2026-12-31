<<<<<<< HEAD
import {useEffect,useState} from "react";import {motion} from "framer-motion";import Runaway from "./Runaway";import Fireworks from "./Fireworks";import {whistle,bang,chime} from "../sfx";
export default function Intro({done}:{done:()=>void}){
 const [step,setStep]=useState(0);
 const W=innerWidth,H=innerHeight,bx=60,by=H-90,hx=W/2,hy=H*.36,a=Math.atan2(hy-by,hx-bx),deg=a*180/Math.PI;
 useEffect(()=>{if(step!==1&&step!==2)return;const t=setTimeout(()=>{if(step===1){bang();setStep(2)}else{chime();setStep(3)}},step===1?850:1300);return()=>clearTimeout(t)},[step]);
 if(step===3)return <main className="h-dvh grid place-content-center text-center p-4"><Fireworks/><motion.div initial={{scale:.3,opacity:0}} animate={{scale:1,opacity:1}} transition={{type:"spring"}}><h1>Happy New Year 2027!</h1><h2 className="my-4">Siiya ❤️</h2><button className="main relative z-20" onClick={done}>Open your surprise 🎁</button></motion.div></main>;
 return <main className="relative h-dvh overflow-hidden">
  <motion.div aria-hidden className="absolute text-[110px] leading-none" style={{left:hx-55,top:hy-55}} animate={step===2?{scale:[1,1.35,1,1.2,1]}:{scale:[1,1.08,1]}} transition={step===2?{duration:1}:{duration:1.2,repeat:Infinity}}>❤️</motion.div>
  <svg aria-hidden className="absolute overflow-visible" style={{left:bx-50,top:by-50}} width="100" height="100" viewBox="-50 -50 100 100"><g transform={`rotate(${deg})`} fill="none" strokeLinecap="round"><path d="M-8-45Q38 0-8 45" stroke="#E9C98E" strokeWidth="6"/><motion.path stroke="#F7F1E8" strokeWidth="1.5" initial={{d:"M-8-45L-26 0L-8 45"}} animate={{d:step?"M-8-45L-8 0L-8 45":"M-8-45L-26 0L-8 45"}} transition={{type:"spring",stiffness:600,damping:8}}/></g></svg>
  {<motion.div aria-hidden className="absolute w-0 h-0" initial={{x:bx,y:by}} animate={step?{x:hx-24*Math.cos(a),y:hy-24*Math.sin(a)}:{x:bx,y:by}} transition={{duration:.8,ease:"easeIn"}}><svg width="100" height="20" viewBox="0 0 100 20" className="absolute overflow-visible" style={{left:-76,top:-10,transformOrigin:"76px 10px",transform:`rotate(${deg}deg)`}}><path d="M10 10H86" stroke="#F7F1E8" strokeWidth="3"/><path d="M84 3L100 10 84 17z" fill="#E9C98E" opacity={step===2?0:1}/><path d="M22 10L8 2H0L12 10 0 18h8z" fill="#E8A6B8"/></svg></motion.div>}
  {!step&&<div className="absolute left-[112px] bottom-3 flex flex-col items-start"><p className="hand mb-2">Siiya, aim at my heart 💘</p><button id="yes" className="main" onClick={()=>{whistle();setStep(1)}}>Release the arrow 🏹</button><Runaway label="No, I don't wanna release 🙈"/></div>}
 </main>;
=======
import {useEffect,useState} from "react";import {motion} from "framer-motion";import Runaway from "./Runaway";import Fireworks from "./Fireworks";
export default function Intro({done}:{done:()=>void}){
 const [s,setS]=useState<number|null>(null);
 useEffect(()=>{if(!s)return;const t=setTimeout(()=>setS(s-1),1000);return()=>clearTimeout(t)},[s]);
 return <main className="h-dvh overflow-hidden grid place-content-center text-center p-4">{s===null?<><h2 className="mb-6">Siiya, something special is waiting...</h2><button id="yes" className="main justify-self-center" onClick={()=>setS(10)}>Tap to begin ✨</button><Runaway/></>
 :s>0?<motion.h1 key={s} initial={{scale:2,opacity:0}} animate={{scale:1,opacity:1}} className="!text-[9rem]">{s}</motion.h1>
 :<motion.div initial={{scale:.4,opacity:0}} animate={{scale:1,opacity:1}} transition={{type:"spring"}}><Fireworks/><h1>Happy New Year 2027!</h1><h2 className="my-4">Siiya ❤️</h2><button className="main relative z-20" onClick={done}>Open your surprise 🎁</button></motion.div>}</main>;
>>>>>>> 8ffa19c6f9f5686da9f23b6389d172012858c5b7
}
