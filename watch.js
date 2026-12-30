/* Lock In's own green watch, the alarm that uses it, and the moving figures that show each exercise. */
const NS="http://www.w3.org/2000/svg",sv=(p,t,a,x)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(x!==undefined)e.textContent=x;p.append(e);return e};
const pt=(d,r)=>{const a=(d-90)*Math.PI/180;return[200+r*Math.cos(a),200+r*Math.sin(a)]};
/* kind "alarm": real time, a ring you turn. kind "count": a 40-second sweep. */
function makeWatch(box,kind){
  box.classList.add("watch");box.innerHTML='<div class="wCase"></div><div class="wRing"></div><div class="wRim"></div><div class="wDial"></div><svg viewBox="0 0 400 400" aria-hidden="true"></svg><div class="wGlass"></div>';
  const s=box.querySelector("svg"),id="w"+Math.random().toString(36).slice(2,7),df=sv(s,"defs",{});
  const lg=(n,a,...st)=>{const g=sv(df,"linearGradient",{id:id+n,x1:a[0],y1:a[1],x2:a[2],y2:a[3]});st.forEach(([o,c])=>sv(g,"stop",{offset:o,"stop-color":c}))};
  lg("m",[0,0,1,0],[0,"#8d949b"],[.35,"#ffffff"],[.5,"#c9ced3"],[.52,"#7d848b"],[1,"#eef1f3"]);lg("h",[0,0,1,0],[0,"#fdfefe"],[.49,"#dfe4e8"],[.51,"#878e95"],[1,"#c6cbd0"]);
  const f=sv(df,"filter",{id:id+"s",x:"-50%",y:"-50%",width:"200%",height:"200%"});sv(f,"feDropShadow",{dx:1.5,dy:4,stdDeviation:2.6,"flood-color":"#000","flood-opacity":.55});
  const ring=sv(s,"g",{});
  if(kind==="alarm"){for(let i=0;i<12;i++){const[x,y]=pt(i*30,177);if(i)sv(ring,"circle",{cx:x,cy:y,r:i%3?2:3,fill:"#d9dee2"})}const g=sv(ring,"g",{filter:`url(#${id}s)`});sv(g,"path",{d:"M200 40 L186 12 Q200 7 214 12 Z",fill:"#eafff0",stroke:"#0c3a22","stroke-width":1.5})}
  else for(let i=1;i<=8;i++){const[x,y]=pt(i*45,177);sv(ring,"text",{x,y:y+6,"text-anchor":"middle","font-size":17,"font-weight":600,fill:"#eef2f4",transform:`rotate(${i*45>90&&i*45<270?i*45+180:i*45} ${x} ${y})`},i*5)}
  /* minute track and markers */
  const n=kind==="alarm"?60:80;for(let i=0;i<n;i++){const d=i*360/n,big=kind==="alarm"?i%5===0:i%2===0,a=pt(d,147),b=pt(d,big?139:142);sv(s,"path",{d:`M${a}L${b}`,stroke:"#dff5e6","stroke-width":big?1.8:.9,opacity:big?.95:.6})}
  const M=kind==="alarm"?12:8;for(let i=0;i<M;i++){const d=i*360/M;if(kind==="alarm"?i===6||i===3:i===4)continue;const g=sv(s,"g",{transform:`rotate(${d} 200 200)`,filter:`url(#${id}s)`}),top=i===0;
    (top?[-8,8]:[0]).forEach(x=>{const w=top?10:9,h=top?34:i%(M/4)?26:32;sv(g,"rect",{x:200+x-w/2,y:68,width:w,height:h,rx:1.6,fill:`url(#${id}m)`});sv(g,"rect",{x:200+x-w/2+2.4,y:70.6,width:w-4.8,height:h-5.2,rx:1,fill:"#eafff0"})})}
  sv(s,"text",{x:200,y:132,"text-anchor":"middle","font-size":15,"font-weight":600,"letter-spacing":"3",fill:"#f2fbf5"},"LOCK IN");
  sv(s,"text",{x:200,y:147,"text-anchor":"middle","font-size":8.5,"letter-spacing":"1.4",fill:"#bfe3cb"},kind==="alarm"?"NO SNOOZE":"FOUR MOVES");
  const out={};
  if(kind==="alarm"){
    const g=sv(s,"g",{});sv(g,"circle",{cx:200,cy:262,r:35,fill:"#04261550",stroke:`url(#${id}m)`,"stroke-width":2});[31,28,25,22].forEach(r=>sv(g,"circle",{cx:200,cy:262,r,fill:"none",stroke:"#7fc99a","stroke-width":.35,opacity:.5}));
    [0,3,6,9].forEach(i=>{const a=(i*30-90)*Math.PI/180;sv(g,"text",{x:200+25*Math.cos(a),y:262+25*Math.sin(a)+3.4,"text-anchor":"middle","font-size":9.5,fill:"#eaf8ee"},i||12)});
    sv(g,"text",{x:200,y:281,"text-anchor":"middle","font-size":5.4,"letter-spacing":".6",fill:"#bfe3cb"},"");out.sub=sv(s,"path",{d:"M198.6 266L200 239L201.4 266Z",fill:"#f6fff9"});sv(s,"circle",{cx:200,cy:262,r:3,fill:"#dfe4e8"});
    sv(s,"rect",{x:288,y:186,width:42,height:28,rx:3,fill:"#0a0d0b",stroke:`url(#${id}m)`,"stroke-width":2.4});out.win=sv(s,"text",{x:309,y:206,"text-anchor":"middle","font-size":16,"font-weight":600,fill:"#fff"});
  }else{out.num=sv(s,"text",{x:200,y:300,"text-anchor":"middle","font-size":74,"font-weight":400,"letter-spacing":"-3",fill:"#fff"})}
  const hand=(w,l,t,lume)=>{const g=sv(s,"g",{filter:`url(#${id}s)`});sv(g,"path",{d:`M${200-w} ${200+t}L${200-w*1.25} ${200-l*.72}L200 ${200-l}L${200+w*1.25} ${200-l*.72}L${200+w} ${200+t}Z`,fill:`url(#${id}h)`});if(lume)sv(g,"path",{d:`M${200-w*.5} ${200-l*.3}L${200-w*.68} ${200-l*.7}L200 ${200-l*.9}L${200+w*.68} ${200-l*.7}L${200+w*.5} ${200-l*.3}Z`,fill:"#eafff0"});return g};
  if(kind==="alarm"){out.h=hand(6.5,84,18,1);out.m=hand(4.6,128,20,1)}
  const sg=sv(s,"g",{filter:`url(#${id}s)`});sv(sg,"path",{d:"M199 236L199.3 62L200.7 62L201 236Z",fill:"#9fe3ff"});sv(sg,"circle",{cx:200,cy:kind==="alarm"?92:100,r:5,fill:"none",stroke:"#9fe3ff","stroke-width":2.2});out.s=sg;
  sv(s,"circle",{cx:200,cy:200,r:8,fill:`url(#${id}m)`});sv(s,"circle",{cx:200,cy:200,r:3,fill:"#5d646b"});
  const turn=(e,d)=>e&&e.setAttribute("transform",`rotate(${d} 200 200)`);
  return{time(d){const S=d.getSeconds()+d.getMilliseconds()/1000,m=d.getMinutes()+S/60;turn(out.s,S*6);turn(out.m,m*6);turn(out.h,(d.getHours()%12+m/60)*30)},
    alarm(min,sleep){const d=min%720/2;turn(ring,d);box.querySelector(".wRing").style.transform="rotate("+d+"deg)";out.win.textContent=min<720?"AM":"PM";out.sub.setAttribute("transform",`rotate(${Math.min(12,sleep/60)*30} 200 262)`)},
    count(fr,t){turn(out.s,fr*360);out.num.textContent=t}}}

