import {useCallback,useEffect,useRef,useState} from "react";import {motion} from "framer-motion";import {runaway} from "../config/content";
<<<<<<< HEAD
export default function Runaway({label="No, I don't want to see 🙈"}:{label?:string}){
=======
export default function Runaway(){
>>>>>>> 8ffa19c6f9f5686da9f23b6389d172012858c5b7
 const home=useRef<HTMLDivElement>(null),btn=useRef<HTMLButtonElement>(null),last=useRef(0),[pos,setPos]=useState({x:0,y:0}),[n,setN]=useState(0);
 const flee=useCallback((cx:number,cy:number)=>{if(Date.now()-last.current<320)return;last.current=Date.now();
  const h=home.current!.getBoundingClientRect(),yes=document.getElementById("yes")?.getBoundingClientRect(),w=270;let x=12,y=90;
  for(let k=0;k<60;k++){x=12+Math.random()*Math.max(0,innerWidth-w-24);y=90+Math.random()*Math.max(0,innerHeight-170);
   const over=yes&&x<yes.right&&x+w>yes.left&&y-70<yes.bottom&&y+60>yes.top;
   if(!over&&Math.hypot(x+w/2-cx,y+25-cy)>190)break}
  setPos({x:(x+w/2-(h.left+h.width/2)),y:(y-h.top)});setN(v=>v+1)},[]);
 useEffect(()=>{const move=(e:PointerEvent)=>{const r=btn.current!.getBoundingClientRect();if(Math.hypot(Math.max(r.left-e.clientX,0,e.clientX-r.right),Math.max(r.top-e.clientY,0,e.clientY-r.bottom))<60)flee(e.clientX,e.clientY)};
  addEventListener("pointermove",move);return()=>removeEventListener("pointermove",move)},[flee]);
 return <div ref={home} className="h-20 mt-4 flex justify-center items-start"><motion.div className="relative z-30" animate={pos} transition={{type:"spring",stiffness:120,damping:16}}>
 {n>0&&<motion.span key={n} aria-live="polite" initial={{scale:0,y:10}} animate={{scale:1,y:0}} className="absolute bottom-full left-1/2 -ml-28 w-56 mb-2 rounded-2xl bg-white text-slate-900 px-3 py-2 text-sm font-semibold pointer-events-none">{runaway[(n-1)%runaway.length]}</motion.span>}
<<<<<<< HEAD
 <button ref={btn} tabIndex={-1} className="whitespace-nowrap" onPointerDown={e=>{e.preventDefault();flee(e.clientX,e.clientY)}}>{label}</button></motion.div></div>;
=======
 <button ref={btn} tabIndex={-1} className="whitespace-nowrap" onPointerDown={e=>{e.preventDefault();flee(e.clientX,e.clientY)}}>No, I don't want to see 🙈</button></motion.div></div>;
>>>>>>> 8ffa19c6f9f5686da9f23b6389d172012858c5b7
}
