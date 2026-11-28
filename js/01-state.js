// Nullstorm · Run state, ships, meta-progression, heat, achievements, anomalies
// ---------- state ----------
let state='title',time=0,score=0,hi=store.get('ns_hi',0),mult=1,multT=0,kills=0,grazes=0,wave=0,phase='fight',clearT=0,waveT=0;
let spawnQ=[],hpMul=1,bspd=1,boss=null,shake=0,tstop=0,vac=false,nextBonus=0,banner=null,choices=[],sel=0,sector=0,curBonus=0;
const SHIPS=[
 {id:'striker',n:'Striker',c:'#4ff3ff',d:'Balanced all-rounder. 3 hull, 3 bombs, Pulse cannon.',hp:3,bombs:3,spd:330,mode:'pulse',start:{},shape:'ship'},
 {id:'lancer',n:'Lancer',c:'#7ab8ff',d:'Launches with the Lance Beam. 2 hull, but focus mode moves faster.',hp:2,bombs:3,spd:330,fspd:205,mode:'laser',start:{},shape:'lancer'},
 {id:'warden',n:'Warden',c:'#7fff9f',d:'4 hull, a Satellite and an Aegis Shell. Slower, and hits 15% softer.',hp:4,bombs:2,spd:285,mode:'pulse',start:{orbit:1,shield:1},dmg:0.85,shape:'warden'},
 {id:'phantom',n:'Phantom',c:'#c56bff',d:'Fast, fragile, starts with Phase Drive. Every graze recharges your dash.',hp:2,bombs:2,spd:385,mode:'pulse',start:{dash:1},graze:1,shape:'phantom'},
 {id:'wrecker',n:'Wrecker',c:'#ff8a4a',d:'Scattergun plus Volatile Cores. Lives at point-blank range.',hp:3,bombs:2,spd:320,mode:'scatter',start:{volatile:1},shape:'wrecker'},
 {id:'hive',n:'Hive',c:'#ffd84a',d:'No main gun: 3 Satellites and Swarm Pods do the work. Draft a weapon later to add one.',hp:3,bombs:3,spd:320,mode:'drone',start:{orbit:3,missile:2},shape:'hive',lock:'w10'},
 {id:'revenant',n:'Revenant',c:'#ff5f5f',d:'2 hull, but starts with Phoenix Core and Leech Protocol, and hits 25% harder.',hp:2,bombs:2,spd:340,mode:'pulse',start:{phoenix:1,vamp:1},dmg:1.25,shape:'revenant',lock:'flawless'},
 {id:'oracle',n:'Oracle',c:'#9ad7ff',d:'Bends time: launches with the Refractor and Chrono Field. 3 hull.',hp:3,bombs:2,spd:335,mode:'prism',start:{warp:1},shape:'oracle',lock:'orrery'}];
const meta=Object.assign({shards:0,perks:{},lic:{},ach:{}},store.get('ns_meta',{})||{});for(const k of['perks','lic','ach','seen'])if(!meta[k]||typeof meta[k]!=='object')meta[k]={};
const saveMeta=()=>store.set('ns_meta',meta),perk=id=>meta.perks[id]||0;
const PERKS=[
 {id:'reroll',n:'Spare Rerolls',d:'+1 starting reroll',cost:[40,80,140]},
 {id:'bomb',n:'Quartermaster',d:'+1 starting bomb',cost:[60,150]},
 {id:'power',n:'Calibrated Guns',d:'Start at weapon power 2',cost:[120]},
 {id:'magnet',n:'Wide Field',d:'+25% pickup radius',cost:[30,70]},
 {id:'hull',n:'Reinforced Frame',d:'+1 starting hull',cost:[220]},
 {id:'banish',n:'Banisher',d:'+2 banishes per run',cost:[90,180]},
 {id:'fourth',n:'Fourth Option',d:'Every draft offers 4 cards',cost:[260]}];