/* ---- moving figures: joints for the start and the end of each move, seen from the side ---- */
const FIG={"Push-ups":{t:2.4,a:{h:[36,50],s:[52,60],p:[110,76],k:[144,90],f:[178,104],e:[50,82],w:[54,105]},b:{h:[35,86],s:[51,92],p:[110,95],k:[144,99],f:[178,104],e:[74,82],w:[54,105]}},
 "Plank":{t:3.4,a:{h:[36,68],s:[53,75],p:[110,83],k:[144,94],f:[178,104],e:[54,105],w:[30,105]},b:{h:[36,67],s:[53,74],p:[110,81.5],k:[144,93.5],f:[178,104],e:[54,105],w:[30,105]}},
 "Squats":{t:2.8,a:{h:[100,16],s:[100,33],p:[99,64],k:[101,85],f:[99,105],e:[116,42],w:[134,38]},b:{h:[110,45],s:[102,59],p:[76,84],k:[110,82],f:[99,105],e:[121,62],w:[140,57]}},
 "Crunches":{t:2.6,a:{h:[47,95],s:[64,99],p:[110,100],k:[136,73],f:[158,105],e:[60,81],w:[48,88]},b:{h:[62,71],s:[73,84],p:[110,100],k:[136,73],f:[158,105],e:[84,66],w:[66,66]}}};
