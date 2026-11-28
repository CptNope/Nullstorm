// Nullstorm · Enemy and boss behaviour
// ---------- enemy behaviour ----------
const PATS=['spiral','fan','flower','curtain','orbs','sweep'];
function firePat(e,p){const k=e.k;
 if(p==='moonfire'){e.fc=0.5;for(const m of E){if(m.type!=='moon'||m.dead||m.par!==e)continue;const a=Math.atan2(m.x-e.x,-(m.y-e.y));for(const o of[-0.25,0,0.25])eb(m.x,m.y,a+o,170,{col:'#9dff7a',r:4})}if(e.exposed)for(let i=0;i<16;i++)eb(e.x,e.y,i*TAU/16+time,130,{col:'#ffd84a',r:5});return}
 if(p==='spiral'){e.fc=0.06;const arms=Math.min(6,3+k);for(let i=0;i<arms;i++)eb(e.x,e.y,e.sa+i*TAU/arms,150,{col:'#ff4fa0'});e.sa+=0.19;if(k>1)for(let i=0;i<arms;i++)eb(e.x,e.y,-e.sa*0.7+i*TAU/arms,110,{col:'#7a7bff',r:3.5})}
 else if(p==='fan'){e.fc=0.42;const a=aim(e.x,e.y),n=7+2*k;for(let i=0;i<n;i++)eb(e.x,e.y,a+(i-(n-1)/2)*0.11,230,{col:'#ffb04a'})}
 else if(p==='flower'){e.fc=0.5;e.fl=(e.fl||0)+1;const n=26+4*k;for(let i=0;i<n;i++)eb(e.x,e.y,i*TAU/n+(e.fl%2)*Math.PI/n,110,{col:'#c56bff',r:5,acc:0.4})}
 else if(p==='curtain'){e.fc=0.42;const gap=clamp(P.x+Math.sin(time*1.7)*90,60,W-60);for(let x=8;x<W;x+=30){if(Math.abs(x-gap)<55)continue;eb(x,-8,Math.PI,150,{col:'#5fffb0',r:4})}}
 else if(p==='orbs'){e.fc=1.1;const a=aim(e.x,e.y);for(let i=-1;i<=1;i++)eb(e.x,e.y,a+i*0.5,120,{r:11,col:'#ffd84a',burst:1.3,bn:12+2*k})}
 else if(p==='sweep'){e.fc=0.04;const a=Math.PI+Math.sin(time*1.3)*1.25;eb(e.x-30,e.y+10,a,270,{col:'#ff6b6b',r:4});eb(e.x+30,e.y+10,-a,270,{col:'#ff6b6b',r:4})}
 else if(p==='wings'){e.fc=0.05;const sw=Math.sin(time*1.6)*0.9;for(const s of[-1,1])eb(e.x+s*70,e.y+6,Math.PI+s*(0.6+sw*0.5),210,{col:e.p2?'#ffe14a':'#7ad7ff',r:4})}
 else if(p==='rain'){e.fc=0.07;eb(rnd(10,W-10),-8,Math.PI+rnd(-0.12,0.12),rnd(150,230),{col:'#b8f0ff',r:3.5})}
 else if(p==='lances'){e.fc=0.95;const a=aim(e.x,e.y);for(const o of[-0.28,0,0.28])for(let i=0;i<7;i++)eb(e.x,e.y,a+o,250+i*28,{col:'#ffffff',r:5})}
 else if(p==='halo'){e.fc=1.25;for(let i=0;i<30;i++)eb(e.x,e.y,i*TAU/30+e.sa,260,{col:'#ffe14a',r:5,drag:0.955,burst:1.3,bn:4});e.sa+=0.2}
 else if(p==='walls'){e.fc=1.5-0.1*Math.min(4,k);e.ws=!e.ws;const x=e.ws?-6:W+6,gap=rnd(170,H-140);for(let y=70;y<H-20;y+=32){if(Math.abs(y-gap)<52)continue;eb(x,y,e.ws?Math.PI/2:-Math.PI/2,105,{col:'#5fffb0',r:5})}}
 else if(p==='crossfire'){e.fc=0.24;for(const x of[-4,W+4]){const y=clamp(P.y+rnd(-260,40),60,H-40);eb(x,y,Math.atan2(P.x-x,-(P.y-y))+rnd(-0.15,0.15),190,{col:'#9dff7a',r:4})}}
 else if(p==='seekers'){e.fc=0.85;e.sa+=0.5;for(let i=0;i<5;i++)eb(e.x,e.y,e.sa+i*TAU/5,170,{col:'#d6ff7a',r:5,hm:1.6})}
 else if(p==='mines'){e.fc=1.3;for(let i=0;i<5;i++)eb(e.x,e.y,R()*TAU,rnd(160,300),{r:8,col:'#7ab8ff',drag:0.955,burst:1.8,bn:9+k})}
 else if(p==='stream'){e.fc=0.07;const a=aim(e.x,e.y)+Math.sin(time*5)*0.08;eb(e.x,e.y+20,a,300,{col:'#ffffff',r:3.5})}
 else if(p==='gapring'){e.fc=0.75;e.ga+=0.55;const n=44;for(let i=0;i<n;i++){const a=i*TAU/n;let d=Math.abs(((a-e.ga)%TAU+TAU)%TAU);d=Math.min(d,TAU-d);if(d<0.42)continue;eb(e.x,e.y,a,135,{col:e.B.col,r:4.5})}}
 else if(p==='petal'){e.fc=0.62;e.sa+=0.21;for(let q=0;q<8;q++)for(let j=0;j<5;j++)eb(e.x,e.y,e.sa+q*TAU/8+(j-2)*0.05,85+j*28,{col:'#ffb04a',r:4})}
 else if(p==='summon'){e.fc=2.6;if(E.length<14){for(const s of[-1,1]){spawn('drone',e.x+s*60,e.y,{vy:170});spawn('shard',e.x+s*30,e.y+20,{a:Math.PI+s*0.6,ft:0})}}const a=aim(e.x,e.y);for(let i=-4;i<=4;i++)eb(e.x,e.y,a+i*0.12,180,{col:'#ffb04a'})}}
