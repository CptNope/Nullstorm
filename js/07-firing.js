// Nullstorm · Player weapons
// ---------- firing ----------
function fireFrom(x,y){const d=dmgMul(),sp=M.spread||0;
 if(mode==='pulse'){const n=P.power+1;for(let i=0;i<n;i++)pb(x+(i-(n-1)/2)*9,y-14,0,1000,d);for(let k=1;k<=sp;k++){pb(x,y-8,0.15*k,950,d);pb(x,y-8,-0.15*k,950,d)}}
 else if(mode==='scatter'){const n=7+sp*3+P.power;const w=0.7+sp*0.15;for(let i=0;i<n;i++)pb(x,y-10,(i/(n-1)-0.5)*w+rnd(-0.03,0.03),rnd(650,820),1.2*d,{life:0.42+0.05*sp,r:3.5,col:'#ffb35c'})}
 else if(mode==='rail'){const o={pierce:999,r:5,kind:'rail',split:0,col:'#d6a8ff',life:1};pb(x,y-16,0,2300,11*d,o);for(let k=1;k<=sp;k++){pb(x,y-10,0.12*k,2200,5.5*d,o);pb(x,y-10,-0.12*k,2200,5.5*d,o)}}
 else if(mode==='prism'){const n=1+sp;for(let i=0;i<n;i++)pb(x+(i-(n-1)/2)*12,y-12,(i-(n-1)/2)*0.16,560,d,{kind:'crystal',life:0.55,r:6,split:0,pierce:0,home:0,bounce:0,col:'#e0f7ff'})}
 else if(mode==='glaive'){const n=1+2*sp;for(let i=0;i<n;i++)pb(x,y-12,(i-(n-1)/2)*0.32,1100,3.2*d,{kind:'glaive',pierce:999,split:0,bounce:0,home:0,r:9,life:3,gt:0,spin:R()*6,out:1,reach:0.46+0.03*P.power,col:'#ffd84a'})}
 else if(mode==='flak'){const n=1+sp;for(let i=0;i<n;i++)pb(x+(i-(n-1)/2)*10,y-12,(i-(n-1)/2)*0.12,560,2*d,{kind:'flak',fuse:0.34+rnd(0,0.06),split:0,r:5,col:'#ff8a4a'})}
 else if(mode==='wave'){for(const s of[-1,1])pb(x,y-12,0,760,0.95*d,{kind:'wave',ph:s,wt:0,col:'#9dff7a'});for(let k=1;k<=sp;k++)for(const s of[-1,1])pb(x,y-8,0.2*k*s,740,0.8*d,{kind:'wave',ph:s,wt:0,col:'#9dff7a'})}}
function shoot(dt){
 if(mode==='drone'){beams=[];return}
 if(mode==='laser'){laser(dt);return}beams=[];
 if(mode==='arc'){arcGun(dt);return}
 P.fireT-=dt;let g=0;const base={pulse:0.11,scatter:0.34,rail:0.55,wave:0.085,glaive:0.42,flak:0.38,prism:0.5}[mode];
 while(P.fireT<=0&&g++<4){P.fireT+=base/rateMul();fireFrom(P.x,P.y);if(P.ultT>0&&SHIP.id==='phantom')for(const[sx,sy]of shadowPos())fireFrom(sx,sy);if(M.clone)fireFrom(W-P.x,P.y);P.vol=(P.vol||0)+1;if(M.echo&&P.vol%(M.echo>1?2:3)===0)P.echoT=0.13;
  if(M.rear){const d=dmgMul()*0.8;pb(P.x,P.y+10,Math.PI,800,d);if(M.rear>1){pb(P.x,P.y+10,Math.PI-0.35,780,d);pb(P.x,P.y+10,Math.PI+0.35,780,d)}}sfx.shot()}}
function laser(dt){const lw=6+P.power*2+(M.spread||0)*2,d=dmgMul()*24*(1+0.12*(M.crit||0)*2)*dt*rateMul();beams=[[P.x,P.y-14,0,lw,1]];
 for(let k=1;k<=(M.spread||0);k++){beams.push([P.x,P.y-10,0.2*k,3+P.power,0.55]);beams.push([P.x,P.y-10,-0.2*k,3+P.power,0.55])}
 if(M.clone)beams.push([W-P.x,P.y-14,0,lw,1]);if(M.rear)beams.push([P.x,P.y+10,Math.PI,3+P.power,0.5]);
 for(const[x,y,a,bw,f]of beams){const dx=Math.sin(a),dy=-Math.cos(a);
  for(const e of E){if(e.dead||e.sh)continue;const rx=e.x-x,ry=e.y-y;if(rx*dx+ry*dy<0)continue;if(Math.abs(rx*dy-ry*dx)<e.r+bw)hurt(e,d*f,true)}
  for(const b of EB){if(b.dead||b.r>6)continue;const rx=b.x-x,ry=b.y-y;if(rx*dx+ry*dy<0)continue;if(Math.abs(rx*dy-ry*dx)<b.r+bw*0.6){b.dead=1;if(R()<0.3)spark(b.x,b.y,'#ff9af0',1)}}}
 if(R()<0.3)spark(P.x+rnd(-4,4),P.y-16,'#9ff8ff',1)}
function flakBurst(b){const n=10+2*P.power;for(let i=0;i<n;i++)pb(b.x,b.y,i*TAU/n+R()*0.3,480,0.45*b.dmg,{life:0.32,r:3,split:0,col:'#ffb35c'});explode(b.x,b.y,38,0.6*b.dmg,false);if(SET.fx)spark(b.x,b.y,'#ff8a4a',4)}
function zap(x,y,t,dmg){BOLTS.push({x1:x,y1:y,x2:t.x,y2:t.y,t:0.14});hurt(t,dmg);if(R()<0.4)spark(t.x,t.y,'#bfe8ff',2)}
function zapFrom(x,y){const t=nearest(x,y,400);if(!t)return;const d=3*dmgMul();zap(x,y,t,d);const hit=new Set([t]);let src=t;const jumps=(M.spread||0)+P.power-1;
 for(let i=0;i<jumps;i++){let best=null,bd=150*150;for(const o of E){if(o.dead||hit.has(o)||o.y<0)continue;const q=(o.x-src.x)**2+(o.y-src.y)**2;if(q<bd){bd=q;best=o}}if(!best)break;hit.add(best);zap(src.x,src.y,best,d*0.7);src=best}
 if(time-lastShot>0.09){lastShot=time;tone(rnd(1200,1600),0.04,'sawtooth',0.012,300)}}
function arcGun(dt){P.fireT-=dt;let g=0;while(P.fireT<=0&&g++<3){P.fireT+=0.17/rateMul();zapFrom(P.x,P.y-12);if(M.clone)zapFrom(W-P.x,P.y-12);
 if(M.rear){const t=nearest(P.x,P.y+10,260);if(t&&t.y>P.y)zap(P.x,P.y+10,t,2*dmgMul())}}}
