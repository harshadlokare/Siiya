import {useEffect,useRef,useState} from "react";import {createPortal} from "react-dom";import {pop,chime} from "../sfx";
type H={x:number,y:number,px:number,py:number,a:number,s:number};
export default function HeartFlood({close}:{close:()=>void}){
 const ref=useRef<HTMLCanvasElement>(null),[full,setFull]=useState(false);
 useEffect(()=>{const c=ref.current!,g=c.getContext("2d")!,W=c.width=innerWidth,H=c.height=innerHeight;
 const r=Math.max(13,Math.sqrt(W*H/1800)),max=Math.ceil(W*H/(3.3*r*r)),size=r*2.7;
 const art=["❤️","💖","💗","💕"].map(e=>{const s=document.createElement("canvas");s.width=s.height=96;const x=s.getContext("2d")!;x.font="78px serif";x.textAlign="center";x.textBaseline="middle";x.fillText(e,48,52);return s});
 const boxes=[...document.querySelectorAll(".card,.card h1,.card h2,.card button")].map(el=>({el,b:el.getBoundingClientRect(),last:0}));
 const hs:H[]=[],bits:{x:number,y:number,vx:number,vy:number,l:number}[]=[];let f=0,id=0,due=0;
 const tick=()=>{f++;due=Math.min(max-hs.length,due+max/540);
  for(;due>=1;due--){const x=r+Math.random()*(W-2*r),y=-r-Math.random()*60;hs.push({x,y,px:x+Math.random()*2-1,py:y-1,a:Math.random()*4|0,s:Math.random()-.5})}
  for(const h of hs){const vx=(h.x-h.px)*.99,vy=Math.min((h.y-h.py)*.99,r*.7);h.px=h.x;h.py=h.y;h.x+=vx;h.y+=vy+.16}
  const solid=f<420;
  for(let it=0;it<4;it++){const grid=new Map<number,H[]>(),cell=2*r;
   for(const h of hs){const cx=Math.floor(h.x/cell),cy=Math.floor(h.y/cell);
    for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const o of grid.get((cx+i)*10000+cy+j)??[]){const dx=h.x-o.x,dy=h.y-o.y,d=Math.hypot(dx,dy)||.01;if(d<2*r){if(!it&&d<1.6*r&&f<600)pop();const m=(2*r-d)/d*.4;h.x+=dx*m;h.y+=dy*m;o.x-=dx*m;o.y-=dy*m}}
    const k=cx*10000+cy;grid.get(k)?.push(h)??grid.set(k,[h])}
   for(const h of hs){
    if(solid)for(const q of boxes){const {left,right,top}=q.b;if(h.x>left&&h.x<right&&h.y+r>top&&h.py+r<=top+2){const hit=h.y-h.py;h.y=top-r;
      if(hit>2.5){pop();h.py=h.y+hit*.45;h.px=h.x-(Math.random()*4-2);for(let n=0;n<4;n++)bits.push({x:h.x,y:top,vx:Math.random()*6-3,vy:-Math.random()*4,l:35});if(f-q.last>25){q.last=f;q.el.animate([{translate:"0 0",rotate:"0deg"},{translate:"0 7px",rotate:".6deg"},{translate:"0 -3px",rotate:"-.4deg"},{translate:"0 0",rotate:"0deg"}],{duration:320,easing:"ease-out"})}}}}
    if(h.x<r)h.x=r;if(h.x>W-r)h.x=W-r;if(h.y>H-r){h.y=H-r;h.px+=(h.x-h.px)*.2}}}
  g.clearRect(0,0,W,H);
  for(const h of hs){g.save();g.translate(h.x,h.y);g.rotate(h.s+Math.sin(h.x/40)*.2);g.drawImage(art[h.a],-size/2,-size/2,size,size);g.restore()}
  for(let i=bits.length-1;i>=0;i--){const b=bits[i];b.x+=b.vx;b.y+=b.vy;b.vy+=.2;g.globalAlpha=b.l/35;g.drawImage(art[2],b.x,b.y,r*.8,r*.8);g.globalAlpha=1;if(--b.l<=0)bits.splice(i,1)}
  if(f===701){setFull(true);chime()}
  if(f<900)id=requestAnimationFrame(tick)};
 tick();return()=>cancelAnimationFrame(id)},[]);
 return createPortal(<div className="fixed inset-0 z-40"><canvas ref={ref} className={`transition-colors duration-[2000ms] ${full?"bg-rose-500":""}`}/>
 {full?<div className="absolute inset-0 grid place-content-center p-6"><button className="main !text-xl !rounded-3xl !p-6" onClick={close}>Infinite hugs delivered, Siiya ❤️<br/><small>Tap to come back</small></button></div>:<button className="absolute top-3 right-3 bg-black/40" onClick={close}>Close</button>}</div>,document.body);
}
