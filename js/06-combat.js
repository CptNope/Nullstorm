// Nullstorm · Damage, kills, bombs, dash, pickups
// ---------- combat ----------
function hurt(e,dmg,noCrit){if(e.dead||e.y<-e.r||e.trans>0)return;if(cr('armor'))dmg*=0.85;if(e.boss&&e.B&&e.B.shape==='orrery'&&moonsAlive(e)){dmg*=0.25;if(R()<0.15)spark(e.x,e.y,'#d6ff7a',1)}if(!noCrit&&M.crit&&R()<0.12*M.crit){dmg*=3;spark(e.x,e.y,'#ffe14a',3)}e.hp-=dmg;e.flash=0.06;if(e.hp<=0){e.dead=1;killQ.push(e)}}
function nearest(x,y,maxd){let best=null,bd=maxd*maxd;for(const e of E){if(e.dead||e.y<-10)continue;const d=(e.x-x)**2+(e.y-y)**2;if(d<bd){bd=d;best=e}}return best}
function onKill(e){score+=Math.round(e.score*mult*scoreMul());mult=Math.min(32,mult+0.06*(e.big?5:1));multT=2.5;kills++;
 boom(e.x,e.y,e.col,e.r);sfx.boom(e.r>30);if(e.type==='moon')moonDown(e);
 const gn=e.boss?30:e.big?10:e.r>20?4:1;for(let i=0;i<gn;i++)gem(e.x+rnd(-e.r,e.r)*0.5,e.y+rnd(-e.r,e.r)*0.5,e.big?5:2);
 const dm=(1+0.4*(M.greed||0))*(e.big?5:1)*(e.type==='tank'?2:1)*(hz('famine')?0.5:1);
 ultGain(e.boss?30:e.big?6:e.haz?0.6:1.6);
 if(!e.boss&&!e.haz){if(R()<0.045*dm)drop(e.x,e.y,'P');else if(R()<0.016*dm*(ax(5)?0.5:1))drop(e.x,e.y,'H');else if(R()<0.02*dm)drop(e.x,e.y,'B');else if(R()<0.028*dm)drop(e.x,e.y,pick(['OD','TS','PR','PG','SH']))}
 if(ET[e.type]&&ET[e.type].mini){drop(e.x-20,e.y,'P');drop(e.x+20,e.y,pick(['OD','TS','PR','SH','B']));ultGain(20)}
 if(e.elite){drop(e.x,e.y,R()<0.5?'P':pick(['OD','TS','PR','PG','SH','B']));if(e.elite==='vengeful')for(let i=0;i<18;i++)eb(e.x,e.y,i*TAU/18,120,{col:'#ffe14a',r:5})}
 if(cr('spite')&&!e.boss&&!e.haz)for(let i=0;i<8;i++)eb(e.x,e.y,i*TAU/8+R(),110,{col:'#ff3fa4',r:4});
 if(e.type==='splitter')for(let i=0;i<3;i++)spawn('shard',e.x,e.y,{a:i*TAU/3+R(),ft:0});
 if(M.chain)chainArc(e);
 if(M.volatile)explode(e.x,e.y,45+22*M.volatile,(2.5+1.5*M.volatile)*dmgMul(),true);
 if(M.vamp){P.vampK++;if(P.vampK>=55-20*M.vamp){P.vampK=0;if(P.hp<P.maxHp){P.hp++;text(P.x,P.y-30,'+1 HULL','#7fff9f')}}}
 if(M.frenzy){P.frenzy=Math.min(M.e_blood?40:25,P.frenzy+1);P.frenzyT=2}
 if(e.boss)bossDown(e)}
function chainArc(e){let src=e;const hit=new Set([e]);for(let i=0;i<M.chain*2;i++){let best=null,bd=175*175;for(const o of E){if(o.dead||hit.has(o)||o.y<0)continue;const d=(o.x-src.x)**2+(o.y-src.y)**2;if(d<bd){bd=d;best=o}}if(!best)break;hit.add(best);BOLTS.push({x1:src.x,y1:src.y,x2:best.x,y2:best.y,t:0.2});hurt(best,3*dmgMul());src=best}}
function bossDown(e){boss=null;for(const m of E)if(m.type==='moon')m.gone=1;if(e.B&&e.B.shape==='orrery')ach('orrery');shake=22;sector++;P.rerolls++;P.bosses=(P.bosses||0)+1;if(!P.bossHit)ach('flawless');if(gmode==='rush'&&P.bosses>=3)ach('rush3');for(let i=0;i<6;i++)setTimeout(()=>boom(e.x+rnd(-60,60),e.y+rnd(-60,60),pick(['#ff3fa4','#ffe14a','#4ff3ff']),40),i*120);
 for(const b of EB)cancelB(b);drop(e.x-30,e.y,'P');drop(e.x,e.y,'H');drop(e.x+30,e.y,'B');drop(e.x,e.y+30,pick(['OD','PR','SH']));nextBonus=1.6;text(e.x,e.y,'CORE BROKEN','#ffe14a')}
