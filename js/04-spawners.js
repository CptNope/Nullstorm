// Nullstorm · Bullet/enemy spawners, enemy + boss tables, wave builder
// ---------- spawners ----------
function pb(x,y,a,s,dmg,o){if(PB.length>1100)return null;const b={x,y,vx:Math.sin(a)*s,vy:-Math.cos(a)*s,dmg,pierce:(M.pierce||0)+(P.ultT>0&&SHIP.id==='striker'?3:0),bounce:(M.bounce||0)+(M.e_pinball?4:0),home:M.home||0,split:M.split||0,life:2.2,r:4,kind:'n',hits:null,col:'#7ff6ff',tg:null,tgT:0};
 if(o)Object.assign(b,o);if(P.prism>0&&b.kind!=='orbshot'&&b.kind!=='pmine'&&b.kind!=='glaive'){b.home=Math.max(b.home,3);b.pierce+=2;b.col='prism'}PB.push(b);return b}
function eb(x,y,a,s,o){if(EB.length>2200)return null;const b={x,y,vx:Math.sin(a)*s*bspd,vy:-Math.cos(a)*s*bspd,r:4.5,col:'#ff5fa8',gz:0,bt:time};if(o)Object.assign(b,o);EB.push(b);return b}
const aim=(x,y)=>Math.atan2(P.x-x,-(P.y-y));
const ET={warlord:{hp:170,r:32,score:5000,col:'#ff6b6b',shape:'oct',big:1,mini:1},reaver:{hp:130,r:22,score:5000,col:'#d27bff',shape:'dia',big:1,mini:1},reflector:{hp:14,r:17,score:450,col:'#e6ecff',shape:'mirror'},blinker:{hp:8,r:12,score:350,col:'#7ad7ff',shape:'in'},moon:{hp:60,r:16,score:800,col:'#d6ff7a',shape:'oct'},rock:{hp:12,r:20,score:50,col:'#9aa0c8',shape:'hex'},drone:{hp:3,r:13,score:100,col:'#ff4fa0',shape:'dart'},weaver:{hp:5,r:14,score:150,col:'#ffa33f',shape:'wing'},
 spinner:{hp:16,r:18,score:300,col:'#c56bff',shape:'star'},tank:{hp:42,r:26,score:700,col:'#ff5f5f',shape:'hex'},
 sniper:{hp:8,r:14,score:250,col:'#5fffb0',shape:'dia'},carrier:{hp:95,r:36,score:1500,col:'#ffd84a',shape:'oct',big:1},
 layer:{hp:10,r:16,score:350,col:'#7ab8ff',shape:'layer'},bulwark:{hp:32,r:22,score:650,col:'#9dff7a',shape:'pent'},
 splitter:{hp:12,r:20,score:400,col:'#ff8af0',shape:'tri'},shard:{hp:2,r:9,score:60,col:'#ff8af0',shape:'dart'},
 boss:{hp:600,r:46,score:20000,col:'#ff3fa4',shape:'oct',big:1}};
const BOSSES=[
 {n:'HEXARCH',col:'#ff3fa4',col2:'#c56bff',pats2:['spiral','flower','orbs','sweep','fan'],shape:'hexarch',pats:['spiral','fan','flower','curtain','orbs','sweep']},
 {n:'LATTICE',col:'#5fffb0',col2:'#7ab8ff',pats2:['walls','mines','crossfire','gapring','seekers'],shape:'lattice',pats:['walls','crossfire','seekers','mines','stream','gapring']},
 {n:'THE MAW',col:'#ffb04a',col2:'#ff3b3b',pats2:['petal','summon','spiral','gapring','stream'],shape:'maw',pats:['petal','gapring','summon','stream','spiral','orbs']},
 {n:'SERAPH',col:'#7ad7ff',col2:'#ffe14a',shape:'seraph',pats:['wings','rain','lances','halo','seekers','gapring'],pats2:['wings','halo','lances','rain','spiral']},
 {n:'ORRERY',col:'#9dff7a',col2:'#ffd84a',shape:'orrery',pats:['moonfire','gapring','seekers','rain','petal','spiral'],pats2:['moonfire','halo','gapring','stream','spiral']}];
