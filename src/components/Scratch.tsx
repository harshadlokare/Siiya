import {useEffect,useRef,useState} from "react";
export default function Scratch(){
 const cv=useRef<HTMLCanvasElement>(null),last=useRef<[number,number]|null>(null),[img,setImg]=useState(true),[done,setDone]=useState(false);
 useEffect(()=>{const c=cv.current!;const paint=()=>{c.width=c.offsetWidth;c.height=c.offsetHeight;const g=c.getContext("2d")!,f=g.createLinearGradient(0,0,c.width,c.height);f.addColorStop(0,"#c4a7ff");f.addColorStop(1,"#f4b8cf");g.fillStyle=f;g.fillRect(0,0,c.width,c.height);g.fillStyle="#241640";g.font="600 18px sans-serif";g.textAlign="center";g.fillText("Erase me to see us ✨",c.width/2,c.height/2)};
  const o=new ResizeObserver(paint);o.observe(c);return()=>o.disconnect()},[]);
 const rub=(e:React.PointerEvent)=>{if(!last.current)return;const c=cv.current!,r=c.getBoundingClientRect(),g=c.getContext("2d")!,x=e.clientX-r.left,y=e.clientY-r.top;
  g.globalCompositeOperation="destination-out";g.lineWidth=44;g.lineCap="round";g.beginPath();g.moveTo(...last.current);g.lineTo(x+.1,y);g.stroke();g.globalCompositeOperation="source-over";last.current=[x,y]};
 const up=()=>{last.current=null;const c=cv.current!,d=c.getContext("2d")!.getImageData(0,0,c.width,c.height).data;let clear=0;for(let i=3;i<d.length;i+=64)if(!d[i])clear++;if(clear/(d.length/64)>.5)setDone(true)};
 return <><p className="mb-3">🧽 Rub the card with your eraser to reveal us</p><div className="relative mx-auto w-fit max-w-full min-w-[240px] min-h-[240px] rounded-3xl overflow-hidden shadow-[0_0_50px_#f3d9a466]">
 {img?<img src={`${import.meta.env.BASE_URL}images/our-photo.jpg`} alt="Harshad and Siiya" onError={()=>setImg(false)} className="block mx-auto max-w-full max-h-[65vh]"/>:<p className="p-12">Add our photo at public/images/our-photo.jpg</p>}
 <canvas ref={cv} aria-hidden className={`eraser absolute inset-0 w-full h-full touch-none transition-opacity duration-700 ${done?"opacity-0 pointer-events-none":""}`} onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);const r=e.currentTarget.getBoundingClientRect();last.current=[e.clientX-r.left,e.clientY-r.top];rub(e)}} onPointerMove={rub} onPointerUp={up} onPointerCancel={up}/></div>
 {!done&&<button className="mt-3" onClick={()=>setDone(true)}>Reveal it for me</button>}</>;
}
