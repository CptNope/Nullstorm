// Nullstorm · Trials: hand-made challenge runs with fixed setups and one-time shard rewards
const TRIALS=[
 {id:'glass',n:'Glass Act',ship:'striker',goal:10,reward:150,start:['glass'],d:'Striker with Glass Cannon from the start: one hit and it is over. Clear wave 10.'},
 {id:'drones',n:'Hands Off',ship:'hive',goal:8,reward:150,rules:{noWeapons:1},d:'Hive with no main gun, and weapon cards never appear. Clear wave 8.'},
 {id:'gauntlet',n:'Gauntlet',ship:'warden',mode:'rush',goal:3,reward:200,d:'Warden in Boss Rush. Beat 3 bosses.'},
 {id:'ballet',n:'Bullet Ballet',ship:'phantom',goal:10,reward:200,heat:{storm:1,swift:1},rules:{noBombs:1},d:'Phantom with Bullet Storm and Swift Lead, and no bombs at all. Clear wave 10.'},
 {id:'oneshot',n:'One Shot',ship:'lancer',weapon:'rail',goal:12,reward:180,rules:{noRerolls:1},d:'Lancer with the Railgun and no rerolls or banishes. Clear wave 12.'},
 {id:'dive',n:'Null Dive',ship:'wrecker',goal:25,reward:250,rules:{startWave:21,randomUps:6,power:3},d:'Wrecker dropped straight into wave 21 (Null Tier 1) with 6 random upgrades and power 3. Clear wave 25.'},
 {id:'draftless',n:'No Choices',ship:'revenant',goal:10,reward:220,rules:{noDraft:1,randomUps:8},d:'Revenant with 8 random upgrades and no drafts or anomalies, ever. Clear wave 10.'}];
const tr=k=>!!(TRIAL&&TRIAL.rules&&TRIAL.rules[k]);
function applyTrial(){const T=TRIAL,r=T.rules||{};for(const id of T.start||[])take(byId[id]);
 if(r.noBombs){P.bombs=0;P.maxBombs=0}if(r.noRerolls){P.rerolls=0;P.banish=0}if(r.power)P.power=r.power;
 if(r.startWave){wave=r.startWave-1;sector=Math.floor((r.startWave-1)/5)}if(r.randomUps)grantRandom(r.randomUps)}
function trialWin(){state='over';const T=TRIAL,first=!meta.trials[T.id];meta.trials[T.id]=1;if(first)meta.shards+=T.reward;
 const xpTxt=awardMastery();bumpStats(first?T.reward:0);saveMeta();if(TRIALS.every(t=>meta.trials[t.id]))ach('alltrials');
 $('#oHead').textContent='Trial complete';
 $('#oStats').textContent=`${T.n} cleared with ${SHIP.n} · ${score.toLocaleString()} points`+(first?` · +${T.reward} shards (first clear)`:' · reward already claimed')+xpTxt;
 banner={a:'TRIAL COMPLETE',b:T.n,t:3,c:'#ffe14a'};sfx.power();renderSide();setTimeout(()=>{if(state==='over')show('ovOver')},1200)}
function renderTrials(){const done=TRIALS.filter(t=>meta.trials[t.id]).length;$('#trCount').textContent=`${done} of ${TRIALS.length} cleared`;
 $('#trBody').innerHTML=TRIALS.map((t,i)=>{const S=SHIPS.find(s=>s.id===t.ship),ok=meta.trials[t.id];return `<button data-i="${i}">${svgOf(SH[S.shape],S.c)}<span><b style="color:${S.c}">${ok?'✓ ':''}${t.n}</b><small>${t.d} Reward: ${t.reward} shards${ok?' (claimed)':''}.</small></span></button>`}).join('')}
function startTrial(i){if(!TRIALS[i])return;audioInit();trialPrevMode=gmode;TRIAL=TRIALS[i];gmode=TRIAL.mode||'std';reset()}
$('#trBody').addEventListener('click',e=>{const b=e.target.closest('button');if(b)startTrial(+b.dataset.i)});
$('#bTrials').onclick=()=>{renderTrials();show('ovTrials')};$('#bTrBack').onclick=()=>{renderShips();show('ovTitle')};
