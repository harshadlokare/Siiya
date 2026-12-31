import {useEffect,useRef,useState} from "react";import {Music,Pause} from "lucide-react";
export default function MusicPlayer(){
 const a=useRef<HTMLAudioElement>(null),[on,setOn]=useState(false),[bad,setBad]=useState(false);
 useEffect(()=>{const ev=["click","touchend","keydown"];const off=()=>ev.forEach(e=>removeEventListener(e,play,true));
  function play(e?:Event){if((e?.target as Element|undefined)?.closest?.("#music"))return off();a.current?.play().then(off).catch(()=>{})}
  play();ev.forEach(e=>addEventListener(e,play,true));return off},[]);
 return <div id="music" className="fixed top-0 right-0 z-20 flex items-center gap-2 p-2"><audio ref={a} src={`${import.meta.env.BASE_URL}audio/romantic-background.mp3`} loop autoPlay preload="auto" onPlay={()=>setOn(true)} onPause={()=>setOn(false)}/>
 {bad?<small>Music unavailable</small>:<><button aria-label={on?"Pause music":"Play music"} onClick={()=>on?a.current!.pause():a.current!.play().catch(()=>setBad(true))}>{on?<Pause size={18}/>:<Music size={18}/>}</button><input type="range" aria-label="Volume" min="0" max="1" step=".05" defaultValue="1" className="w-24" onChange={e=>{a.current!.volume=+e.target.value}}/></>}</div>;
}
