const NS="http://www.w3.org/2000/svg",sv=(p,t,a,x)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(x!==undefined)e.textContent=x;p.append(e);return e};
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