const HEAT=[
 {id:'storm',n:'Bullet Storm',d:'Enemies fire 35% faster',b:0.3},
 {id:'iron',n:'Iron Hide',d:'Enemies have 50% more HP',b:0.25},
 {id:'swift',n:'Swift Lead',d:'Enemy bullets 20% faster',b:0.25},
 {id:'brittle',n:'Brittle',d:'Max hull capped at 2',b:0.35},
 {id:'famine',n:'Famine',d:'Half as many drops',b:0.2},
 {id:'blind',n:'Blind Draft',d:'One fewer card per draft',b:0.3}];
let heat=store.get('ns_heat',{})||{},gmode=(m=>m==='rush'||m==='daily'?m:'std')(store.get('ns_mode','std')),FIRE=1,BAN=new Set(),banMode=false;
let DAILY=null,DRNG=null,WRNG=null;
function dailyCfg(){const d=new Date(),key=d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate(),r=mulberry32((key*2654435761)>>>0),pk=a=>a[(r()*a.length)|0];
 const ship=(r()*5)|0,sh=HEAT.slice();for(let i=sh.length-1;i>0;i--){const j=(r()*(i+1))|0;[sh[i],sh[j]]=[sh[j],sh[i]]}const heatObj={};for(const h of sh.slice(0,2))heatObj[h.id]=1;
 const md=pk(['pulse','laser','scatter','rail','wave','glaive','flak','arc','prism']),pool=UP.filter(u=>!u.mode&&!u.evo&&!u.lic&&!u.req&&!u.ex&&u.r<2),ups=[];
 while(ups.length<2){const u=pk(pool);if(!ups.includes(u.id))ups.push(u.id)}return{key,ship,heatObj,mode:md,ups}}
const curHeat=()=>TRIAL?(TRIAL.heat||{}):gmode==='daily'?(DAILY||(DAILY=dailyCfg())).heatObj:heat;
const hz=id=>!!curHeat()[id],heatN=()=>HEAT.filter(h=>curHeat()[h.id]).length,heatMul=()=>1+HEAT.reduce((t,h)=>t+(curHeat()[h.id]?h.b:0),0),hullCap=()=>hz('brittle')?2:99;
const ACH=[
 {id:'orrery',n:'Clockwork Broken',d:'Defeat the Orrery',r:'Unlocks the Oracle'},
 {id:'alltrials',n:'Trialmaster',d:'Clear every Trial',r:'+400 shards',s:400},
 {id:'master5',n:'Signature Move',d:'Reach Mastery 5 with any ship',r:'+300 shards',s:300},
 {id:'tier3',n:'Null Walker',d:'Reach Null Tier 3 (wave 31)',r:'+300 shards',s:300},
 {id:'asc5',n:'Ascendant',d:'Unlock Ascension 5',r:'+250 shards',s:250},
 {id:'daily10',n:'Daily Grind',d:'Reach wave 10 in a Daily run',r:'+120 shards',s:120},
 {id:'w10',n:'Deep Run',d:'Reach wave 10',r:'Unlocks the Hive'},
 {id:'flawless',n:'Untouched',d:'Beat a boss without being hit during the fight',r:'Unlocks the Revenant'},
 {id:'evo3',n:'Alchemist',d:'Own 3 evolutions in one run',r:'+100 shards',s:100},
 {id:'graze500',n:'Brushfire',d:'Graze 500 bullets in one run',r:'+60 shards',s:60},
 {id:'rush3',n:'Gauntlet',d:'Beat 3 bosses in Boss Rush',r:'+150 shards',s:150},
 {id:'heat3',n:'Furnace',d:'Reach wave 10 with 3+ heat modifiers',r:'+200 shards',s:200},
 {id:'w20',n:'Into the Null',d:'Reach wave 20',r:'+250 shards',s:250}];
