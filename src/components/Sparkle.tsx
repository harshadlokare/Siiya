import {useEffect,useState} from "react";import {motion} from "framer-motion";
export default function Sparkle(){
 const [b,setB]=useState<{id:number,x:number,y:number}[]>([]);
 useEffect(()=>{const f=(e:PointerEvent)=>{const id=Math.random();setB(l=>[...l.slice(-5),{id,x:e.clientX,y:e.clientY}]);setTimeout(()=>setB(l=>l.filter(s=>s.id!==id)),900)};addEventListener("pointerdown",f,true);return()=>removeEventListener("pointerdown",f,true)},[]);
 return <div aria-hidden className="fixed inset-0 pointer-events-none z-50 overflow-hidden">{b.map(s=><div key={s.id} className="absolute" style={{left:s.x,top:s.y}}>
 <motion.span className="absolute -ml-3 -mt-4 text-2xl" animate={{rotate:[0,-25,22,-14,8,0],scale:[1,1.5,1],opacity:[1,1,0]}} transition={{duration:.85}}>💖</motion.span>
 {Array.from({length:7},(_,i)=><motion.span key={i} className="absolute text-amber-200" initial={{x:0,y:0}} animate={{x:Math.cos(i*.9)*48,y:Math.sin(i*.9)*48,opacity:0,rotate:180}} transition={{duration:.8}}>✦</motion.span>)}</div>)}</div>;
}
