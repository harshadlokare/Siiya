import {useEffect,useState} from "react";import {motion,useReducedMotion} from "framer-motion";
export type Mood="idle"|"think"|"suspicious"|"excited"|"shocked"|"serious"|"party"|"scan";
const face:Record<Mood,[number,number,string,string]>={idle:[6,6,"M42 66q8 6 16 0","#82CFC3"],think:[6,3,"M43 68h14","#B7A5E8"],suspicious:[2,4,"M43 70q8-4 14 0","#E9C98E"],excited:[7,7,"M40 64q10 14 20 0z","#82CFC3"],shocked:[9,9,"M46 68a4 5 0 1 0 8 0a4 5 0 1 0-8 0","#E8A6B8"],serious:[5,5,"M43 67h14","#F7F1E8"],party:[2,2,"M40 64q10 14 20 0z","#E9C98E"],scan:[3,3,"M43 67h14","#82CFC3"]};
export default function Robot({say,mood="idle"}:{say:string,mood?:Mood}){
 const calm=useReducedMotion(),[n,setN]=useState(0),[l,r,mouth,c]=face[mood];
 useEffect(()=>{setN(0);const t=setInterval(()=>setN(v=>{if(v>=say.length)clearInterval(t);return v+2}),30);return()=>clearInterval(t)},[say]);
 return <div className="flex items-center gap-3 text-left mb-4">
 <motion.svg viewBox="0 0 100 100" className="w-16 sm:w-24 shrink-0" aria-hidden animate={{y:[0,-4,0],rotate:mood==="shocked"?[0,-6,6,0]:0}} transition={{duration:2.4,repeat:Infinity}}>
  <path d="M27 24Q30 5 50 5t23 19z" fill="#8a6a4a"/><path d="M14 24h72v6H14z" fill="#E9C98E"/>
  <rect x="18" y="31" width="64" height="52" rx="20" fill="#29203F" stroke="#B7A5E8" strokeWidth="2.5"/><path d="M9 52h7M84 52h7M38 90h24" stroke="#B7A5E8" strokeWidth="6" strokeLinecap="round"/>
  <motion.g animate={{scaleY:[1,1,.15,1]}} transition={{duration:3.5,repeat:Infinity,times:[0,.92,.96,1]}}><circle cx="37" cy="52" r={l} fill={c}/><circle cx="63" cy="52" r={r} fill={c}/></motion.g>
  <path d={mouth} fill="none" stroke={c} strokeWidth="3" strokeLinecap="round"/>
  {(mood==="scan"||mood==="suspicious")&&<g fill="#82CFC322" stroke="#E9C98E" strokeWidth="4"><circle cx="66" cy="52" r="13"/><path d="M75 62l14 16"/></g>}
 </motion.svg>
 <p className="panel !p-3 text-sm sm:text-base flex-1" aria-live="polite"><span className="sr-only">{say}</span><span aria-hidden>{calm?say:say.slice(0,n)}</span></p></div>;
}
