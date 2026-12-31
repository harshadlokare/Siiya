import {useEffect,useRef} from "react";import {createPortal} from "react-dom";import {useReducedMotion} from "framer-motion";import {whistle,bang,ladi} from "../sfx";
export default function Fireworks(){
 const ref=useRef<HTMLCanvasElement>(null),calm=useReducedMotion();
 useEffect(()=>{const c=ref.current!;if(calm)return;const g=c.getContext("2d")!;const size=()=>{c.width=innerWidth;c.height=innerHeight};size();addEventListener("resize",size);
 type D={x:number,y:number,vx:number,vy:number,l:number,c:string,top?:number};let p:D[]=[],f=0,id=0,n=0;
 const draw=()=>{g.clearRect(0,0,c.width,c.height);
 if(f++%55===0){const x=c.width*(.15+Math.random()*.7),top=c.height*(.15+Math.random()*.35);p.push({x,y:c.height,vx:0,vy:-(c.height-top)/32,l:32,top,c:["#f3d9a4","#f4b8cf","#c4a7ff","#8fffd2"][n%4]});whistle();if(++n%4===0)ladi()}
 const born:D[]=[];
 p=p.filter(d=>{d.x+=d.vx;d.y+=d.vy;d.l--;if(d.top===undefined)d.vy+=.05;g.globalAlpha=Math.max(0,Math.min(1,d.l/50));g.fillStyle=d.c;g.fillRect(d.x,d.y,3,d.top===undefined?3:12);
  if(d.l>0)return true;if(d.top!==undefined){bang();for(let i=0;i<80;i++){const a=Math.random()*7,s=1+Math.random()*4;born.push({x:d.x,y:d.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:75,c:d.c})}}return false});
 p.push(...born);id=requestAnimationFrame(draw)};draw();return()=>{cancelAnimationFrame(id);removeEventListener("resize",size)}},[calm]);
 return createPortal(<canvas ref={ref} aria-hidden className="fixed inset-0 pointer-events-none z-10"/>,document.body);
}