let RUN={hp:1,bspd:1,fire:1,dmg:1,noHeal:0,taken:[],corr:[],tier:0},evChoices=[],evSel=0;
const EVENTS=[
 {n:'Overcharge',d:'+1 weapon power now. Enemies get 15% more HP for the rest of the run.',ok:()=>P.power<4,go:()=>{P.power++;RUN.hp*=1.15}},
 {n:'Blood Price',d:'Lose 1 max hull. Gain 2 random upgrade levels.',ok:()=>P.maxHp>1,go:()=>{P.maxHp--;P.hp=Math.min(P.hp,P.maxHp);grantRandom(2)}},
 {n:'Coin Flip',d:'Heads: 3 random upgrade levels. Tails: lose 1 hull right now.',ok:()=>P.hp>1,go:()=>{if(R()<0.5){grantRandom(3);toast('Heads · +3 upgrade levels')}else{P.hp--;toast('Tails · −1 hull')}}},
 {n:'Shard Siphon',d:'+40 shards banked now. Enemy bullets 10% faster for the rest of the run.',ok:()=>true,go:()=>{meta.shards+=40;saveMeta();RUN.bspd*=1.1}},
 {n:"Devil's Bargain",d:'+2 rerolls and +1 banish. Enemies fire 15% faster for the rest of the run.',ok:()=>true,go:()=>{P.rerolls+=2;P.banish++;RUN.fire*=1.15}},
 {n:'Salvage Bay',d:'Full hull repair and +1 bomb. Costs 30% of your score.',ok:()=>P.hp<P.maxHp,go:()=>{P.hp=P.maxHp;P.bombs=Math.min(P.maxBombs,P.bombs+1);score=Math.round(score*0.7)}},
 {n:'Cursed Core',d:'+40% damage for the rest of the run. Hull repair pickups stop working.',ok:()=>!RUN.noHeal,go:()=>{RUN.dmg*=1.4;RUN.noHeal=1}},
 {n:'Arms Dealer',d:'Trade away 1 random upgrade level for 2 levels of others.',ok:()=>tradeable().length>0,go:()=>{const k=pick(tradeable());M[k]--;if(k==='hull'){P.maxHp=Math.max(1,P.maxHp-1);P.hp=Math.min(P.hp,P.maxHp)}grantRandom(2)}},
 {n:'Prism Shard',d:'Gain a random Epic upgrade. Your bomb capacity drops to 1.',ok:()=>P.maxBombs>1&&epics().length>0,go:()=>{take(pick(epics()));P.maxBombs=1;P.bombs=Math.min(P.bombs,1)}}];
const tradeable=()=>Object.keys(M).filter(k=>M[k]>0&&byId[k]&&!byId[k].mode&&!byId[k].evo&&k!=='glass'&&k!=='phoenix');
const epics=()=>eligible().filter(u=>u.r===2&&!u.mode&&u.id!=='glass');
function grantRandom(n){for(let i=0;i<n;i++){const p=eligible().filter(u=>!u.mode&&!u.evo&&u.id!=='glass');if(!p.length)break;const u=pick(p);take(u);text(P.x,P.y-40-i*16,'+ '+u.n,'#ffe14a')}}
let toastT=0;function toast(t){const el=document.getElementById('toast');el.textContent=t;el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),3400)}
function ach(id){if(meta.ach[id])return;const a=ACH.find(x=>x.id===id);if(!a)return;meta.ach[id]=1;if(a.s)meta.shards+=a.s;saveMeta();toast('Achievement · '+a.n+' · '+a.r);tone(880,0.25,'triangle',0.08,1760)}
const shipLocked=s=>!!(s.lock&&!meta.ach[s.lock]);
const ULTS={striker:{n:'Overload',d:'6 seconds of triple fire rate with piercing shots'},lancer:{n:'Giga Lance',d:'a screen-splitting beam that erases everything in its path'},warden:{n:'Bastion',d:'a dome that erases every bullet that touches it for 6 seconds'},phantom:{n:'Phase Storm',d:'5 untouchable seconds with three shadow ships firing alongside you'},wrecker:{n:'Shockwave',d:'three expanding blast rings that wipe bullets and crush enemies'},hive:{n:'Swarm',d:'30 seeker missiles at once'},revenant:{n:'Reap',d:'every enemy loses a third of its health and you repair 1 hull'},oracle:{n:'Rewind',d:'jump back 3 seconds: your position, hull, shield and bombs return, and every bullet fired since then vanishes'}};
let shipSel=clamp(store.get('ns_ship',0)|0,0,SHIPS.length-1),SHIP=SHIPS[shipSel],best=store.get('ns_best',{})||{};
const SECT=[['#05040f','rgba(120,90,255,.09)'],['#0d0413','rgba(255,63,164,.08)'],['#02100d','rgba(95,255,176,.075)'],['#110904','rgba(255,176,74,.08)']];
let M={},mode='pulse',P=null,tp=null,vFocus=false,eid=0;
const TURRETS=[],E=[],PB=[],EB=[],G=[],PU=[],FX=[],RINGS=[],BOLTS=[],TXT=[],TRAILS=[],HOLES=[];
let orbs=[],beams=[],killQ=[];
const stars=Array.from({length:110},()=>({x:R()*W,y:R()*H,z:rnd(0.2,1)}));
function see(cat,id){const m=meta.seen[cat]||(meta.seen[cat]={});if(!m[id]){m[id]=1;saveMeta()}}
// ---- Ascension: cumulative difficulty ladder above Heat ----
if(typeof meta.asc!=='number')meta.asc=0;
let ascL=Math.max(0,Math.min(meta.asc,store.get('ns_asc',0)|0));
const ASC=[null,
 {n:'Hardened',d:'Enemies have 15% more HP'},
 {n:'Scarcity',d:'Start with 1 fewer reroll'},
 {n:'Early Elites',d:'Elites appear from wave 3, and more often'},
 {n:'Fury',d:'Bosses fire 15% faster'},
 {n:'Thin Margins',d:'Hull repair drops are halved'},
 {n:'Hunted',d:'Minibosses appear from wave 4'},
 {n:'Fragile',d:'Start with 1 less hull (minimum 1)'},
 {n:'Velocity',d:'Enemy bullets 10% faster'},
 {n:'Attrition',d:'1 fewer bomb and shields recharge 50% slower'},
 {n:'Null Heart',d:'Bosses arrive already in their second form'}];