function spawn(type,x,y,o){const d=ET[type];if(type!=='boss')see('e',type);const e={id:eid++,type,x,y,hp:d.hp*hpMul,maxhp:d.hp*hpMul,r:d.r,score:d.score,col:d.col,shape:d.shape,big:d.big,t:0,ft:rnd(0.6,1.6),seed:R()*TAU,rot:0,flash:0,vy:120,sa:0,dir:R()<.5?1:-1};if(o)Object.assign(e,o);
 if(type!=='boss'&&type!=='shard'&&type!=='rock'&&type!=='moon'&&!d.mini&&gmode!=='rush'&&(cr('elite')?R()<0.5:wave>=(ax(3)?3:6)&&R()<Math.min(0.3,(ax(3)?0.11:0.06)+0.012*Math.max(0,wave-6)))){e.elite=pick(['armored','hasty','vengeful','regen']);e.score*=4;if(e.elite==='armored'){e.hp*=3;e.maxhp*=3}}
 E.push(e);return e}
const bossK=n=>gmode==='rush'?n:n/5;
function buildWave(n){return withRng(WRNG,()=>buildWave0(n))}
function buildWave0(n){const q=[];if(gmode==='rush'||n%5===0){q.push({t:1.5,f:()=>spawnBoss(bossK(n))});return q}
 const opts=[['drone',1,4],['weaver',2,5],['spinner',3,4],['layer',3,4],['sniper',4,4],['splitter',5,5],['blinker',6,4],['reflector',9,5],['tank',6,6],['bulwark',7,6],['carrier',8,10]];
 let budget=(10+n*4.5)*(cr('swarm')?1.25:1),t=0.6;
 while(budget>0){const av=opts.filter(o=>n>=o[1]);const o=pick(av);budget-=o[2];const tt=t;
  const g=o[0];
  if(g==='drone'){const x0=rnd(60,W-60),cnt=5;for(let i=0;i<cnt;i++)q.push({t:tt+i*0.17,f:()=>spawn('drone',clamp(x0+rnd(-20,20),20,W-20),-20,{vy:rnd(120,160)})})}
  else if(g==='weaver'){const x0=rnd(140,W-140);for(let i=0;i<4;i++)q.push({t:tt+i*0.35,f:()=>spawn('weaver',x0,-20,{x0,amp:110,seed:0})})}
  else if(g==='spinner'){q.push({t:tt,f:()=>spawn('spinner',rnd(80,W-80),-30,{ty:rnd(110,260),ft:0.4})})}
  else if(g==='sniper'){const off=rnd(60,200);q.push({t:tt,f:()=>{spawn('sniper',W/2-off,-20,{ty:rnd(80,160),ft:1.6});spawn('sniper',W/2+off,-20,{ty:rnd(80,160),ft:2})}})}
  else if(g==='tank'){q.push({t:tt,f:()=>spawn('tank',rnd(90,W-90),-40,{ty:rnd(120,200)})})}
  else if(g==='layer'){const fl=R()<.5;q.push({t:tt,f:()=>spawn('layer',fl?-30:W+30,rnd(90,240),{vx:fl?95:-95,ft:0.5})})}
  else if(g==='splitter'){q.push({t:tt,f:()=>spawn('splitter',rnd(80,W-80),-30)})}
  else if(g==='blinker'){for(let i=0;i<2;i++)q.push({t:tt+i*0.6,f:()=>spawn('blinker',rnd(60,W-60),-20,{ty:rnd(80,200)})})}
  else if(g==='reflector'){const x0=rnd(100,W-100);for(let i=0;i<2;i++)q.push({t:tt+i*0.5,f:()=>spawn('reflector',clamp(x0+(i?70:-70),40,W-40),-20)})}
  else if(g==='bulwark'){q.push({t:tt,f:()=>spawn('bulwark',rnd(90,W-90),-30,{ty:rnd(110,220),sh:1,sht:2.4})})}
  else if(g==='carrier'){q.push({t:tt,f:()=>spawn('carrier',W/2+rnd(-100,100),-60,{ty:150})})}
  t+=Math.max(0.5,1.2-n*0.04)+o[2]*0.16}
 if(n>=(ax(6)?4:7)&&(n%5===2||n%5===4)){const ty=pick(['warlord','reaver']);q.push({t:t*0.45,f:()=>{spawn(ty,W/2,-50,{ty:140});banner={a:'MINIBOSS',b:ty==='warlord'?'Warlord':'Reaver',t:1.6,c:ET[ty].col};sfx.warn()}})}
 q.sort((a,b)=>a.t-b.t);return q}