function updBoss(e,dt){e.rot+=dt*(e.p2?1.6:0.8);if(e.y<e.ty){e.y+=90*dt;return}
 if(!e.p2&&e.hp<e.maxhp*0.5){e.p2=1;e.trans=1.6;e.pat=0;e.patT=0;e.fc=1.8;e.r*=1.15;e.col=e.B.col2;for(const b of EB)cancelB(b);shake=20;banner={a:e.name,b:'Second form',t:2,c:e.B.col2};if(e.B.shape==='orrery')spawnMoons(e,4,0.08);sfx.warn();RINGS.push({x:e.x,y:e.y,r:20,R:420,t:0.8,max:0.8,col:'#ffffff'})}
 if(e.trans>0){e.trans-=dt;e.rot+=dt*6;if(R()<0.5)spark(e.x+rnd(-40,40),e.y+rnd(-40,40),'#ffffff',1);return}
 e.x=W/2+Math.sin(e.t*(e.p2?0.6:0.45))*(e.p2?160:130);
 e.patT+=dt;const pats=e.p2?e.B.pats2:e.B.pats,avail=e.p2?pats.length:Math.min(pats.length,3+e.k);if(e.patT>(e.p2?5.5:7)){e.patT=0;e.pat=(e.pat+1)%avail;e.fc=0.9}
 e.fc-=dt*FIRE*(e.p2?1.2:1)*(ax(4)?1.15:1);if(e.fc<=0)firePat(e,pats[e.pat]);
 if(e.hp<e.maxhp*0.35){e.fc2=(e.fc2||0)-dt;if(e.fc2<=0){e.fc2=0.75;const a=aim(e.x,e.y);for(let i=-3;i<=3;i++)eb(e.x,e.y,a+i*0.14,220,{col:'#ffffff',r:4})}}}