function playerHit(){if(P.inv>0||P.bubble>0||P.dashI>0||(P.ultT>0&&SHIP.id==='phantom'))return;P.bossHit=1;
 if(P.shield>0){P.shield=0;P.shieldT=0;P.inv=1.2;clearRadius(P.x,P.y,150);RINGS.push({x:P.x,y:P.y,r:10,R:150,t:0.4,max:0.4,col:'#4ff3ff'});tone(400,0.3,'triangle',0.1,120);return}
 P.hp--;mult=1;P.inv=2.2;shake=16;sfx.hit();P.shieldT=0;boom(P.x,P.y,'#4ff3ff',20);
 clearRadius(P.x,P.y,M.retal?99999:190);
 if(M.retal){for(let i=0;i<48;i++)pb(P.x,P.y,i*TAU/48,560,3*dmgMul(),{pierce:2,split:0,bounce:0,home:0,col:'#ffe14a'});RINGS.push({x:P.x,y:P.y,r:10,R:600,t:0.6,max:0.6,col:'#ffe14a'})}
 if(P.hp<=0){if(M.phoenix&&!P.revived){P.revived=1;P.hp=P.maxHp;P.inv=3;for(const b of EB)cancelB(b);RINGS.push({x:P.x,y:P.y,r:10,R:900,t:0.9,max:0.9,col:'#ff8a4a'});banner={a:'REBORN',b:'Phoenix Core spent',t:2,c:'#ff8a4a'};sfx.power();return}gameOver()}}
function bomb(){if(state!=='play'||P.bombs<=0)return;P.bombs--;sfx.bomb();shake=18;P.inv=Math.max(P.inv,2);
 if(M.sing){HOLES.push({x:P.x,y:Math.max(140,P.y-260),t:3.2,n:0,k:0});return}
 let n=0;for(const b of EB){if(M.bombsmith&&n<70*M.bombsmith&&R()<0.6){pb(b.x,b.y,rnd(-0.6,0.6),480,1.3*dmgMul(),{home:3,life:2.2,r:3,split:0,bounce:0,pierce:0,col:'#ffe14a'});n++;b.dead=1}else cancelB(b)}
 for(const e of E){hurt(e,(e.boss?18:45)*dmgMul()*0.7,true);if(M.lockdown)e.stun=e.boss?1.5:3}
 RINGS.push({x:P.x,y:P.y,r:10,R:900,t:0.8,max:0.8,col:'#ffffff'})}
function dash(){if(state!=='play'||!M.dash||P.dashCd>0)return;let dx=P.mdx,dy=P.mdy;if(!dx&&!dy)dy=-1;const l=Math.hypot(dx,dy);dx/=l;dy/=l;
 const x0=P.x,y0=P.y;P.x=clamp(P.x+dx*150,12,W-12);P.y=clamp(P.y+dy*150,20,H-20);P.dashI=0.45;P.dashCd=[2.4,2,1.1][M.dash-1];sfx.dash();if(M.e_time){tstop=Math.max(tstop,1.5);RINGS.push({x:P.x,y:P.y,r:10,R:300,t:0.4,max:0.4,col:'#7ab8ff'})}
 if(tp){tp.px+=P.x-x0;tp.py+=P.y-y0;tp.tx+=P.x-x0;tp.ty+=P.y-y0}
 for(let i=0;i<=10;i++){const x=x0+(P.x-x0)*i/10,y=y0+(P.y-y0)*i/10;FX.push({x,y,vx:0,vy:0,life:0.3,max:0.3,col:'#4ff3ff',ghost:1});if(M.dash>=2)TRAILS.push({x,y,t:1.4});if(M.dash>=3)clearRadius(x,y,36)}}
function nova(){const lv=M.capacitor,c=P.charge,n=18+14*lv;for(let i=0;i<n;i++)pb(P.x,P.y,i*TAU/n,520,2.6*c*dmgMul(),{pierce:1+lv,split:0,bounce:0,home:0,col:'#ffe14a'});clearRadius(P.x,P.y,50+55*c*lv);RINGS.push({x:P.x,y:P.y,r:10,R:220*c,t:0.4,max:0.4,col:'#ffe14a'});sfx.power();shake=Math.max(shake,6)}
function collect(u){sfx.pick();const k=u.kind;
 if(k==='P'){if(P.power<4){P.power++;text(P.x,P.y-30,'POWER '+P.power,'#ffe14a')}else{score+=5000;text(P.x,P.y-30,'+5000','#ffe14a')}renderSide()}
 else if(k==='H'){if(RUN.noHeal){score+=3000;text(P.x,P.y-30,'CURSED','#c56bff')}else if(P.hp<P.maxHp){P.hp++;text(P.x,P.y-30,'+1 HULL','#7fff9f')}else score+=3000}
 else if(k==='B'){if(P.bombs<P.maxBombs){P.bombs++;text(P.x,P.y-30,'+1 BOMB','#ff8a4a')}else score+=3000}
 else if(k==='OD'){P.od=6;text(P.x,P.y-30,'OVERDRIVE','#ff3fa4');sfx.power()}
 else if(k==='TS'){tstop=3.5;text(P.x,P.y-30,'TIME STOP','#7ab8ff');sfx.power()}
 else if(k==='PR'){P.prism=7;text(P.x,P.y-30,'PRISM','#ffffff');sfx.power()}
 else if(k==='PG'){for(const b of EB)cancelB(b);text(P.x,P.y-30,'PURGE','#c56bff');RINGS.push({x:P.x,y:P.y,r:10,R:900,t:0.6,max:0.6,col:'#c56bff'})}
 else if(k==='SH'){P.bubble=5;text(P.x,P.y-30,'BUBBLE','#4ff3ff')}}
