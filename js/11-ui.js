// Nullstorm · Overlays: draft, anomalies, hangar, settings, title
// ---------- UI ----------
const ovs=['ovTitle','ovDraft','ovPause','ovOver','ovHangar','ovSet','ovEvent','ovRec','ovCodex','ovTrials'];let lastRun=0;
function show(id){for(const o of ovs)$('#'+o).classList.toggle('on',o===id)}
function hint(u){if(u.evo)return 'Fuses '+Object.keys(u.need).map(k=>byId[k].n).join(' + ');const e=EVO.find(v=>v.need[u.id]&&!M[v.id]);return e?'Evolves into '+e.n+' with '+Object.keys(e.need).filter(k=>k!==u.id).map(k=>byId[k].n).join(' + '):''}
function drawCards(){for(const u of choices)see('u',u.id);$('#cards').innerHTML=choices.map((u,i)=>{const l=M[u.id]||0,lv=u.evo?'Evolution':u.mode?'Weapon swap':u.max>1?`Lv ${l+1} / ${u.max}`:'Unique',h=hint(u);
  return `<button class="card${u.evo?' evo':''}" data-i="${i}" style="--rc:${RAR[u.r].c}"><span class="k">${i+1}</span><span class="cn">${u.n}</span><span class="cr">${u.evo?'':RAR[u.r].n+' · '}${lv}</span><span class="cd">${u.d(l)}</span>${h?`<span class="ev">${h}</span>`:''}</button>`}).join('');
 const rb=$('#bReroll');rb.textContent=`Reroll (R) · ${P.rerolls} left`;rb.disabled=P.rerolls<=0;
 const bb=$('#bBanish');bb.style.display=P.banish>0||banMode?'':'none';bb.textContent=banMode?'Pick a card to banish…':`Banish (B) · ${P.banish} left`;bb.classList.toggle('warn',banMode);
 $('#bSkip').textContent=P.hp<P.maxHp?'Skip: repair 1 hull (0)':P.bombs<P.maxBombs?'Skip: +1 bomb (0)':'Skip: +5000 (0)';markSel()}
function openDraft(){if(TRIAL&&wave>=TRIAL.goal){trialWin();return}if(tr('noDraft')){afterDraft();return}banMode=false;curBonus=nextBonus;nextBonus=0;choices=rollDraft(curBonus);if(!choices.length){nextWave();return}state='draft';sel=0;sfx.draft();
 $('#dTitle').textContent=wave===0?'Outfit your ship':curBonus?'Core broken':'Wave '+wave+' clear';
 $('#dSub').textContent=curBonus?'Rarer upgrades and evolutions favoured · 1 / 2 / 3':'Choose an upgrade · 1 / 2 / 3 or click';
 drawCards();show('ovDraft')}
function markSel(){document.querySelectorAll('.card').forEach((c,i)=>c.classList.toggle('sel',i===sel))}
function choose(i){if(state!=='draft'||!choices[i])return;if(banMode){banish(i);return}const u=choices[i];take(u);sfx.power();afterDraft();if(u.evo){banner={a:'EVOLVED',b:u.n,t:2.2,c:'#ffe14a'}}}
function banish(i){const u=choices[i];BAN.add(u.id);P.banish--;banMode=false;const pool=eligible().filter(v=>!choices.includes(v));if(pool.length)choices[i]=pick(pool);else choices.splice(i,1);sel=0;tone(200,0.2,'sawtooth',0.06,80);if(!choices.length){afterDraft();return}drawCards()}
function toggleBan(){if(state!=='draft'||(P.banish<=0&&!banMode))return;banMode=!banMode;drawCards()}
function afterDraft(){show(null);if(gmode!=='rush'&&wave%5===3&&!tr('noDraft'))openEvent();else nextWave()}
function openEvent(){const pool=EVENTS.filter(v=>{try{return v.ok()}catch(e){return false}});evChoices=[];withRng(DRNG,()=>{while(evChoices.length<3&&pool.length)evChoices.push(pool.splice((R()*pool.length)|0,1)[0])});
 if(!evChoices.length){nextWave();return}state='event';evSel=0;tone(150,0.5,'sawtooth',0.06,300);
 $('#evCards').innerHTML=evChoices.map((v,i)=>`<button class="card" data-i="${i}" style="--rc:#ff8a4a"><span class="k">${i+1}</span><span class="cn">${v.n}</span><span class="cr">Risk and reward</span><span class="cd">${v.d}</span></button>`).join('');show('ovEvent');markEv()}
