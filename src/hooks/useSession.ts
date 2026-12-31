import {useEffect,useState} from "react";
export function useSession<T>(k:string,init:T){const [v,set]=useState<T>(()=>{try{return JSON.parse(sessionStorage.getItem(k)!)??init}catch{return init}});
 useEffect(()=>{try{sessionStorage.setItem(k,JSON.stringify(v))}catch{}},[k,v]);return [v,set] as const}
