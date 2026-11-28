// Nullstorm · Upgrade, weapon and evolution definitions; draft rolls
// ---------- upgrades ----------
const RAR=[{n:'Common',c:'#7fe9ff',w:10},{n:'Rare',c:'#ff5fd0',w:4.5},{n:'Epic',c:'#ffd84a',w:1.6},{n:'Evolution',c:'#ffffff',w:6}];
const UP=[
 {id:'spread',n:'Fan Array',max:3,r:0,d:()=>'+2 angled streams on your main gun'},
 {id:'rapid',n:'Overclock',max:5,r:0,d:()=>'+25% fire rate'},
 {id:'dmg',n:'Hot Rounds',max:5,r:0,d:()=>'+25% damage'},
 {id:'pierce',n:'Needle Tips',max:3,r:0,d:()=>'Shots pierce +1 enemy'},
 {id:'bounce',n:'Ricochet',max:3,r:0,d:()=>'Shots bounce off walls +1 time'},
 {id:'home',n:'Seeker Logic',max:3,r:1,d:()=>'Shots curve toward enemies'},
 {id:'split',n:'Fracture',max:2,r:1,d:l=>l?'Shards split again and hit harder':'Shots shatter into shards on impact'},
 {id:'missile',n:'Swarm Pods',max:4,r:1,d:()=>'Auto-launch +1 homing missile volley'},
 {id:'orbit',n:'Satellite',max:4,r:0,d:()=>'+1 orbiting drone that blocks bullets and fires'},
 {id:'deflect',n:'Mirror Plating',max:1,r:2,req:'orbit',d:()=>'Drones reflect bullets back as seekers'},
 {id:'rear',n:'Tail Gunner',max:2,r:0,d:()=>'Adds rear-facing guns'},
 {id:'chain',n:'Arc Coil',max:3,r:1,d:()=>'Kills arc lightning to nearby enemies'},
 {id:'volatile',n:'Volatile Cores',max:3,r:1,d:()=>'Kills explode, hurting enemies and erasing bullets. Chain reactions!'},
 {id:'graze',n:'Graze Reactor',max:3,r:1,d:()=>'Grazing bullets fills Overdrive: 2× fire, 1.5× damage'},
 {id:'absorb',n:'Event Horizon',max:3,r:2,d:()=>'While focused you eat nearby bullets (guns at half rate). 60 eaten = +1 bomb'},
 {id:'capacitor',n:'Capacitor',max:2,r:1,d:()=>'Hold focus to charge; release for a piercing nova'},
 {id:'dash',n:'Phase Drive',max:3,r:1,d:l=>['Unlock dash (C): a blink with invulnerability','Dash leaves a burning wake','Faster dash recharge; dash erases bullets on its path'][l]},
 {id:'warp',n:'Chrono Field',max:3,r:1,d:()=>'Enemy bullets near you slow down'},
 {id:'clone',n:'Mirror Ghost',max:1,r:2,d:()=>'A mirrored phantom ship copies your main gun'},
 {id:'glass',n:'Glass Cannon',max:1,r:2,ex:'hull',d:()=>'2.2× damage. Max hull becomes 1. No going back'},
 {id:'hull',n:'Hull Plating',max:4,r:0,ex:'glass',d:()=>'+1 max hull and full repair'},
 {id:'shield',n:'Aegis Shell',max:3,r:1,d:l=>l?'Shield recharges faster':'Regenerating shield blocks one hit'},
 {id:'magnet',n:'Tractor Beam',max:3,r:0,d:()=>'Bigger pickup radius'},
 {id:'bombsmith',n:'Shrapnel Bombs',max:2,r:1,d:()=>'+1 bomb. Bombs turn erased bullets into seeker shards'},
 {id:'sing',n:'Singularity',max:1,r:2,d:()=>'Bombs become a black hole that swallows bullets, then detonates'},
 {id:'vamp',n:'Leech Protocol',max:2,r:1,d:()=>'Repair 1 hull every few dozen kills'},
 {id:'crit',n:'Weak Point',max:3,r:0,d:()=>'+12% chance to crit for 3×'},
 {id:'retal',n:'Retaliation',max:1,r:1,d:()=>'Getting hit wipes the screen and fires a bullet ring'},
 {id:'greed',n:'Greed Engine',max:2,r:1,d:()=>'+50% score, more drops — but enemy bullets are faster'},
 {id:'frenzy',n:'Bloodrush',max:2,r:1,d:()=>'Kill streaks ramp up your fire rate'},
 {id:'m_laser',n:'Lance Beam',max:1,r:2,mode:'laser',d:()=>'WEAPON: continuous beam that burns away small bullets. Ignores shot mods'},
 {id:'m_scatter',n:'Scattergun',max:1,r:1,mode:'scatter',d:()=>'WEAPON: short-range shotgun blasts. Brutal up close'},
 {id:'m_rail',n:'Railgun',max:1,r:2,mode:'rail',d:()=>'WEAPON: slow, heavy shots that pierce everything'},
 {id:'m_wave',n:'Wave Motion',max:1,r:1,mode:'wave',d:()=>'WEAPON: weaving twin streams that sweep the screen'},
 {id:'m_pulse',n:'Pulse Cannon',max:1,r:0,mode:'pulse',d:()=>'WEAPON: return to the classic parallel stream'},
 {id:'m_glaive',n:'Glaive',max:1,r:1,mode:'glaive',d:()=>'WEAPON: spinning blades fly out and return, cutting enemies and small bullets both ways'},
 {id:'m_flak',n:'Flak Cannon',max:1,r:1,mode:'flak',d:()=>'WEAPON: shells burst into shrapnel clouds mid-air'},
 {id:'m_prism',n:'Refractor',max:1,r:2,mode:'prism',d:()=>'WEAPON: crystals shatter into rays aimed at the nearest enemies, and clear small bullets around them'},
 {id:'m_arc',n:'Arc Caster',max:1,r:2,mode:'arc',d:()=>'WEAPON: auto-targeting lightning that chains between enemies. No aiming required'},
 {id:'echo',n:'Echo Chamber',max:2,r:1,lic:60,d:l=>l?'Echo every 2nd volley':'Every 3rd volley repeats itself a beat later'},
 {id:'pmine',n:'Proximity Mines',max:3,r:0,lic:50,d:()=>'Drop mines in your wake that detonate on contact'},
 {id:'prospect',n:'Prospector',max:2,r:0,lic:40,d:()=>'Every gem collected adds damage for the rest of the wave'},
 {id:'phoenix',n:'Phoenix Core',max:1,r:2,lic:150,d:()=>'Once per run, cheat death: full repair and a screen wipe'},
 {id:'lockdown',n:'Lockdown',max:1,r:1,lic:70,d:()=>'Bombs freeze every enemy for 3 seconds'},
 {id:'sentry',n:'Sentry Post',max:3,r:1,lic:90,d:()=>'+1 auto-aiming turret deployed at the start of each wave'},
 {id:'spite',n:'Spite Field',max:2,r:1,lic:80,d:l=>l?'Every graze launches a seeker':'Half your grazes launch a seeker shard from the bullet'}
];
const EVO=[
 {id:'e_cluster',n:'Cluster Storm',need:{split:2,volatile:2},d:'Every shard detonates on impact'},
 {id:'e_tesla',n:'Tesla Halo',need:{orbit:3,chain:2},d:'Drones lash nearby enemies with lightning'},
 {id:'e_swarm',n:'Hive Mind',need:{missile:3,home:2},d:'Missiles launch twice as often and burst into micro-missiles'},
 {id:'e_dark',n:'Dark Matter',need:{absorb:2,bombsmith:1},d:'Every bullet you eat is fired back as a seeker'},
 {id:'e_time',n:'Time Lord',need:{warp:3,dash:2},d:'Dashing freezes every bullet on screen for 1.5s'},
 {id:'e_pinball',n:'Pinball Wizard',need:{pierce:3,bounce:3},d:'+4 bounces, and each bounce makes a shot 30% stronger'},
 {id:'e_reactor',n:'Meltdown',need:{graze:3,rapid:3},d:'Overdrive lasts twice as long and sprays bullet rings'},
 {id:'e_blood',n:'Red Mist',need:{frenzy:2,vamp:2},d:'Bloodrush stacks to 40 and also boosts damage'},
 {id:'e_ghost',n:'Twin Souls',need:{clone:1,orbit:2},d:'Your Mirror Ghost gets its own drones and blocks bullets'},
 {id:'e_minefield',n:'Minefield',need:{pmine:3,volatile:1},d:'Mines drop twice as often with a huge blast radius'},
 {id:'e_riposte',n:'Riposte',need:{spite:2,graze:2},d:'Spite fires piercing triple bursts'},
 {id:'e_fortress',n:'Fortress',need:{sentry:3,orbit:2},d:'Turrets fire twice as fast and shield the area around them'}];