function spawnBoss(k){const B=BOSSES[(k-1)%BOSSES.length];P.bossHit=0;see('b',B.n);const e=spawn('boss',W/2,-90,{ty:170,pat:0,patT:0,k,fc:1.5,sa:0,ga:0,B,name:B.n,col:B.col,boss:1});e.hp=e.maxhp=520*(1+k*0.9)*(1+0.35*(k-1));if(ax(10)){e.p2=1;e.col=B.col2;e.r*=1.15}boss=e;if(B.shape==='orrery')spawnMoons(e,4,0.12);sfx.warn()}
function nextWave(){if(TRIAL&&wave>=TRIAL.goal){trialWin();return}wave++;let tierBan=null;const nt=nullTier();
 if(nt>RUN.tier){RUN.tier=nt;const pool=CORR.filter(c=>!RUN.corr.includes(c.id)),c=pool.length?pick(pool):null;if(c)RUN.corr.push(c.id);tierBan={a:'NULL TIER '+nt,b:c?c.n+': '+c.d:'The storm deepens',t:2.6,c:'#ff3fa4'};if(nt>=3)ach('tier3');sfx.warn()}
 spawnQ=buildWave(wave);waveT=0;phase='fight';vac=false;
 FIRE=(hz('storm')?1.35:1)*RUN.fire*(cr('haste')?1.15:1);hpMul=(1+(wave-1)*0.14+Math.max(0,wave-10)*0.1)*(hz('iron')?1.5:1)*RUN.hp*(ax(1)?1.15:1);bspd=Math.min(1.75,(1+wave*0.022)*(1+0.12*(M.greed||0)))*(hz('swift')?1.2:1)*RUN.bspd*(ax(8)?1.1:1);P.gemDmg=0;hazReset();
 if(gmode!=='daily'&&wave>=15&&ascL===meta.asc&&meta.asc<10){meta.asc++;saveMeta();toast('Ascension '+meta.asc+' unlocked: '+ASC[meta.asc].n);if(meta.asc>=5)ach('asc5')}
 if(wave>=10)ach('w10');if(wave>=20)ach('w20');if(wave>=10&&heatN()>=3)ach('heat3');
 TURRETS.length=0;for(let i=0;i<(M.sentry||0);i++)TURRETS.push({x:W*(i+1)/(M.sentry+1),y:H-34,ft:rnd(0,0.4)});
 banner=(gmode==='rush'||wave%5===0)?{a:'WARNING',b:BOSSES[(bossK(wave)-1)%BOSSES.length].n+' approaching',t:2.6,c:'#ff3fa4'}:{a:'WAVE '+wave,b:wave===1?'Survive. Then rebuild.':wave%5===1?'Sector '+(sector+1)+(sectorHaz(sector).length?' · '+sectorHaz(sector).map(k=>HZNAME[k]).join(' + '):''):'',t:1.8,c:'#4ff3ff'};
 if(tierBan)banner=tierBan;
 state='play'}
