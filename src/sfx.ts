let ac:AudioContext|null=null,lastPop=0;
const ctx=()=>{ac??=new AudioContext();if(ac.state!=="running")void ac.resume();return ac};
["click","touchend","keydown"].forEach(e=>addEventListener(e,()=>{ctx()},true));
function tone(f:number,d:number,v:number,at=0,to=f){const a=ctx(),o=a.createOscillator(),g=a.createGain(),t=a.currentTime+at;
 o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d)}
function noise(d:number,v:number,type:BiquadFilterType,f:number,at=0){const a=ctx(),n=Math.ceil(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),x=b.getChannelData(0);
 for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n)**3;const s=a.createBufferSource(),q=a.createBiquadFilter(),g=a.createGain();s.buffer=b;q.type=type;q.frequency.value=f;g.gain.value=v;s.connect(q).connect(g).connect(a.destination);s.start(a.currentTime+at)}
export const pop=()=>{const now=performance.now();if(now-lastPop<70)return;lastPop=now;const f=[523,587,659,784,880,1047][Math.random()*6|0];tone(f,.14,.08,0,f*1.6)};
export const chime=()=>[523,659,784,1047,1319].forEach((f,i)=>tone(f,.9,.1,i*.11));
export const crack=()=>{noise(.12,.7,"highpass",2500);noise(.08,.5,"highpass",4000,.07);for(let i=0;i<6;i++)tone(2000+Math.random()*3000,.18,.05,.08+i*.035)};
export const paper=()=>{for(let i=0;i<7;i++)noise(.14,.22,"bandpass",1800+Math.random()*2500,i*.12)};
export const boom=()=>{noise(.7,.55,"lowpass",500);for(let i=0;i<10;i++)noise(.04,.15,"highpass",3000,.15+Math.random()*.6)};
export const whistle=()=>{tone(500,.5,.07,0,1900);tone(505,.5,.04,.02,1950)};
export const bang=()=>{tone(170,.35,.5,0,45);noise(.35,.6,"lowpass",900);noise(.1,.3,"highpass",2000);for(let i=0;i<18;i++)noise(.025,.22,"highpass",3500+Math.random()*3000,.12+Math.random()*.7);[1568,2093,2637].forEach((f,i)=>tone(f,.25,.035,.15+i*.09))};
export const ladi=()=>{for(let i=0;i<14;i++){const t=i*.065+Math.random()*.02;noise(.05,.35,"bandpass",1200+Math.random()*1800,t);tone(220,.05,.12,t,70)}};
export const buzz=()=>tone(220,.25,.07,0,140);