function markEv(){document.querySelectorAll('#evCards .card').forEach((c,i)=>c.classList.toggle('sel',i===evSel))}
function chooseEvent(i){if(state!=='event'||!evChoices[i])return;const v=evChoices[i];v.go();RUN.taken.push(v.n);sfx.power();show(null);renderSide();nextWave()}
function skipEvent(){if(state!=='event')return;show(null);nextWave()}
$('#evCards').addEventListener('click',e=>{const c=e.target.closest('.card');if(c)chooseEvent(+c.dataset.i)});$('#bEvSkip').onclick=skipEvent;
function reroll(){if(state!=='draft'||P.rerolls<=0)return;P.rerolls--;choices=rollDraft(curBonus);sel=0;sfx.draft();drawCards();renderSide()}
function skipDraft(){if(state!=='draft')return;if(P.hp<P.maxHp)P.hp++;else if(P.bombs<P.maxBombs)P.bombs++;else score+=5000;sfx.pick();afterDraft()}
$('#cards').addEventListener('click',e=>{const c=e.target.closest('.card');if(c)choose(+c.dataset.i)});
$('#bReroll').onclick=reroll;$('#bBanish').onclick=toggleBan;$('#bSkip').onclick=skipDraft;
function renderSide(){$('#evos').innerHTML=EVO.map(v=>`<li class="${M[v.id]?'got':''}"><b>${v.n}</b> · ${Object.entries(v.need).map(([k,n])=>byId[k].n+(n>1?' '+n:'')).join(' + ')}</li>`).join('');
 if(!P)return;const items=UP.filter(u=>M[u.id]).map(u=>`<li style="--rc:${RAR[u.r].c}"><b>${u.n}</b><span>${u.evo?'evolved':u.mode?'weapon':u.max>1?'Lv '+M[u.id]:'✓'}</span></li>`).join('');
 const anom=RUN.taken.map(n=>`<li style="--rc:#ff8a4a"><b>${n}</b><span>anomaly</span></li>`).join('')+RUN.corr.map(id=>{const c=CORR.find(x=>x.id===id);return `<li style="--rc:#ff3fa4"><b>${c.n}</b><span>corruption</span></li>`}).join('');const html=(items+anom)||'<li class="empty">No upgrades yet. Clear a wave to draft one.</li>';$('#build').innerHTML=html;$('#overBuild').innerHTML=items+anom;
 $('#stats').innerHTML=`<span>Ship</span><b style="color:${SHIP.c}">${SHIP.n}</b><span>Weapon</span><b>${MODEN[mode]}</b><span>Power</span><b>${P.power} / 4</b><span>Damage</span><b>×${dmgMul().toFixed(2)}</b><span>Fire rate</span><b>×${rateMul().toFixed(2)}</b><span>Hull</span><b>${P.maxHp}</b><span>Bombs</span><b>${P.maxBombs}</b><span>Rerolls</span><b>${P.rerolls}</b><span>Sector</span><b>${sector+1}</b><span>Mode</span><b>${gmode==='rush'?'Boss Rush':gmode==='daily'?'Daily':'Standard'}</b><span>Heat</span><b>${heatN()} · ×${heatMul().toFixed(2)}</b><span>Shards</span><b style="color:#6fffd8">${meta.shards}</b>`+(ax(1)?`<span>Ascension</span><b style="color:#ff8af0">${ascL}</b>`:'')+(nullTier()?`<span>Null tier</span><b style="color:#ff3fa4">${nullTier()}</b>`:'')}