function updEnemy(e,dt){e.t+=dt;e.flash-=dt;if(e.elite==='regen'&&e.hp<e.maxhp)e.hp=Math.min(e.maxhp,e.hp+e.maxhp*0.06*dt);let T=e.type;if(e.stun>0){e.stun-=dt;T='_'}
 if(T==='drone'){e.y+=e.vy*dt;e.x+=Math.sin(e.t*2.2+e.seed)*70*dt;e.ft-=dt*FIRE;if(e.ft<=0&&e.y>20&&e.y<H*0.7){e.ft=rnd(1.4,2.4);const a=aim(e.x,e.y);if(wave>=4)for(let i=-1;i<=1;i++)eb(e.x,e.y,a+i*0.2,190);else eb(e.x,e.y,a,190)}if(e.y>H+40)e.gone=1}
 else if(T==='weaver'){e.y+=60*dt;e.x=e.x0+Math.sin(e.t*1.5+e.seed)*e.amp;e.ft-=dt*FIRE;if(e.ft<=0&&e.y>0){e.ft=1.7;const n=4+Math.min(4,wave>>2);for(let i=0;i<n;i++)eb(e.x,e.y,Math.PI+(i-(n-1)/2)*0.22,160,{col:'#ffb04a'})}if(e.y>H+40)e.gone=1}
 else if(T==='spinner'){e.rot+=dt*3*e.dir;if(e.t<7){if(e.y<e.ty)e.y+=120*dt;else{e.ft-=dt*FIRE;if(e.ft<=0){e.ft=0.1;const arms=3+(wave>7?1:0);for(let i=0;i<arms;i++)eb(e.x,e.y,e.sa+i*TAU/arms,135,{col:'#d27bff'});e.sa+=0.26*e.dir}}}else{e.y-=90*dt;if(e.y<-50)e.gone=1}}
 else if(T==='tank'){e.rot+=dt*0.6;if(e.y<e.ty)e.y+=50*dt;e.ft-=dt*FIRE;if(e.ft<=0&&e.y>30&&e.t<14){e.ft=1.8;const n=14+Math.min(14,wave);e.off=(e.off||0)+0.5;for(let i=0;i<n;i++)eb(e.x,e.y,e.off+i*TAU/n,115,{r:6,col:'#ff6b6b'})}if(e.t>14){e.y+=70*dt;if(e.y>H+50)e.gone=1}}
 else if(T==='sniper'){if(e.t>10){e.y-=140*dt;e.lk=0;if(e.y<-40)e.gone=1}else if(e.y<e.ty)e.y+=150*dt;else{e.ft-=dt*FIRE;if(e.ft<=0.7&&!e.lk){e.lk=1;e.la=aim(e.x,e.y)}if(e.ft<=0){e.ft=2.6;e.lk=0;for(let i=0;i<6;i++)eb(e.x,e.y,e.la,260+i*35,{col:'#6fffb8'})}}}
 else if(T==='carrier'){e.rot+=dt*0.3;if(e.y<e.ty)e.y+=40*dt;e.x+=Math.sin(e.t*0.5)*30*dt;e.ft-=dt*FIRE;if(e.ft<=0&&e.y>40&&e.t<18){e.ft=2.2;e.n=(e.n||0)+1;if(e.n%2){spawn('drone',e.x-30,e.y,{vy:150});spawn('drone',e.x+30,e.y,{vy:150})}else for(let i=0;i<24;i++){eb(e.x,e.y,i*TAU/24+e.n*0.1,110,{col:'#ffd84a',r:5});eb(e.x,e.y,i*TAU/24,80,{col:'#ffd84a',r:3.5})}}if(e.t>18){e.y+=50*dt;if(e.y>H+60)e.gone=1}}
 else if(T==='layer'){e.x+=e.vx*dt;e.y+=Math.sin(e.t*2)*20*dt;e.ft-=dt*FIRE;if(e.ft<=0&&e.x>10&&e.x<W-10){e.ft=0.75;eb(e.x,e.y,0,0,{r:7,col:'#7ab8ff',burst:2.2,bn:8,vx:0,vy:25})}if(e.t>1&&(e.x<-50||e.x>W+50))e.gone=1}
 else if(T==='splitter'){e.rot+=dt*1.5;e.y+=55*dt;e.x+=Math.sin(e.t*1.2+e.seed)*50*dt;e.ft-=dt*FIRE;if(e.ft<=0&&e.y>20){e.ft=2;const a=aim(e.x,e.y);for(let i=-1;i<=1;i++)eb(e.x,e.y,a+i*0.3,130,{col:'#ff8af0',r:5})}if(e.y>H+40)e.gone=1}
 else if(T==='shard'){if(e.t<0.45){e.x+=Math.sin(e.a)*170*dt;e.y-=Math.cos(e.a)*170*dt;e.rot=e.a+Math.PI}else{if(!e.lk2){e.lk2=1;e.la=aim(e.x,e.y);e.sp=110;e.rot=e.la+Math.PI}e.sp=Math.min(430,e.sp+520*dt);e.x+=Math.sin(e.la)*e.sp*dt;e.y-=Math.cos(e.la)*e.sp*dt}if(e.t>1&&(e.x<-40||e.x>W+40||e.y<-60||e.y>H+40))e.gone=1}
 else if(T==='bulwark'){e.rot+=dt*0.8;if(e.t>16){e.sh=0;e.y+=70*dt;if(e.y>H+50)e.gone=1}else{if(e.y<e.ty)e.y+=60*dt;e.sht-=dt*FIRE;if(e.sht<=0){if(e.sh){e.sh=0;e.sht=1.7;const a=aim(e.x,e.y);for(let i=-2;i<=2;i++)eb(e.x,e.y,a+i*0.16,200,{col:'#9dff7a'});for(let i=0;i<12;i++)eb(e.x,e.y,i*TAU/12,100,{col:'#9dff7a',r:5})}else{e.sh=1;e.sht=2.4}}}}
 else if(T==='warlord'){e.rot+=dt*0.5;if(e.t>28){e.y-=80*dt;if(e.y<-60)e.gone=1}else{if(e.y<e.ty)e.y+=60*dt;else e.x=W/2+Math.sin(e.t*0.7)*170;e.ft-=dt*FIRE;
  if(e.ft<=0&&e.y>40){e.n=(e.n||0)+1;e.ft=e.n%3?0.9:1.6;if(e.n%3){const a=aim(e.x,e.y);for(let i=-4;i<=4;i++)eb(e.x,e.y,a+i*0.13,200,{col:'#ff6b6b'})}else for(let i=0;i<28;i++)eb(e.x,e.y,i*TAU/28+e.n,110,{col:'#ff6b6b',r:6})}}}
 else if(T==='reaver'){e.rot+=dt*4;if(e.t>26){e.y-=150*dt;e.lk=0;if(e.y<-60)e.gone=1}else if(!e.st&&e.y<e.ty)e.y+=120*dt;else{if(!e.st){e.st='hover';e.sT=1.2}e.sT-=dt;
  if(e.st==='hover'){e.ft-=dt*FIRE;if(e.ft<=0){e.ft=0.5;const a=aim(e.x,e.y);for(let i=-2;i<=2;i++)eb(e.x,e.y,a+i*0.2,180,{col:'#d27bff'})}
   if(e.sT<=0){e.st='lock';e.sT=0.65;e.tx=clamp(P.x+rnd(-40,40),40,W-40);e.tyy=clamp(P.y-rnd(60,160),60,H*0.6);e.lk=1;e.la=Math.atan2(e.tx-e.x,-(e.tyy-e.y))}}
  else if(e.st==='lock'){if(e.sT<=0){e.st='dash';e.lk=0;e.dd=0}}
  else if(e.st==='dash'){const dx=e.tx-e.x,dy=e.tyy-e.y,d=Math.hypot(dx,dy);if(d<4){e.st='hover';e.sT=1.3;e.ft=0.3}else{const m=Math.min(d,950*dt);e.x+=dx/d*m;e.y+=dy/d*m;e.dd+=m;if(e.dd>28){e.dd=0;eb(e.x,e.y,0,0,{vx:0,vy:0,r:5,col:'#d27bff',burst:0.9,bn:5})}}}}}
 else if(T==='reflector')updReflector(e,dt);
 else if(T==='blinker')updBlinker(e,dt);
 else if(T==='moon')updMoon(e,dt);
 else if(T==='rock'){e.y+=e.vy*dt;e.x+=e.vx*dt;e.rot+=e.spin*dt;if(e.y>H+40)e.gone=1}
 else if(T==='boss')updBoss(e,dt);
 if(!e.dead&&!e.gone&&e.y>0){const dx=e.x-P.x,dy=e.y-P.y,rr=e.r*0.7+4;if(dx*dx+dy*dy<rr*rr){playerHit();if(!e.boss)hurt(e,12)}}}