const HOW={"Push-ups":["Hands under your shoulders, body straight like a board. Lower your chest almost to the floor, then push up.","Too hard? Put your knees on the floor."],
 "Plank":["Hold still on your forearms and toes, elbows under your shoulders. Squeeze your stomach and keep breathing.","Don't let your hips drop. Too hard? Knees down."],
 "Squats":["Feet as wide as your shoulders. Sit back like there's a chair behind you, then stand up.","Heels stay on the floor, chest up."],
 "Crunches":["Lie on your back with your knees bent. Curl your shoulders up a little, then lower slowly.","Don't pull on your neck. It's a small move."]};
function makeFig(svg){svg.setAttribute("viewBox","14 4 172 108");svg.innerHTML="";sv(svg,"path",{d:"M16 109H184",stroke:"currentColor","stroke-width":2,opacity:.3,"stroke-linecap":"round"});
  const L=(w)=>sv(svg,"polyline",{fill:"none",stroke:"currentColor","stroke-width":w,"stroke-linecap":"round","stroke-linejoin":"round"}),leg=L(9),body=L(12),arm=L(7),hd=sv(svg,"circle",{r:9,fill:"currentColor"});let mv="Push-ups";
  const q=matchMedia("(prefers-reduced-motion:reduce)").matches;
  const draw=()=>{const F=FIG[mv],x=q?.8:(1-Math.cos(performance.now()/1000/F.t*Math.PI*2))/2,j=k=>F.a[k].map((v,i)=>v+(F.b[k][i]-v)*x);leg.setAttribute("points",[j("p"),j("k"),j("f"),[j("f")[0]+(mv==="Squats"||mv==="Crunches"?9:3),105]].join(" "));body.setAttribute("points",[j("s"),j("p")].join(" "));arm.setAttribute("points",[j("s"),j("e"),j("w")].join(" "));hd.setAttribute("cx",j("h")[0]);hd.setAttribute("cy",j("h")[1])};draw();
  return{set(m){mv=m;draw()},draw}}

/* ---- the alarm sound, made here so nothing has to download ---- */
function wav(sec,fn){const R=16000,n=sec*R|0,b=new DataView(new ArrayBuffer(44+n*2)),w=(o,t)=>[...t].forEach((c,i)=>b.setUint8(o+i,c.charCodeAt(0)));w(0,"RIFF");b.setUint32(4,36+n*2,true);w(8,"WAVEfmt ");b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,R,true);b.setUint32(28,R*2,true);b.setUint16(32,2,true);b.setUint16(34,16,true);w(36,"data");b.setUint32(40,n*2,true);const A=fn(n,R);for(let i=0;i<n;i++)b.setInt16(44+i*2,Math.max(-1,Math.min(1,A[i]))*32767,true);return URL.createObjectURL(new Blob([b],{type:"audio/wav"}))}
const ringWav=()=>wav(24,(n,R)=>{const A=new Float32Array(n),hit=(t,f,v,d)=>{for(let i=t*R|0,e=Math.min(n,i+d*R|0),k=i;k<e;k++){const x=(k-i)/R,q=Math.min(1,x*200)*Math.exp(-x*3.2/d);A[k]+=v*q*(Math.sin(6.2832*f*x)+.5*Math.sin(6.2832*f*2.01*x)*Math.exp(-x*3)+.25*Math.sin(6.2832*f*3.02*x)*Math.exp(-x*6))}};
  const N=[523,659,784,1047,988,784,659,784];for(let b=0;b<24;b++)hit(b*.5,N[b%8],.12+.3*b/24,1.4);for(let t=12;t<23.8;t+=1)for(const o of[0,.14,.28])hit(t+o,1319,.42,.3),hit(t+o,988,.25,.3);return A});
const hushWav=()=>wav(6,n=>Float32Array.from({length:n},()=>(Math.random()-.5)/9000));
