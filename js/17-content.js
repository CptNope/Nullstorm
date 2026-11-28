// Nullstorm · 0.10 content: the Orrery's moons, the Refractor, Reflectors and Blinkers, the Oracle's Rewind
const RAYS=[];
// ---- Orrery: a core shielded by orbiting moons ----
function moonsAlive(b){for(const e of E)if(e.type==='moon'&&!e.dead&&!e.gone&&e.par===b)return true;return false}
function spawnMoons(b,n,frac){for(let i=0;i<n;i++){const hp=b.maxhp*frac;spawn('moon',b.x,b.y,{par:b,oa:i*TAU/n,orad:b.p2?125:95,hp,maxhp:hp,ft:1+i*0.4})}b.exposed=0}
function moonDown(m){for(let i=0;i<14;i++)eb(m.x,m.y,i*TAU/14,120,{col:'#d6ff7a',r:4});const b=m.par;
 if(b&&!b.dead&&!moonsAlive(b)){b.exposed=1;banner={a:'CORE EXPOSED',b:'Full damage now',t:1.6,c:'#ffe14a'};RINGS.push({x:b.x,y:b.y,r:10,R:220,t:0.5,max:0.5,col:'#ffe14a'})}}
function updMoon(e,dt){const b=e.par;if(!b||b.dead){e.gone=1;return}e.oa+=dt*(b.p2?1.4:0.9);e.x=b.x+Math.cos(e.oa)*e.orad;e.y=b.y+Math.sin(e.oa)*e.orad*0.75;e.rot+=dt*2;
 if(b.trans>0||b.y<b.ty)return;e.ft-=dt*FIRE;if(e.ft<=0){e.ft=b.p2?1.1:1.6;eb(e.x,e.y,aim(e.x,e.y),190,{col:'#d6ff7a',r:4.5})}}
function drawOrrery(e,col,fill){const rr=e.p2?125:95;ctx.strokeStyle=col;ctx.globalAlpha=0.35;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(e.x,e.y,rr,rr*0.75,0,0,TAU);ctx.stroke();ctx.globalAlpha=1;
 poly(SH.oct,e.x,e.y,e.r*0.95,e.rot*0.4,col,fill);poly(SH.hex,e.x,e.y,e.r*0.6,-e.rot,col);
 const sh=moonsAlive(e);ctx.strokeStyle=sh?'rgba(214,255,122,.55)':'rgba(255,225,74,.85)';ctx.lineWidth=sh?3:2;ctx.beginPath();ctx.arc(e.x,e.y,e.r*(sh?1.15:0.4),0,TAU);ctx.stroke();
 ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(e.x,e.y,e.r*0.18*(1+0.2*Math.sin(time*5)),0,TAU);ctx.fill()}
// ---- Refractor: crystals shatter into rays aimed at the nearest enemies ----
function shatter(b){const n=3+2*(M.spread||0)+(P.power-1),d=2.2*b.dmg,t=[];
 for(const e of E){if(e.dead||e.y<-10)continue;const q=(e.x-b.x)**2+(e.y-b.y)**2;if(q<129600)t.push([q,e])}t.sort((a,c)=>a[0]-c[0]);
 const hit=t.slice(0,n);for(const[,e]of hit){RAYS.push({x1:b.x,y1:b.y,x2:e.x,y2:e.y,t:0.18});hurt(e,d)}
 if(!hit.length)for(let i=0;i<n;i++){const a=-Math.PI/2+(i-(n-1)/2)*0.35;RAYS.push({x1:b.x,y1:b.y,x2:b.x+Math.cos(a)*160,y2:b.y+Math.sin(a)*160,t:0.14})}
 for(const q of EB){if(q.dead||q.r>6)continue;const dx=q.x-b.x,dy=q.y-b.y;if(dx*dx+dy*dy<1600)cancelB(q)}if(SET.fx)spark(b.x,b.y,'#e0f7ff',4)}
