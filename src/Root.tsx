import {useState} from "react";import App from "./App";import Intro from "./components/Intro";import Sparkle from "./components/Sparkle";import MusicPlayer from "./components/MusicPlayer";
export default function Root(){const [in_,setIn]=useState(false);return <><Sparkle/><MusicPlayer/>{in_?<App/>:<Intro done={()=>setIn(true)}/>}</>}