const ax=n=>gmode!=='daily'&&!TRIAL&&ascL>=n,ascMul=()=>gmode==='daily'||TRIAL?1:1+0.15*ascL;
// ---- Null Tiers: endless escalation past wave 20 ----
const CORR=[
 {id:'swarm',n:'Swarm Surge',d:'Waves spawn 25% more enemies'},
 {id:'rebound',n:'Rebound',d:'Enemy bullets bounce off the side walls once'},
 {id:'spite',n:'Death Throes',d:'Every enemy fires a small ring when destroyed'},
 {id:'armor',n:'Plating',d:'All enemies take 15% less damage'},
 {id:'haste',n:'Overclocked Foes',d:'Enemies fire 15% faster'},
 {id:'elite',n:'Elite Tide',d:'Every enemy has a 50% chance to be an elite'},
 {id:'drain',n:'Entropy',d:'Your ultimate charges 30% slower'}];
const cr=id=>!!(RUN.corr&&RUN.corr.includes(id)),nullTier=()=>wave>20?Math.floor((wave-21)/5)+1:0;
// ---- Ship mastery: per-ship XP and five levels of perks ----
const MXP=[0,150,400,800,1400,2200];
const ALTC={striker:'#ff8af0',lancer:'#ffe14a',warden:'#ffd84a',phantom:'#6fffd8',wrecker:'#ff3b3b',hive:'#7ab8ff',revenant:'#c56bff',oracle:'#ffe14a'};
const SIG={striker:'rapid',lancer:'spread',warden:'orbit',phantom:'warp',wrecker:'split',hive:'missile',revenant:'crit',oracle:'graze'};
const MPERK=[null,'Mastery paint','+1 starting reroll','Start at +1 weapon power','Ultimate starts half charged and charges 15% faster','Signature upgrade at the start'];
for(const k of['mxp','paint','trials','stats'])if(!meta[k]||typeof meta[k]!=='object')meta[k]={};
let TRIAL=null,trialPrevMode='std';
const mxp=id=>+meta.mxp[id]||0,mlvl=id=>{let l=0;for(let i=1;i<MXP.length;i++)if(mxp(id)>=MXP[i])l=i;return l};
const ml=n=>!TRIAL&&gmode!=='daily'&&mlvl(SHIP.id)>=n;
const shipCol=()=>meta.paint[SHIP.id]&&mlvl(SHIP.id)>=1?ALTC[SHIP.id]:SHIP.c;
