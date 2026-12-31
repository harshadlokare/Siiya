import {useEffect,useState} from "react";import Robot from "./Robot";import {buzz,chime,pop} from "../sfx";
const url=(n:string)=>`${import.meta.env.BASE_URL}images/${n}.jpg`;
const cases=[
{show:"Bridgerton",q:"Which Bridgerton couple am I comparing us to?",o:["Anthony & Kate","Simon & Daphne","Colin & Penelope"],a:1,pics:["simon","daphne"],line:"Simon = me, Daphne = you. “I burn for you.”"},
{show:"Jab We Met",q:"Complete Geet’s line: “Main apni ___ hoon!”",o:["favourite","heroine","boss"],a:0,pics:["aditya","geet"],line:"Aditya = me, listening. Geet = you, talking. “Main apni favourite hoon!”"},
{show:"Vivah",q:"Poonam says “___ lijiye.” Fill it in 😌",o:["Jal","Chai","Cadbury"],a:0,pics:["prem","poonam"],prank:true,line:"Prem = me, smiling shyly. Poonam = you, glowing. “Jal lijiye.” 🥛"}];
function Pic({n}:{n:string}){const [bad,setBad]=useState(false);const c="w-full h-[min(38dvh,300px)] rounded-2xl";
 return bad?<div className={c+" panel grid place-content-center text-sm"}>{n}.jpg</div>:<img src={url(n)} alt={n} onError={()=>setBad(true)} className={c+" object-cover object-top"}/>}
function Reveal({pics,prank,line}:{pics:string[],prank?:boolean,line:string}){
 const [step,setStep]=useState(prank?0:2);
 useEffect(()=>{if(!prank){pop();return}const t=[setTimeout(()=>{setStep(1);pop()},700),setTimeout(()=>{setStep(2);chime()},1100)];return()=>t.forEach(clearTimeout)},[]);
 const names=step<2?["grey","dakota"]:pics;
 return <div ref={el=>el?.scrollIntoView({block:"nearest"})} className="scroll-mt-20">
 <div key={step} className={`grid grid-cols-2 gap-3 ${step===1?"flick-out":"flick-in"}`}>{names.map(n=><Pic key={n} n={n}/>)}</div>
 <p className="hand mt-3">{step<2?"Arre! Wrong movie, wrong movie! 🙈":line}</p></div>}
export default function Films({done}:{done:()=>void}){
 const [i,setI]=useState(0),[ok,setOk]=useState(false),[bad,setBad]=useState(false),c=cases[i];
 useEffect(()=>{["grey","dakota",...cases.flatMap(x=>x.pics)].forEach(n=>{new Image().src=url(n)})},[]);
 return <section className="card text-center"><p className="text-sm text-[#82CFC3] mb-2">Filmi case {i+1} of 3: {c.show}</p>
 {!ok?<><Robot say={bad?"Objection! Try once more, Madam.":"Your recommendations are now evidence."} mood={bad?"suspicious":"think"}/><h2>{c.q}</h2><div className="grid gap-3">{c.o.map((o,n)=><button key={o} onClick={()=>{if(n===c.a)setOk(true);else{setBad(true);buzz()}}}>{o}</button>)}</div><button className="mt-4 !border-0 text-sm" onClick={()=>setOk(true)}>Show me the answer</button></>
 :<><Reveal key={i} pics={c.pics} prank={c.prank} line={c.line}/><button className="main mt-3" onClick={()=>{if(i===2)return done();setI(i+1);setOk(false);setBad(false)}}>{i===2?"Close the filmi file":"Next filmi case"}</button></>}</section>}