function renderShips(){$('#ships').innerHTML=SHIPS.map((s,i)=>{const lk=shipLocked(s);return `<button class="ship${i===shipSel?' sel':''}${lk?' lock':''}" data-i="${i}" style="--sc:${s.c}"><b>${s.n}</b><span>${lk?'Locked':'Mastery '+mlvl(s.id)+(best[s.id]?' · wave '+best[s.id]:'')}</span></button>`}).join('');
 const S=SHIPS[shipSel],lk=shipLocked(S);$('#shipDesc').textContent=lk?'Locked. '+ACH.find(a=>a.id===S.lock).d+' to unlock. '+S.d:S.d+' Ultimate: '+ULTS[S.id].n+', '+ULTS[S.id].d+'.'+masteryTxt(S.id);
 const pnt=$('#bPaint');pnt.hidden=lk||gmode==='daily'||mlvl(S.id)<1;pnt.textContent='Paint: '+(meta.paint[S.id]?'Mastery':'Classic');pnt.style.color=meta.paint[S.id]?ALTC[S.id]:S.c;$('#bStart').disabled=lk&&gmode!=='daily';
 const daily=gmode==='daily';$('#ships').style.display=daily?'none':'';$('#heatBox').style.display=daily?'none':'';
 ascL=Math.min(ascL,meta.asc);$('#ascRow').style.display=daily||meta.asc<1?'none':'';$('#ascDn').disabled=ascL<=0;$('#ascUp').disabled=ascL>=meta.asc;
 $('#ascTxt').textContent=ascL?`Ascension ${ascL} · score and shards ×${ascMul().toFixed(2)}`:`Ascension off · ${meta.asc} unlocked`;
 $('#ascDesc').textContent=ascL?ASC.slice(1,ascL+1).map(a=>a.n).join(' · ')+'. Newest: '+ASC[ascL].d+'.':'Reach wave 15 at your highest Ascension to unlock the next.';
 if(daily){DAILY=dailyCfg();const DS=SHIPS[DAILY.ship],db=store.get('ns_daily',{})||{};$('#shipDesc').textContent=`Today's run: ${DS.n} with ${MODEN[DAILY.mode]}, starting with ${DAILY.ups.map(id=>byId[id].n).join(' and ')}. Heat: ${HEAT.filter(h=>DAILY.heatObj[h.id]).map(h=>h.n).join(' + ')}. Waves and draft offers are seeded for the day; shards ×1.5.`+(db.key===DAILY.key?` Today's best: ${(+db.best||0).toLocaleString()} over ${+db.tries|0} ${(+db.tries|0)===1?'try':'tries'}.`:'')}
 document.querySelectorAll('#modes button').forEach(b=>b.classList.toggle('on',b.dataset.m===gmode));
 $('#heats').innerHTML=HEAT.map(h=>`<button class="heat${heat[h.id]?' on':''}" data-h="${h.id}"><b>${h.n}</b>${h.d} · +${Math.round(h.b*100)}%</button>`).join('');
 $('#heatSum').textContent=`Heat · ${heatN()} active · score and shards ×${heatMul().toFixed(2)}`;
 $('#tHi').textContent=(hi?'High score '+hi.toLocaleString()+' · ':'')+meta.shards+' shards'}
$('#modes').addEventListener('click',e=>{const b=e.target.closest('button');if(b){gmode=b.dataset.m;store.set('ns_mode',gmode);renderShips()}});
$('#heats').addEventListener('click',e=>{const b=e.target.closest('.heat');if(b){const id=b.dataset.h;if(heat[id])delete heat[id];else heat[id]=1;store.set('ns_heat',heat);renderShips()}});
function renderHangar(){$('#hShards').textContent=meta.shards+' shards to spend';
 const perks=PERKS.map(k=>{const l=perk(k.id),mx=k.cost.length,c=k.cost[l];return `<button class="hi${l>=mx?' done':''}" data-p="${k.id}" ${l>=mx||meta.shards<c?'disabled':''}><b>${k.n}</b><small>${k.d}</small><i>${l>=mx?'Owned'+(mx>1?' · max':''):(mx>1?`Lv ${l} / ${mx} · `:'')+c+' shards'}</i></button>`}).join('');
 const lics=UP.filter(u=>u.lic).map(u=>{const own=meta.lic[u.id];return `<button class="hi${own?' done':''}" data-l="${u.id}" ${own||meta.shards<u.lic?'disabled':''}><b>${u.n}</b><small>${u.d(0)}</small><i>${own?'Licensed: in the draft pool':u.lic+' shards'}</i></button>`}).join('');
 const achs=ACH.map(a=>`<div class="hi${meta.ach[a.id]?' done':''}"><b>${meta.ach[a.id]?'✓ ':''}${a.n}</b><small>${a.d}</small><i>${a.r}</i></div>`).join('');
 $('#hangar').innerHTML=`<div><h4>Permanent perks</h4><div class="hitems">${perks}</div></div><div><h4>Upgrade licences: add new upgrades to the draft pool</h4><div class="hitems">${lics}</div></div><div><h4>Achievements</h4><div class="hitems">${achs}</div></div>`}
