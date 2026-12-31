import {useEffect,useState} from "react";import {motion} from "framer-motion";import Runaway from "./Runaway";import Fireworks from "./Fireworks";
export default function Intro({done}:{done:()=>void}){
 const [s,setS]=useState<number|null>(null);
 useEffect(()=>{if(!s)return;const t=setTimeout(()=>setS(s-1),1000);return()=>clearTimeout(t)},[s]);
 return <main className="h-dvh overflow-hidden grid place-content-center text-center p-4">{s===null?<><h2 className="mb-6">Siiya, something special is waiting...</h2><button id="yes" className="main justify-self-center" onClick={()=>setS(10)}>Tap to begin ✨</button><Runaway/></>
 :s>0?<motion.h1 key={s} initial={{scale:2,opacity:0}} animate={{scale:1,opacity:1}} className="!text-[9rem]">{s}</motion.h1>
 :<motion.div initial={{scale:.4,opacity:0}} animate={{scale:1,opacity:1}} transition={{type:"spring"}}><Fireworks/><h1>Happy New Year 2027!</h1><h2 className="my-4">Siiya ❤️</h2><button className="main relative z-20" onClick={done}>Open your surprise 🎁</button></motion.div>}</main>;
}