for(const e of EVO)UP.push({id:e.id,n:e.n,max:1,r:3,evo:1,need:e.need,d:()=>e.d});
const byId={};for(const u of UP)byId[u.id]=u;
const MODEN={drone:'Drone link',pulse:'Pulse',laser:'Lance Beam',scatter:'Scattergun',rail:'Railgun',wave:'Wave Motion',glaive:'Glaive',flak:'Flak Cannon',arc:'Arc Caster',prism:'Refractor'};
function eligible(){return UP.filter(u=>{const l=M[u.id]||0;if(u.mode&&TRIAL&&TRIAL.rules&&TRIAL.rules.noWeapons)return false;if(BAN.has(u.id)||(u.lic&&!meta.lic[u.id]))return false;if(u.evo)return !l&&Object.entries(u.need).every(([k,v])=>(M[k]||0)>=v);if(u.mode)return mode!==u.mode&&!(u.mode==='pulse'&&wave<6);if(l>=u.max)return false;if(u.req&&!M[u.req])return false;if(u.ex&&M[u.ex])return false;return true})}
function rollDraft(bonus){return withRng(DRNG,()=>rollDraft0(bonus))}
function rollDraft0(bonus){const pool=eligible(),out=[];const evs=pool.filter(u=>u.evo);if(evs.length&&(bonus>0||R()<0.5)){const e=pick(evs);out.push(e);pool.splice(pool.indexOf(e),1)}const N=3+perk('fourth')-(hz('blind')?1:0);while(out.length<N&&pool.length){let tot=0;const ws=pool.map(u=>{const w=RAR[u.r].w*(u.r?1+bonus:1);tot+=w;return w});let x=R()*tot,i=0;while(i<ws.length-1&&x>ws[i]){x-=ws[i];i++}out.push(pool.splice(i,1)[0])}return out}
function take(u){if(u.mode){mode=u.mode;for(const v of UP)if(v.mode)M[v.id]=0;M[u.id]=1;P.fireT=0}else M[u.id]=(M[u.id]||0)+1;
 if(u.id==='hull'){P.maxHp=Math.min(hullCap(),P.maxHp+1);P.hp=P.maxHp}if(u.evo&&EVO.filter(v=>M[v.id]).length>=3)ach('evo3');if(u.id==='glass'){P.maxHp=1;P.hp=1}if(u.id==='shield')P.shield=1;
 if(u.id==='bombsmith'){P.maxBombs++;P.bombs=P.maxBombs}renderSide()}

const dmgMul=()=>(1+0.25*(M.dmg||0))*(M.glass?2.2:1)*(P.od>0?1.5:1)*(1+0.15*(P.power-1))*(SHIP.dmg||1)*(M.e_blood?1+0.015*P.frenzy:1)*(1+(P.gemDmg||0))*RUN.dmg;
const rateMul=()=>(1+0.25*(M.rapid||0))*(P.od>0?2:1)*(1+0.025*P.frenzy*(M.frenzy||0))*(P.focus&&M.absorb?0.5:1)*(P.ultT>0&&SHIP.id==='striker'?3:1);
const scoreMul=()=>Math.pow(1.5,M.greed||0)*heatMul()*ascMul()*(1+0.25*nullTier());