$('#hangar').addEventListener('click',e=>{const b=e.target.closest('button.hi');if(!b||b.disabled)return;
 if(b.dataset.p){const k=PERKS.find(x=>x.id===b.dataset.p),l=perk(k.id),c=k.cost[l];if(c==null||meta.shards<c)return;meta.shards-=c;meta.perks[k.id]=l+1}
 else if(b.dataset.l){const u=byId[b.dataset.l];if(meta.lic[u.id]||meta.shards<u.lic)return;meta.shards-=u.lic;meta.lic[u.id]=1}
 saveMeta();sfx.power();renderHangar()});
$('#bHangar').onclick=()=>{audioInit();renderHangar();show('ovHangar')};$('#bHBack').onclick=()=>{renderShips();show('ovTitle')};
let setFrom='ovTitle',resetArm=0;
function openSet(from){setFrom=from;$('#sMus').value=SET.mus;$('#sSfx').value=SET.sfx;$('#sShake').checked=!!SET.shake;$('#sFx').checked=!!SET.fx;$('#sSpd').value=String(SET.speed||1);$('#sHc').checked=!!SET.hc;$('#sHit').checked=!!SET.hitbox;resetArm=0;$('#bReset').textContent='Reset all progress';show('ovSet')}
const saveSet=()=>{store.set('ns_set',SET);applyVol()};
$('#sMus').oninput=e=>{SET.mus=+e.target.value;saveSet()};$('#sSfx').oninput=e=>{SET.sfx=+e.target.value;saveSet();tone(660,0.06,'triangle',0.08)};
$('#sShake').onchange=e=>{SET.shake=e.target.checked?1:0;saveSet()};$('#sFx').onchange=e=>{SET.fx=e.target.checked?1:0;saveSet()};
$('#sSpd').onchange=e=>{SET.speed=+e.target.value||1;saveSet()};$('#sHc').onchange=e=>{SET.hc=e.target.checked?1:0;saveSet()};$('#sHit').onchange=e=>{SET.hitbox=e.target.checked?1:0;saveSet()};
$('#bSet1').onclick=()=>{audioInit();openSet('ovTitle')};$('#bSet2').onclick=()=>openSet('ovPause');$('#bSBack').onclick=()=>{if(setFrom==='ovTitle')renderShips();show(setFrom)};
$('#bReset').onclick=()=>{if(!resetArm){resetArm=1;$('#bReset').textContent='Click again to erase shards, unlocks and records';return}
 meta.shards=0;meta.perks={};meta.lic={};meta.ach={};meta.seen={};meta.mxp={};meta.paint={};meta.trials={};meta.stats={};meta.asc=0;ascL=0;store.set('ns_asc',0);store.set('ns_daily',{});saveMeta();for(const k in best)delete best[k];store.set('ns_best',best);hi=0;store.set('ns_hi',0);store.set('ns_runs',[]);if(shipLocked(SHIPS[shipSel]))shipSel=0;resetArm=0;$('#bReset').textContent='Progress erased';toast('All progress erased')};
