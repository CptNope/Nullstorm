// Nullstorm · Ship ultimates: charged signature abilities (one per ship)
const SHOCK=[];
function ultGain(v){if(!P||P.ultT>0)return;if(cr('drain'))v*=0.7;if(ml(4))v*=1.15;const was=P.ult>=100;P.ult=Math.min(100,P.ult+v);if(!was&&P.ult>=100){text(P.x,P.y-40,'ULTIMATE READY','#ffe14a');tone(660,0.3,'triangle',0.08,1320)}}
const shadowPos=()=>[0,1,2].map(i=>{const a=time*2+i*TAU/3;return[P.x+Math.cos(a)*62,P.y+Math.sin(a)*30]});
function ult(){if(state!=='play'||!P||P.ult<100)return;P.ult=0;const id=SHIP.id,u=ULTS[id];banner={a:u.n.toUpperCase(),b:'',t:1.2,c:SHIP.c};sfx.bomb();shake=12;
 if(id==='striker'||id==='warden')P.ultT=6;else if(id==='lancer')P.ultT=4;else if(id==='phantom')P.ultT=5;
 else if(id==='wrecker'){for(let i=0;i<3;i++)SHOCK.push({x:P.x,y:P.y,r:0,delay:i*0.35,hit:new Set()})}
 else if(id==='hive'){for(let i=0;i<30;i++)pb(P.x,P.y,-1.3+2.6*i/29,rnd(300,420),5*dmgMul(),{kind:'missile',home:8,pierce:0,split:0,bounce:0,life:3,r:4,col:'#ffd84a'})}
 else if(id==='oracle')rewind();
 else if(id==='revenant'){for(const e of E){if(e.dead||e.y<-e.r)continue;hurt(e,e.maxhp*(e.boss?0.08:0.34),true);BOLTS.push({x1:P.x,y1:P.y,x2:e.x,y2:e.y,t:0.3})}if(P.hp<P.maxHp)P.hp++;RINGS.push({x:P.x,y:P.y,r:10,R:700,t:0.6,max:0.6,col:'#ff5f5f'})}}
function ultUpdate(dt){if(P.ultT>0){P.ultT-=dt;const id=SHIP.id;
  if(id==='lancer'){const w=46,dmg=dmgMul()*90*dt;beams.push([P.x,P.y-14,0,w,1]);for(const e of E){if(e.dead||e.y>P.y)continue;if(Math.abs(e.x-P.x)<w+e.r)hurt(e,dmg,true)}for(const b of EB)if(!b.dead&&b.y<P.y&&Math.abs(b.x-P.x)<w+b.r)cancelB(b)}
  if(id==='warden')for(const b of EB){if(b.dead)continue;const dx=b.x-P.x,dy=b.y-P.y;if(dx*dx+dy*dy<12100)cancelB(b)}}
 for(const s of SHOCK){if(s.delay>0){s.delay-=dt;continue}s.r+=720*dt;const ro=(s.r+20)**2,ri=Math.max(0,s.r-30)**2;
  for(const b of EB){if(b.dead)continue;const q=(b.x-s.x)**2+(b.y-s.y)**2;if(q<ro&&q>ri)cancelB(b)}
  for(const e of E){if(e.dead||s.hit.has(e))continue;const q=(e.x-s.x)**2+(e.y-s.y)**2;if(q<(s.r+e.r)**2){s.hit.add(e);hurt(e,28*dmgMul(),true)}}
  if(s.r>950)s.dead=1}
 sweep(SHOCK)}
function ultRender(){const id=SHIP.id;
 if(P.ultT>0&&id==='warden'){ctx.fillStyle='rgba(127,255,159,.07)';ctx.strokeStyle=`rgba(127,255,159,${0.5+0.3*Math.sin(time*10)})`;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(P.x,P.y,110,0,TAU);ctx.fill();ctx.stroke()}
 if(P.ultT>0&&id==='phantom'){ctx.globalCompositeOperation='source-over';for(const[x,y]of shadowPos())drawShip(x,y,'#c56bff',0.45);ctx.globalCompositeOperation='lighter'}
 if(P.ultT>0&&id==='striker'){ctx.strokeStyle=`rgba(79,243,255,${0.4+0.3*Math.sin(time*20)})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(P.x,P.y,30+Math.sin(time*20)*3,0,TAU);ctx.stroke()}
 ctx.lineWidth=6;for(const s of SHOCK){if(s.delay>0)continue;ctx.strokeStyle=`rgba(255,138,74,${Math.max(0,1-s.r/950)})`;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,TAU);ctx.stroke()}}
