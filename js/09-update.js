// Nullstorm · Per-frame simulation
// ---------- main update ----------
function sweep(a){let j=0;for(let i=0;i<a.length;i++){const o=a[i];if(!o.dead&&!o.gone)a[j++]=o}a.length=j}
function update(dt){time+=dt;waveT+=dt;P.time=(P.time||0)+dt;shake=Math.max(0,shake-dt*40);if(banner){banner.t-=dt;if(banner.t<=0)banner=null}
 while(spawnQ.length&&spawnQ[0].t<=waveT)spawnQ.shift().f();
 // player
 let dx=(K.arrowright||K.d?1:0)-(K.arrowleft||K.a?1:0),dy=(K.arrowdown||K.s?1:0)-(K.arrowup||K.w?1:0);
 const wasFocus=P.focus;P.focus=!!(K.shift||vFocus||padFocus);if(dx&&dy){dx*=0.7071;dy*=0.7071}
 if(padAx||padAy){dx=padAx;dy=padAy;const pm=Math.hypot(dx,dy);if(pm>1){dx/=pm;dy/=pm}}
 if(tp){const ddx=tp.tx-P.x,ddy=tp.ty-P.y,d=Math.hypot(ddx,ddy),m=Math.min(d,1200*dt);if(d>0.5){P.x+=ddx/d*m;P.y+=ddy/d*m}}
 else{const sp=P.focus?(SHIP.fspd||150):SHIP.spd;P.x+=dx*sp*dt;P.y+=dy*sp*dt}
 P.x=clamp(P.x,12,W-12);P.y=clamp(P.y,20,H-20);P.mdx=dx;P.mdy=dy;
 for(const k of['inv','dashI','dashCd','od','prism','bubble'])P[k]=Math.max(0,P[k]-dt);tstop=Math.max(0,tstop-dt);
 if(P.frenzyT>0){P.frenzyT-=dt}else P.frenzy=Math.max(0,P.frenzy-dt*8);
 if(M.shield&&!P.shield){P.shieldT+=dt;if(P.shieldT>(10-2.5*M.shield)*(ax(9)?1.5:1)){P.shield=1;text(P.x,P.y-30,'SHIELD UP','#4ff3ff')}}
 if(M.capacitor){if(P.focus)P.charge=Math.min(1.6,P.charge+dt);else if(wasFocus){if(P.charge>0.5)nova();P.charge=0}}
 if(P.odMeter>=100){P.odMeter=0;P.od=M.e_reactor?10:5;text(P.x,P.y-30,'OVERDRIVE','#ff3fa4');sfx.power()}
 shoot(dt);ultUpdate(dt);hazUpdate(dt);
 if(M.e_reactor&&P.od>0){P.ringT-=dt;if(P.ringT<=0){P.ringT=0.6;for(let i=0;i<16;i++)pb(P.x,P.y,i*TAU/16+time,600,1.5*dmgMul(),{split:0,bounce:0,col:'#ff3fa4'})}}
 if(P.echoT>0){P.echoT-=dt;if(P.echoT<=0&&mode!=='laser'&&mode!=='drone'){fireFrom(P.x,P.y);if(M.clone)fireFrom(W-P.x,P.y)}}
 if(M.pmine){P.mineT=(P.mineT||0)-dt;if(P.mineT<=0){P.mineT=(1.7-0.3*M.pmine)*(M.e_minefield?0.5:1);pb(P.x,P.y+16,Math.PI+rnd(-0.5,0.5),120,(5+2*M.pmine)*dmgMul(),{kind:'pmine',life:7,r:20,pierce:0,split:0,bounce:0,home:0,col:'#ffe14a'})}}
 for(const t of TURRETS){t.ft-=dt;if(t.ft<=0){const e=nearest(t.x,t.y,700);if(e){t.ft=M.e_fortress?0.22:0.45;t.a=Math.atan2(e.x-t.x,-(e.y-t.y));pb(t.x,t.y-10,t.a,820,1.3*dmgMul(),{split:0,bounce:0,home:0,r:3,col:'#ffd84a',kind:'orbshot'})}else t.ft=0.2}}
 if(M.missile){P.missT-=dt;if(P.missT<=0){P.missT=M.e_swarm?0.65:1.3;for(let i=0;i<M.missile;i++){const s=i%2?1:-1;pb(P.x+s*(14+i*4),P.y,s*(0.7+i*0.15),380,4*dmgMul(),{kind:'missile',home:7,pierce:0,split:0,bounce:0,life:3,r:4,col:'#ff8a4a'})}}}
 // orbitals
 orbs=[];const no=M.orbit||0;for(let i=0;i<no;i++){const a=time*2.6+i*TAU/no;orbs.push([P.x+Math.cos(a)*48,P.y+Math.sin(a)*48])}
 if(M.e_ghost&&M.clone)for(let i=0;i<no;i++){const a=-time*2.6+i*TAU/no;orbs.push([W-P.x+Math.cos(a)*48,P.y+Math.sin(a)*48])}
 if(M.e_tesla&&no){P.teslaT-=dt;if(P.teslaT<=0){P.teslaT=0.45;for(const[x,y]of orbs){const t=nearest(x,y,230);if(t){BOLTS.push({x1:x,y1:y,x2:t.x,y2:t.y,t:0.2});hurt(t,2.5*dmgMul())}}}}
 if(no){P.orbT-=dt;if(P.orbT<=0){P.orbT=0.35;for(const[x,y]of orbs)pb(x,y-6,0,850,0.6*dmgMul(),{r:3,col:'#b8fbff',split:0,kind:'orbshot'})}}
 // player bullets
 for(const b of PB){b.life-=dt;if(b.life<=0){if(b.kind==='crystal')shatter(b);b.dead=1;continue}
  if(b.kind==='pmine'){const k=Math.pow(0.94,dt*60);b.vx*=k;b.vy*=k}
  if(b.kind==='glaive'){b.gt+=dt;b.spin+=dt*18;if(b.out&&b.gt>b.reach){b.out=0;b.hits=null}
   if(!b.out){const gx=P.x-b.x,gy=P.y-b.y,gd=Math.hypot(gx,gy)||1,sp=Math.min(950,Math.hypot(b.vx,b.vy)+1100*dt);b.vx=gx/gd*sp;b.vy=gy/gd*sp;if(gd<22){b.dead=1;continue}}else{const k=Math.pow(0.945,dt*60);b.vx*=k;b.vy*=k}
   for(const q of EB){if(q.dead||q.r>6)continue;const qx=q.x-b.x,qy=q.y-b.y;if(qx*qx+qy*qy<200)cancelB(q)}}
  if(b.kind==='flak'){b.fuse-=dt;if(b.fuse<=0){flakBurst(b);b.dead=1;continue}}
  if(b.kind==='wave'){b.wt+=dt;b.x+=Math.cos(b.wt*11)*b.ph*380*dt}
  if(b.kind==='missile'){const k=1+1.2*dt;b.vx*=k;b.vy*=k;if(R()<0.5)FX.push({x:b.x,y:b.y,vx:rnd(-20,20),vy:rnd(-20,20),life:0.25,max:0.25,col:'#ff8a4a'})}
  if(b.home){b.tgT-=dt;if(b.tgT<=0||!b.tg||b.tg.dead){b.tg=nearest(b.x,b.y,420);b.tgT=0.25}
   if(b.tg){const s=Math.hypot(b.vx,b.vy),ca=Math.atan2(b.vy,b.vx),ta=Math.atan2(b.tg.y-b.y,b.tg.x-b.x);let da=ta-ca;while(da>Math.PI)da-=TAU;while(da<-Math.PI)da+=TAU;const tr=b.home*3*dt;const na=ca+clamp(da,-tr,tr);b.vx=Math.cos(na)*s;b.vy=Math.sin(na)*s}}
  b.x+=b.vx*dt;b.y+=b.vy*dt;
  if(b.x<0||b.x>W){if(b.bounce>0&&b.kind!=='rail'){b.bounce--;b.vx*=-1;b.x=clamp(b.x,0,W);b.life+=0.6;if(M.e_pinball)b.dmg*=1.3}else{b.dead=1;continue}}
  if(b.y<-20){if(b.bounce>0&&b.kind!=='rail'){b.bounce--;b.vy*=-1;b.y=-20;b.life+=0.8;if(M.e_pinball)b.dmg*=1.3}else{b.dead=1;continue}}
  if(b.y>H+30){b.dead=1;continue}
  for(const e of E){if(e.dead||e.y<-e.r)continue;const ddx=e.x-b.x,ddy=e.y-b.y,rr=e.r+b.r;if(ddx*ddx+ddy*ddy>rr*rr)continue;if(b.hits&&b.hits.includes(e))continue;
   if(e.type==='reflector'&&reflects(b)&&b.y>e.y-4){b.dead=1;reflectShot(e,b);break}
   if(b.kind==='crystal'){shatter(b);b.dead=1;break}
   if(e.sh&&b.kind!=='rail'){b.dead=1;spark(b.x,b.y,'#9dff7a',2);break}
   hurt(e,b.dmg);if(R()<0.5)spark(b.x,b.y,b.col==='prism'?'#ffffff':b.col,1);
   if(b.kind==='missile'){explode(b.x,b.y,34,b.dmg*0.5,false);if(M.e_swarm)for(let i=0;i<3;i++)pb(b.x,b.y,R()*TAU,300,b.dmg*0.35,{kind:'micro',home:7,pierce:0,split:0,bounce:0,life:1.2,r:3,col:'#ffb35c',hits:[e]})}
   if(b.cl)explode(b.x,b.y,26,b.dmg*0.8,false);
   if(b.kind==='flak'){flakBurst(b);b.dead=1;break}
   if(b.kind==='pmine'){explode(b.x,b.y,M.e_minefield?150:60+12*M.pmine,b.dmg,true);shake=Math.max(shake,4)}
   if(b.split>0){const a=Math.atan2(b.vx,-b.vy);for(const s of[-0.7,0.7])pb(b.x,b.y,a+s,600,b.dmg*(M.split>1?0.6:0.45),{split:b.split-1,pierce:0,life:0.6,r:2.5,home:b.home,bounce:0,col:b.col,hits:[e],cl:M.e_cluster?1:0})}
   if(b.pierce>0){b.pierce--;(b.hits||(b.hits=[])).push(e)}else{b.dead=1}break}}
 // enemies
 for(const e of E)if(!e.dead)updEnemy(e,e.elite==='hasty'?dt*1.5:dt);
 // trails & holes
 for(const t of TRAILS){t.t-=dt;if(t.t<=0){t.dead=1;continue}for(const e of E){if(e.dead)continue;const ddx=e.x-t.x,ddy=e.y-t.y,rr=28+e.r;if(ddx*ddx+ddy*ddy<rr*rr)hurt(e,16*dmgMul()*dt,true)}}
 for(const h of HOLES){h.t-=dt;h.k=Math.min(1,h.k+dt*3);
  for(const b of EB){if(b.dead)continue;const ddx=h.x-b.x,ddy=h.y-b.y,d=Math.hypot(ddx,ddy);if(d<300){b.vx+=ddx/d*700*dt;b.vy+=ddy/d*700*dt;if(d<26){b.dead=1;h.n++}}}
  for(const e of E){if(e.dead)continue;const ddx=h.x-e.x,ddy=h.y-e.y,d=Math.hypot(ddx,ddy)||1;if(d<260){if(!e.boss){e.x+=ddx/d*90*dt;e.y+=ddy/d*90*dt}hurt(e,30*dmgMul()*dt,true)}}
  if(h.t<=0){h.dead=1;explode(h.x,h.y,180,(25+h.n*0.3)*dmgMul(),true);shake=14;sfx.boom(true)}}
 // enemy bullets
 const wr=M.warp?70+35*M.warp:0,wr2=wr*wr,ar=P.focus&&M.absorb?28+16*M.absorb:0,ar2=ar*ar,gr=P.focus?20:17;
 for(const b of EB){if(b.dead)continue;let f=tstop>0?0:1;const pdx=b.x-P.x,pdy=b.y-P.y,d2=pdx*pdx+pdy*pdy;
  if(wr&&f&&d2<wr2)f*=0.4;
  if(b.acc&&f){const k=1+b.acc*dt;b.vx*=k;b.vy*=k;if(b.vx*b.vx+b.vy*b.vy>90000)b.acc=0}
  if(b.hm>0&&f){b.hm-=dt;const s=Math.hypot(b.vx,b.vy),ca=Math.atan2(b.vy,b.vx),ta=Math.atan2(P.y-b.y,P.x-b.x);let da=ta-ca;while(da>Math.PI)da-=TAU;while(da<-Math.PI)da+=TAU;const na=ca+clamp(da,-1.8*dt,1.8*dt);b.vx=Math.cos(na)*s;b.vy=Math.sin(na)*s}
  if(b.drag&&f){const k=Math.pow(b.drag,dt*60);b.vx*=k;b.vy*=k}
  b.x+=b.vx*dt*f;b.y+=b.vy*dt*f;
  if(b.burst!=null){b.burst-=dt*f;if(b.burst<=0){b.dead=1;for(let i=0;i<b.bn;i++)eb(b.x,b.y,i*TAU/b.bn+R(),130,{col:b.col,r:4});continue}}
  if(cr('rebound')&&!b.rb&&(b.x<0||b.x>W)){b.rb=1;b.vx*=-1;b.x=clamp(b.x,0,W)}
  if(b.x<-30||b.x>W+30||b.y<-40||b.y>H+30){b.dead=1;continue}
  if(ar&&d2<ar2){b.dead=1;P.eaten++;if(M.e_dark)pb(P.x,P.y-6,rnd(-0.6,0.6),520,1.3*dmgMul(),{home:4,split:0,pierce:0,bounce:0,r:3,col:'#c56bff',life:2});if(P.eaten>=60){P.eaten=0;if(P.bombs<P.maxBombs){P.bombs++;text(P.x,P.y-30,'+1 BOMB','#ff8a4a')}else score+=2000}continue}
  const hr=b.r*0.7+3;if(d2<hr*hr){b.dead=1;playerHit();continue}
  if(!b.gz&&d2<(b.r+gr)*(b.r+gr)){b.gz=1;grazes++;ultGain(0.5);if(grazes===500)ach('graze500');if(M.spite&&(M.spite>1||R()<0.5)){const n=M.e_riposte?3:1;for(let i=0;i<n;i++)pb(b.x,b.y,rnd(-0.4,0.4)+(i-(n-1)/2)*0.25,460,(0.8+0.4*M.spite)*dmgMul(),{home:4,split:0,bounce:0,pierce:M.e_riposte?2:0,r:3,col:'#ff9af0',life:1.6})}score+=20*Math.round(mult);if(M.graze)P.odMeter+=2+1.5*M.graze;if(SHIP.graze)P.dashCd=Math.max(0,P.dashCd-0.12);sfx.graze();if(R()<0.5)FX.push({x:b.x,y:b.y,vx:rnd(-50,50),vy:rnd(-50,50),life:0.2,max:0.2,col:'#ffffff'})}
  if(M.e_fortress){let hit=0;for(const t of TURRETS){const tx=b.x-t.x,ty=b.y-t.y;if(tx*tx+ty*ty<2500){hit=1;break}}if(hit){cancelB(b);continue}}
  if(M.e_ghost&&M.clone){const gx=b.x-(W-P.x),gy=b.y-P.y;if(gx*gx+gy*gy<196){b.dead=1;spark(b.x,b.y,'#ff8af0',1);continue}}
  for(const[ox,oy]of orbs){const ddx=b.x-ox,ddy=b.y-oy;if(ddx*ddx+ddy*ddy<(b.r+9)*(b.r+9)){b.dead=1;if(M.deflect){pb(ox,oy,rnd(-0.4,0.4),600,1.6*dmgMul(),{home:4,split:0,pierce:0,bounce:0,r:3,col:'#ff9af0',kind:'orbshot'})}else spark(b.x,b.y,'#b8fbff',2);break}}}
 processKills();
 // gems & pickups
 const mr=M.magnet>=3?9999:(70+65*(M.magnet||0)+(P.focus?30:0))*(1+0.25*perk('magnet'));
 for(const g of G){const ddx=P.x-g.x,ddy=P.y-g.y,d=Math.hypot(ddx,ddy);if(vac||d<mr){const s=vac?900:500;g.x+=ddx/d*s*dt;g.y+=ddy/d*s*dt}else{g.vy=Math.min(140,g.vy+200*dt);g.x+=g.vx*dt;g.y+=g.vy*dt;g.vx*=0.98}
  if(d<16){g.dead=1;if(M.prospect)P.gemDmg=Math.min(0.4*M.prospect,(P.gemDmg||0)+0.004*M.prospect);score+=Math.round(g.v*10*wave*scoreMul()*Math.max(1,mult/2))}else if(g.y>H+20)g.dead=1}
 for(const u of PU){u.t+=dt;const ddx=P.x-u.x,ddy=P.y-u.y,d=Math.hypot(ddx,ddy);if(vac||d<mr*0.8){u.x+=ddx/d*420*dt;u.y+=ddy/d*420*dt}else{u.vy=Math.min(90,u.vy+90*dt);u.x+=u.vx*dt;u.y+=u.vy*dt;if(u.x<14||u.x>W-14)u.vx*=-1}
  if(d<22){u.dead=1;collect(u)}else if(u.y>H+20)u.dead=1}
 // fx
 for(const p of FX){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=0.94;p.vy*=0.94;if(p.life<=0)p.dead=1}
 for(const r of RINGS){r.t-=dt;if(r.t<=0)r.dead=1}for(const b of BOLTS){b.t-=dt;if(b.t<=0)b.dead=1}contentUpdate(dt);for(const t of TXT){t.t-=dt;t.y-=30*dt;if(t.t<=0)t.dead=1}
 for(const a of[PB,E,EB,G,PU,FX,RINGS,BOLTS,TXT,TRAILS,HOLES])sweep(a);
 // multiplier
 multT-=dt;if(multT<=0)mult=Math.max(1,mult-dt*1.5);
 // wave flow
 if(state==='play'&&phase==='fight'&&!spawnQ.length&&!E.some(e=>!e.haz)){phase='clear';clearT=1.7;vac=true;banner={a:'WAVE '+wave+' CLEAR',b:'',t:1.6,c:'#7fff9f'}}
 if(phase==='clear'&&state==='play'){clearT-=dt;if(clearT<=0)openDraft()}
 bgUpdate(dt)}
function processKills(){let g=0;while(killQ.length&&g++<500)onKill(killQ.shift())}
function bgUpdate(dt){for(const s of stars){s.y+=s.z*(state==='play'?120:50)*dt;if(s.y>H){s.y=0;s.x=R()*W}}if(state!=='play')time+=dt}