function selShip(i){if(state!=='title')return;shipSel=(i+SHIPS.length)%SHIPS.length;SHIP=SHIPS[shipSel];store.set('ns_ship',shipSel);renderShips();tone(500+shipSel*80,0.06,'triangle',0.05)}
$('#ships').addEventListener('click',e=>{const b=e.target.closest('.ship');if(b){audioInit();selShip(+b.dataset.i)}});
function reset(){const daily=gmode==='daily';if(TRIAL)SHIP=SHIPS.find(s=>s.id===TRIAL.ship);else if(daily){DAILY=dailyCfg();SHIP=SHIPS[DAILY.ship]}else SHIP=SHIPS[shipSel];if(!daily&&!TRIAL&&shipLocked(SHIP))return;
 DRNG=daily?mulberry32(DAILY.key*7+1):null;WRNG=daily?mulberry32(DAILY.key*13+2):null;M={...SHIP.start};mode=daily?DAILY.mode:(TRIAL&&TRIAL.weapon)||SHIP.mode;if(byId['m_'+mode]&&mode!=='pulse')M['m_'+mode]=1;FIRE=hz('storm')?1.35:1;BAN=new Set();banMode=false;RUN={hp:1,bspd:1,fire:1,dmg:1,noHeal:0,taken:[],corr:[],tier:0};
 const mh=Math.max(1,Math.min(hullCap(),SHIP.hp+perk('hull'))-(ax(7)?1:0)),mb=Math.max(1,SHIP.bombs+perk('bomb')-(ax(9)?1:0));P={x:W/2,y:H-120,hp:mh,maxHp:mh,shield:M.shield?1:0,shieldT:0,inv:1.5,bombs:mb,maxBombs:mb,power:1+perk('power')+(ml(3)?1:0),time:0,banish:2*perk('banish'),bosses:0,revived:0,fireT:0,dashCd:0,dashI:0,charge:0,focus:false,eaten:0,vampK:0,od:0,odMeter:0,frenzy:0,frenzyT:0,missT:1,orbT:0,teslaT:0,ringT:0,prism:0,bubble:0,mdx:0,mdy:0,hist:[],histT:0,ult:ml(4)?50:0,ultT:0,rerolls:Math.max(0,2+perk('reroll')-(ax(2)?1:0)+(ml(2)?1:0))};TURRETS.length=0;SHOCK.length=0;
 for(const a of[E,PB,EB,G,PU,FX,RINGS,BOLTS,TXT,TRAILS,HOLES])a.length=0;killQ=[];orbs=[];beams=[];
 score=0;mult=1;multT=0;kills=0;grazes=0;wave=0;sector=0;boss=null;tstop=0;nextBonus=0;shake=0;show(null);if(daily)for(const id of DAILY.ups)take(byId[id]);if(ml(5))take(byId[SIG[SHIP.id]]);if(TRIAL)applyTrial();renderSide();
 if(gmode==='rush'){P.power=Math.max(P.power,2);nextBonus=1;openDraft()}else nextWave()}
function gameOver(){state='over';if(score>hi){hi=score;store.set('ns_hi',hi)}const earned=Math.round((10+score/2000+wave*5+P.bosses*25)*heatMul()*ascMul()*(1+0.25*nullTier())*(gmode==='rush'?1.2:gmode==='daily'?1.5:1)*(SET.speed<1?(SET.speed<0.8?0.5:0.75):1));let dailyTxt='';
 if(gmode==='daily'&&DAILY){const db=store.get('ns_daily',{})||{};if(db.key!==DAILY.key){db.key=DAILY.key;db.best=0;db.tries=0}db.tries=(+db.tries||0)+1;if(score>(+db.best||0))db.best=score;store.set('ns_daily',db);if(wave>=10)ach('daily10');dailyTxt=` · Daily best ${(+db.best).toLocaleString()}`}meta.shards+=earned;const xpTxt=awardMastery();bumpStats(earned);saveMeta();
 let runs=store.get('ns_runs',[]);if(!Array.isArray(runs))runs=[];const rec={s:score,w:wave,sh:SHIP.id,m:TRIAL?'trial':gmode,h:heatN(),a:ax(1)?ascL:0,as:SET.speed<1?Math.round(SET.speed*100):0,d:Date.now()};runs.push(rec);runs.sort((a,b)=>(+b.s||0)-(+a.s||0));runs=runs.slice(0,10);store.set('ns_runs',runs);const rank=runs.indexOf(rec)+1;lastRun=rec.d;if(wave>(best[SHIP.id]||0)){best[SHIP.id]=wave;store.set('ns_best',best)}
 $('#oHead').textContent=TRIAL?'Trial failed: '+TRIAL.n:'Ship lost';
 $('#oStats').textContent=`${SHIP.n} reached wave ${wave} · ${score.toLocaleString()} points · ${kills} kills · ${grazes} grazes`+(score>=hi&&score>0?' · New high score!':'')+` · +${earned} shards (${meta.shards} total)`+(rank?` · #${rank} on your records`:'')+dailyTxt+xpTxt;
 renderSide();setTimeout(()=>{if(state==='over')show('ovOver')},900)}