// ---- Reflector: a mirror plate that bounces shots fired at it from below ----
function updReflector(e,dt){e.y+=45*dt;e.x=clamp(e.x+Math.sin(e.t*0.9+e.seed)*60*dt,30,W-30);if(e.y>H+40)e.gone=1}
const reflects=b=>b.vy<0&&!['rail','glaive','flak','crystal','pmine'].includes(b.kind);
function reflectShot(e,b){e.flash=0.05;if(R()<0.5)eb(b.x,e.y+e.r*0.4,aim(b.x,e.y)+rnd(-0.15,0.15),230,{col:'#ffffff',r:4});spark(b.x,e.y+e.r*0.3,'#ffffff',1)}
// ---- Blinker: telegraphs, teleports beside you, then bursts ----
function updBlinker(e,dt){e.rot+=dt*3;if(e.t>13){e.bl=null;e.y-=160*dt;if(e.y<-40)e.gone=1;return}
 if(e.y<e.ty&&!e.bl&&!e.arr){e.y+=130*dt;return}e.arr=1;e.bt2=(e.bt2==null?1.2:e.bt2)-dt*FIRE;
 if(e.bt2<=0&&!e.bl){let tx,ty,k=0;do{tx=rnd(40,W-40);ty=rnd(60,H*0.6);k++}while(k<12&&Math.hypot(tx-P.x,ty-P.y)<150);e.bl={x:tx,y:ty,t:0.55}}
 if(e.bl){e.bl.t-=dt;if(e.bl.t<=0){e.x=e.bl.x;e.y=e.bl.y;e.bl=null;e.bt2=2.3;spark(e.x,e.y,'#7ad7ff',6);for(let i=0;i<12;i++)eb(e.x,e.y,i*TAU/12+R(),140,{col:'#7ad7ff',r:4.5})}}}
// ---- Oracle: records 3 seconds of history; Rewind jumps back to it ----
function oracleTick(dt){if(!P||SHIP.id!=='oracle')return;P.histT=(P.histT||0)-dt;if(P.histT<=0){P.histT=0.1;(P.hist||(P.hist=[])).push({x:P.x,y:P.y,hp:P.hp,shield:P.shield,bombs:P.bombs});if(P.hist.length>30)P.hist.shift()}}
function rewind(){const h=P.hist||[],s=h[0];if(!s)return;const x0=P.x,y0=P.y;P.x=s.x;P.y=s.y;P.hp=Math.max(P.hp,s.hp);P.shield=Math.max(P.shield,s.shield);P.bombs=Math.max(P.bombs,s.bombs);P.inv=Math.max(P.inv,1.5);
 for(const b of EB)if(b.bt>time-3)cancelB(b);for(const q of h)FX.push({x:q.x,y:q.y,vx:0,vy:0,life:0.6,max:0.6,col:'#9ad7ff',ghost:1});P.hist=[];
 if(tp){const dx=P.x-x0,dy=P.y-y0;tp.px+=dx;tp.py+=dy;tp.tx+=dx;tp.ty+=dy}RINGS.push({x:P.x,y:P.y,r:10,R:300,t:0.5,max:0.5,col:'#9ad7ff'})}
// ---- per-frame hooks ----
function contentUpdate(dt){for(const r of RAYS){r.t-=dt;if(r.t<=0)r.dead=1}sweep(RAYS);oracleTick(dt)}
function contentRender(){ctx.lineCap='round';
 for(const r of RAYS){const a=Math.max(0,r.t/0.18);ctx.strokeStyle=`rgba(224,247,255,${a*0.35})`;ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(r.x1,r.y1);ctx.lineTo(r.x2,r.y2);ctx.stroke();ctx.strokeStyle=`rgba(255,255,255,${a})`;ctx.lineWidth=2;ctx.stroke()}
 for(const b of PB)if(b.kind==='crystal')poly(SH.dia,b.x,b.y,7,time*8,'#e0f7ff');
 for(const e of E){if(e.type==='reflector'&&!e.dead){ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(e.x-e.r*1.15,e.y+e.r*0.32);ctx.lineTo(e.x+e.r*1.15,e.y+e.r*0.32);ctx.stroke()}
  if(e.bl){const k=e.bl.t/0.55;ctx.strokeStyle=`rgba(122,215,255,${0.4+0.4*Math.sin(time*30)})`;ctx.lineWidth=2;ctx.setLineDash([5,5]);ctx.beginPath();ctx.arc(e.bl.x,e.bl.y,10+30*k,0,TAU);ctx.stroke();ctx.setLineDash([])}}
 if(P&&SHIP.id==='oracle'&&P.ult>=100&&P.hist&&P.hist.length>1){ctx.strokeStyle='rgba(154,215,255,.35)';ctx.lineWidth=2;ctx.setLineDash([3,6]);ctx.beginPath();P.hist.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.lineTo(P.x,P.y);ctx.stroke();ctx.setLineDash([]);const q=P.hist[0];ctx.beginPath();ctx.arc(q.x,q.y,9,0,TAU);ctx.stroke()}}