function pause(){if(state!=='play')return;state='pause';show('ovPause')}
function resume(){if(state!=='pause')return;state='play';show(null);last=performance.now()}
function openRecords(){let runs=store.get('ns_runs',[]);if(!Array.isArray(runs))runs=[];
 const st=meta.stats,fm=s=>{s=+s||0;const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h?`${h}h ${m}m`:`${m}m`};
 $('#lStats').innerHTML=[['Runs',st.runs],['Total kills',st.kills],['Grazes',st.grazes],['Bosses beaten',st.bosses],['Waves cleared',st.waves],['Best wave',st.bestWave],['Shards earned',st.shards],['Time played',fm(st.time)],['Trials cleared',TRIALS.filter(t=>meta.trials[t.id]).length+' / '+TRIALS.length]].map(([k,v])=>`<div><small>${k}</small><b>${typeof v==='string'?v:(+v||0).toLocaleString()}</b></div>`).join('');
 $('#recBody').innerHTML=runs.length?runs.map((r,i)=>{const S=SHIPS.find(x=>x.id===r.sh),h=(+r.h|0);return `<tr class="${+r.d===lastRun?'me':''}"><td>${i+1}</td><td class="n">${(+r.s||0).toLocaleString()}</td><td class="n">${+r.w|0}</td><td style="color:${S?S.c:'inherit'}">${S?S.n:'Unknown'}</td><td>${r.m==='rush'?'Rush':r.m==='daily'?'Daily':r.m==='trial'?'Trial':'Std'}${h?' · Heat '+h:''}${(+r.a|0)?' · A'+(+r.a|0):''}${(+r.as|0)?' · Assist '+(+r.as|0)+'%':''}</td><td>${new Date(+r.d||0).toLocaleDateString()}</td></tr>`}).join(''):'<tr><td colspan="6">No runs yet. Launch one.</td></tr>';show('ovRec')}
$('#bRec').onclick=openRecords;$('#bRBack').onclick=()=>{renderShips();show('ovTitle')};
function toTitle(){if(TRIAL){TRIAL=null;gmode=trialPrevMode}state='title';P=null;for(const a of[E,PB,EB,G,PU,TURRETS])a.length=0;renderShips();show('ovTitle')}
$('#bStart').onclick=()=>{audioInit();reset()};$('#bRetry').onclick=()=>{audioInit();toTitle()};$('#bResume').onclick=resume;$('#bQuit').onclick=toTitle;
renderShips();renderSide();
// ---- codex ----
const CODEX_E={blinker:'Flashes a warning ring, teleports to that spot near you, then bursts.',reflector:'A mirror plate: shots that hit it from below bounce back at you. Hit it from the side, or use beams, rails, blades, crystals or explosions.',drone:'Dives in formation and fires aimed shots. Fragile.',weaver:'Snakes down the screen spraying fans of bullets.',spinner:'Parks and spins out a bullet spiral, then retreats.',layer:'Crosses the screen dropping mines that burst into rings.',sniper:'Locks on with a laser sight, then fires a fast stream at that spot.',splitter:'Breaks into three ramming shards when destroyed.',shard:'Scatters, then rams straight at you.',tank:'Slow and heavy. Fires dense bullet rings.',bulwark:'Shielded until it opens up to fire. Railgun shots and lightning ignore the shield.',carrier:'Launches drones and alternates bullet flowers.',rock:'Debris Field hazard. Soaks up shots and hurts on contact.',warlord:'Miniboss. Alternates wide aimed fans with heavy rings.',reaver:'Miniboss. Locks on, then dashes at you leaving a trail of mines.'};
const CODEX_B={HEXARCH:['oct','Spirals, flowers, curtains and sweeping streams.'],LATTICE:['sq','Walls with one gap, crossfire from the edges, homing shots and mines.'],'THE MAW':['maw','Petal bursts, rotating gap rings and summoned minions.'],SERAPH:['dia','Wing sweeps, falling rain, triple lances and halos that shatter.'],ORRERY:['oct','A core shielded by four orbiting moons: it takes a quarter damage until they fall. Its second form brings new moons.']};
let cxTab='e';
function svgOf(pts,col){return `<svg viewBox="-1.6 -1.6 3.2 3.2" width="40" height="40" aria-hidden="true"><polygon points="${pts.map(p=>p[0].toFixed(2)+','+p[1].toFixed(2)).join(' ')}" fill="rgba(10,5,25,.8)" stroke="${col}" stroke-width=".12" stroke-linejoin="round"/></svg>`}
function renderCodex(){const sn=meta.seen,has=(c,id)=>!!(sn[c]&&sn[c][id]),unk=svgOf(SH.hex,'#3a3466');let items=[],tot=0,got=0;
 if(cxTab==='e'){for(const t of Object.keys(CODEX_E)){tot++;const k=has('e',t);if(k)got++;const d=ET[t];items.push(k?`<div>${svgOf(SH[d.shape],d.col)}<span><b style="color:${d.col}">${t[0].toUpperCase()+t.slice(1)}</b><small>${CODEX_E[t]}</small></span></div>`:`<div class="no">${unk}<span><b>???</b><small>Not encountered yet</small></span></div>`)}}
 else if(cxTab==='b'){for(const B of BOSSES){tot++;const k=has('b',B.n);if(k)got++;const c=CODEX_B[B.n];items.push(k?`<div>${svgOf(SH[c[0]],B.col)}<span><b style="color:${B.col}">${B.n}</b><small>${c[1]} Transforms at half health.</small></span></div>`:`<div class="no">${unk}<span><b>???</b><small>Not encountered yet</small></span></div>`)}}
 else{for(const u of UP){tot++;const k=has('u',u.id);if(k)got++;const c=RAR[u.r].c,tag=u.evo?'Evolution':u.mode?'Weapon':RAR[u.r].n;items.push(k?`<div>${svgOf(u.evo?SH.star:u.mode?SH.dia:SH.hex,c)}<span><b style="color:${c}">${u.n}</b><small>${tag} · ${u.d(0)}${u.evo?' · Fuses '+Object.keys(u.need).map(x=>byId[x].n).join(' + '):''}</small></span></div>`:`<div class="no">${unk}<span><b>???</b><small>${u.lic?'Licence it in the Hangar':'Not offered in a draft yet'}</small></span></div>`)}}
 $('#cxBody').innerHTML=items.join('');$('#cxCount').textContent=`${got} of ${tot} discovered`;document.querySelectorAll('#cxTabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===cxTab))}
$('#cxTabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){cxTab=b.dataset.t;renderCodex()}});
$('#bCodex').onclick=()=>{renderCodex();show('ovCodex')};$('#bCxBack').onclick=()=>{renderShips();show('ovTitle')};
$('#ascDn').onclick=()=>{ascL=Math.max(0,ascL-1);store.set('ns_asc',ascL);renderShips()};$('#ascUp').onclick=()=>{ascL=Math.min(meta.asc,ascL+1);store.set('ns_asc',ascL);renderShips()};
// ---- mastery, lifetime stats, paint ----
function masteryTxt(id){const l=mlvl(id),x=mxp(id),nx=MXP[l+1];return ` Mastery ${l}/5`+(nx?` (${x}/${nx} XP)`:' (max)')+(l?'. Unlocked: '+MPERK.slice(1,l+1).map((p,i)=>i===4?p+' ('+byId[SIG[id]].n+')':p).join(', '):'')+'.'}
function awardMastery(){const id=SHIP.id,before=mlvl(id),xp=Math.round((wave*10+(P.bosses||0)*40+kills/10)*(1+0.1*(ax(1)?ascL:0)));meta.mxp[id]=mxp(id)+xp;const after=mlvl(id);
 if(after>before){toast(`${SHIP.n} reached Mastery ${after}: ${MPERK[after]}`+(after===5?` (${byId[SIG[id]].n})`:''));if(after>=5)ach('master5')}
 return ` · +${xp} ${SHIP.n} mastery XP`+(after>before?` · Mastery ${after}!`:'')}
function bumpStats(earned){const st=meta.stats;st.runs=(+st.runs||0)+1;st.kills=(+st.kills||0)+kills;st.grazes=(+st.grazes||0)+grazes;st.bosses=(+st.bosses||0)+(P.bosses||0);st.waves=(+st.waves||0)+wave;st.time=(+st.time||0)+(P.time||0);st.shards=(+st.shards||0)+earned;st.bestWave=Math.max(+st.bestWave||0,wave)}
$('#bPaint').onclick=()=>{const id=SHIPS[shipSel].id;if(mlvl(id)<1)return;if(meta.paint[id])delete meta.paint[id];else meta.paint[id]=1;saveMeta();renderShips()};
