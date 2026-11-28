// Nullstorm · Canvas drawing and HUD
// ---------- render ----------
const reg=(n,o=0)=>Array.from({length:n},(_,i)=>{const a=o+i*TAU/n;return[Math.cos(a),Math.sin(a)]});
const star=(n,ri)=>Array.from({length:n*2},(_,i)=>{const a=i*Math.PI/n-Math.PI/2,r=i%2?ri:1;return[Math.cos(a)*r,Math.sin(a)*r]});
const SH={dart:[[0,1],[0.8,-0.7],[0,-0.3],[-0.8,-0.7]],wing:[[0,0.8],[1,-0.2],[0.5,-0.8],[0,-0.4],[-0.5,-0.8],[-1,-0.2]],star:star(5,0.45),hex:reg(6),dia:[[0,1.1],[0.6,0],[0,-1.1],[-0.6,0]],oct:reg(8,Math.PI/8),ship:[[0,-1.3],[0.4,-0.2],[1,0.75],[0.35,0.45],[0,0.8],[-0.35,0.45],[-1,0.75],[-0.4,-0.2]],in:star(4,0.4),
 lancer:[[0,-1.6],[0.3,-0.3],[0.75,0.9],[0,0.6],[-0.75,0.9],[-0.3,-0.3]],warden:[[0,-1],[0.6,-0.65],[1.15,0.3],[0.6,0.9],[-0.6,0.9],[-1.15,0.3],[-0.6,-0.65]],
 phantom:[[0,-1.25],[0.25,-0.1],[1.25,0.25],[0.3,0.5],[0,1],[-0.3,0.5],[-1.25,0.25],[-0.25,-0.1]],wrecker:[[-0.5,-1],[0.5,-1],[1,-0.2],[0.8,0.9],[0,0.6],[-0.8,0.9],[-1,-0.2]],
 hive:reg(6,Math.PI/2),revenant:[[0,-1.4],[0.5,-0.4],[1.1,-0.6],[0.8,0.8],[0,0.4],[-0.8,0.8],[-1.1,-0.6],[-0.5,-0.4]],layer:[[-1.25,0],[-0.6,-0.55],[0.6,-0.55],[1.25,0],[0.6,0.55],[-0.6,0.55]],pent:reg(5,Math.PI/2),tri:star(3,0.5),sq:reg(4,Math.PI/4),maw:star(7,0.55),teeth:star(7,0.75),mirror:[[-1.2,-0.32],[1.2,-0.32],[1.2,0.32],[-1.2,0.32]],oracle:[[0,-1.2],[0.55,-0.5],[0.55,0.3],[1.05,0.85],[0,0.5],[-1.05,0.85],[-0.55,0.3],[-0.55,-0.5]],feather:[[0,-0.3],[1,-0.95],[1.35,-0.35],[1.15,0.2],[0.6,0.5],[0,0.3]]};
function drawBoss(e){const B=e.B,col=e.flash>0||e.trans>0?'#ffffff':e.col,fill='rgba(20,5,25,.85)';
 if(B.shape==='hexarch'){poly(SH.oct,e.x,e.y,e.r,e.rot,col,fill);poly(SH.star,e.x,e.y,e.r*0.7,-e.rot*1.6,col);poly(SH.hex,e.x,e.y,e.r*0.32,e.rot*3,'#ffffff');
  for(let i=0;i<4;i++){const a=e.rot*0.7+i*TAU/4;poly(SH.dia,e.x+Math.cos(a)*e.r*1.35,e.y+Math.sin(a)*e.r*1.35,9,a,col)}}
 else if(B.shape==='lattice'){poly(SH.sq,e.x,e.y,e.r*1.15,e.rot*0.25,col,fill);poly(SH.sq,e.x,e.y,e.r*0.75,-e.rot*0.5,col);
  ctx.save();ctx.translate(e.x,e.y);ctx.rotate(e.rot*0.25);ctx.strokeStyle=col;ctx.globalAlpha=0.5;ctx.lineWidth=1;ctx.beginPath();for(let i=-2;i<=2;i++){ctx.moveTo(i*14,-34);ctx.lineTo(i*14,34);ctx.moveTo(-34,i*14);ctx.lineTo(34,i*14)}ctx.stroke();ctx.restore();ctx.globalAlpha=1;
  for(let i=0;i<4;i++){const a=e.rot*0.25+Math.PI/4+i*TAU/4;poly(SH.hex,e.x+Math.cos(a)*e.r*1.15*Math.SQRT2*0.7,e.y+Math.sin(a)*e.r*1.15*Math.SQRT2*0.7,9,time*3,'#ffffff')}}
 else if(B.shape==='orrery')drawOrrery(e,col,fill);
 else if(B.shape==='seraph'){const fl=Math.sin(time*3)*0.25;for(const s of[-1,1]){ctx.save();ctx.translate(e.x,e.y);ctx.scale(s,1);poly(SH.feather,e.r*0.35,0,e.r*1.25,-fl,col,fill);ctx.restore()}
  poly(SH.dia,e.x,e.y,e.r*0.8,0,col,fill);poly(SH.dia,e.x,e.y,e.r*0.38,0,'#ffffff');ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(e.x,e.y-e.r*1.05,e.r*0.55,e.r*0.16,0,0,TAU);ctx.stroke()}
 else{poly(SH.maw,e.x,e.y,e.r*1.15,e.rot*0.5,col,fill);poly(SH.teeth,e.x,e.y,e.r*0.62,-e.rot,col);const pr=e.r*0.3*(1+0.18*Math.sin(time*6));
  ctx.fillStyle='#ffffff';ctx.globalAlpha=0.9;ctx.beginPath();ctx.arc(e.x,e.y,pr*0.45,0,TAU);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.arc(e.x,e.y,pr,0,TAU);ctx.stroke()}}
function poly(pts,x,y,s,rot,col,fill){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.beginPath();pts.forEach(([a,b],i)=>i?ctx.lineTo(a*s,b*s):ctx.moveTo(a*s,b*s));ctx.closePath();
 if(fill){ctx.fillStyle=fill;ctx.fill()}ctx.strokeStyle=col;ctx.lineJoin='round';ctx.globalAlpha=0.22;ctx.lineWidth=7;ctx.stroke();ctx.globalAlpha=1;ctx.lineWidth=2;ctx.stroke();ctx.restore()}
function drawShip(x,y,col,alpha){ctx.globalAlpha=alpha;poly(SH[SHIP.shape],x,y,14,0,col,'rgba(10,20,40,.7)');ctx.globalAlpha=alpha;
 ctx.strokeStyle='#ff9af0';ctx.lineWidth=2;ctx.beginPath();const fl=8+R()*8;ctx.moveTo(x-4,y+12);ctx.lineTo(x,y+12+fl);ctx.lineTo(x+4,y+12);ctx.stroke();ctx.globalAlpha=1}
function render(){ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalCompositeOperation='source-over';const SC4=SECT[sector%SECT.length];ctx.fillStyle=SC4[0];ctx.fillRect(0,0,W,H);
 if(shake>0&&SET.shake)ctx.translate(rnd(-shake,shake)*0.6,rnd(-shake,shake)*0.6);
 // grid + stars
 ctx.strokeStyle=SC4[1];ctx.lineWidth=1;ctx.beginPath();const go=(time*60)%40;for(let y=go-40;y<H;y+=40){ctx.moveTo(0,y);ctx.lineTo(W,y)}for(let x=0;x<=W;x+=54){ctx.moveTo(x,0);ctx.lineTo(x,H)}ctx.stroke();
 ctx.fillStyle='#bfc6ff';for(const s of stars){ctx.globalAlpha=s.z*0.8;ctx.fillRect(s.x,s.y,s.z*2,s.z*2+(state==='play'?s.z*6:0))}ctx.globalAlpha=1;
 if(!P){ctx.setTransform(DPR,0,0,DPR,0,0);return}
 ctx.globalCompositeOperation='lighter';
 // trails, holes
 for(const t of TRAILS){ctx.fillStyle='rgba(255,120,60,'+(0.25*t.t/1.4)+')';ctx.beginPath();ctx.arc(t.x,t.y,22+R()*6,0,TAU);ctx.fill()}
 for(const h of HOLES){ctx.globalCompositeOperation='source-over';ctx.fillStyle='#000';ctx.beginPath();ctx.arc(h.x,h.y,26*h.k,0,TAU);ctx.fill();ctx.globalCompositeOperation='lighter';
  for(let i=0;i<4;i++){ctx.strokeStyle='rgba(197,107,255,'+(0.5-i*0.1)+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(h.x,h.y,(30+i*22)*h.k,time*4+i,time*4+i+4);ctx.stroke()}}
 hazRender();
 // telegraphs
 for(const e of E)if(e.lk){ctx.strokeStyle='rgba(111,255,184,'+(0.25+0.25*Math.sin(time*40))+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(e.x+Math.sin(e.la)*1000,e.y-Math.cos(e.la)*1000);ctx.stroke()}
 // gems & pickups
 ctx.fillStyle='#6fffd8';ctx.beginPath();for(const g of G){const s=g.small?2.5:4;ctx.moveTo(g.x,g.y-s);ctx.lineTo(g.x+s,g.y);ctx.lineTo(g.x,g.y+s);ctx.lineTo(g.x-s,g.y)}ctx.fill();
 ctx.globalCompositeOperation='source-over';
 const PUC={P:'#ffe14a',H:'#7fff9f',B:'#ff8a4a',OD:'#ff3fa4',TS:'#7ab8ff',PR:'#ffffff',PG:'#c56bff',SH:'#4ff3ff'};
 for(const u of PU){const c=u.kind==='PR'?`hsl(${time*300%360},100%,75%)`:PUC[u.kind];poly(reg(6,Math.PI/6),u.x,u.y,13+Math.sin(u.t*6)*1.5,u.t,c,'rgba(5,4,15,.85)');ctx.fillStyle=c;ctx.font='700 10px Orbitron,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(u.kind,u.x,u.y+1)}
 // enemies
 for(const e of E){const c=e.flash>0?'#ffffff':e.stun>0?'#7ab8ff':e.col;
  if(e.boss)drawBoss(e);
  else{if(e.elite){poly(SH[e.shape],e.x,e.y,e.r*1.4,e.rot,'#ffe14a');ctx.fillStyle='#ffe14a';ctx.font='700 9px Orbitron,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(e.elite.toUpperCase(),e.x,e.y-e.r*1.4-9)}poly(e.pts||SH[e.shape],e.x,e.y,e.r,e.rot,c,'rgba(10,5,25,.8)');if(e.big||e.type==='tank'||e.type==='bulwark')poly(SH.in,e.x,e.y,e.r*0.45,-e.rot*2,c);
   if(ET[e.type]&&ET[e.type].mini){ctx.fillStyle='rgba(255,255,255,.15)';ctx.fillRect(e.x-32,e.y-e.r-16,64,4);ctx.fillStyle=e.col;ctx.fillRect(e.x-32,e.y-e.r-16,64*Math.max(0,e.hp/e.maxhp),4)}
   if(e.sh){ctx.strokeStyle='rgba(157,255,122,'+(0.45+0.2*Math.sin(time*8))+')';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(e.x,e.y,e.r+9,0,TAU);ctx.stroke()}}}
 ctx.globalCompositeOperation='lighter';
 // player bullets
 ctx.lineCap='round';const groups={};for(const b of PB){if(b.kind==='pmine'||b.kind==='glaive'||b.kind==='crystal')continue;(groups[b.col]||(groups[b.col]=[])).push(b)}
 for(const col in groups){const arr=groups[col];ctx.strokeStyle=col==='prism'?`hsl(${time*400%360},100%,70%)`:col;
  for(const pass of[0,1]){ctx.lineWidth=pass?2.5:7;ctx.globalAlpha=pass?1:0.25;ctx.beginPath();for(const b of arr){const k=b.kind==='rail'?0.05:b.kind==='missile'?0.03:0.016;ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-b.vx*k,b.y-b.vy*k)}ctx.stroke()}}
 ctx.globalAlpha=1;
 for(const b of PB)if(b.kind==='glaive'){poly(SH.tri,b.x,b.y,11,b.spin,'#ffd84a');ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(b.x,b.y,2,0,TAU);ctx.fill()}
 for(const b of PB)if(b.kind==='pmine'){const bl=(time*6+b.x)%2<1;ctx.strokeStyle='#ffe14a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(b.x,b.y,6,0,TAU);ctx.stroke();ctx.fillStyle=bl?'#ffffff':'#ff8a4a';ctx.beginPath();ctx.arc(b.x,b.y,2.5,0,TAU);ctx.fill();ctx.strokeStyle='rgba(255,225,74,.15)';ctx.beginPath();ctx.arc(b.x,b.y,20,0,TAU);ctx.stroke()}
 for(const t of TURRETS){if(M.e_fortress){ctx.strokeStyle='rgba(255,216,74,.18)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(t.x,t.y,50,0,TAU);ctx.stroke()}poly(SH.layer,t.x,t.y+6,11,0,'#ffd84a');poly(SH.dart,t.x,t.y-4,8,(t.a||0)+Math.PI,'#ffd84a')}
 // lasers
 for(const[x,y,a,bw,f]of beams){const ex=x+Math.sin(a)*1100,ey=y-Math.cos(a)*1100,fl=0.85+R()*0.3;ctx.lineCap='butt';
  ctx.strokeStyle='rgba(79,243,255,.22)';ctx.lineWidth=bw*2.6*fl;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(ex,ey);ctx.stroke();
  ctx.strokeStyle='rgba(79,243,255,.8)';ctx.lineWidth=bw*fl;ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=bw*0.35;ctx.stroke()}
 // player
 ctx.globalCompositeOperation='source-over';
 const blink=P.inv>0&&((time*20|0)%2);
 if(M.clone)drawShip(W-P.x,P.y,'#ff8af0',0.45);
 if(P.dashI>0)drawShip(P.x,P.y,'#ffffff',0.8);else if(!blink)drawShip(P.x,P.y,P.od>0?'#ff3fa4':shipCol(),1);
 ctx.globalCompositeOperation='lighter';
 for(const[x,y]of orbs){poly(SH.dia,x,y,7,time*5,M.deflect?'#ff9af0':'#b8fbff')}
 if(P.shield){ctx.strokeStyle='rgba(79,243,255,.6)';ctx.lineWidth=2;ctx.beginPath();for(const[a,b]of reg(6,time)){ctx.lineTo(P.x+a*26,P.y+b*26)}ctx.closePath();ctx.stroke()}
 ultRender();
 if(P.bubble>0){ctx.strokeStyle='rgba(79,243,255,'+(0.4+0.3*Math.sin(time*10))+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(P.x,P.y,34,0,TAU);ctx.stroke()}
 if(M.warp){ctx.strokeStyle='rgba(122,184,255,.18)';ctx.lineWidth=1;ctx.setLineDash([4,6]);ctx.beginPath();ctx.arc(P.x,P.y,70+35*M.warp,0,TAU);ctx.stroke();ctx.setLineDash([])}
 if(P.focus||SET.hitbox){if(M.absorb&&P.focus){ctx.fillStyle='rgba(197,107,255,.12)';ctx.strokeStyle='rgba(197,107,255,.7)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(P.x,P.y,28+16*M.absorb,0,TAU);ctx.fill();ctx.stroke()}
  ctx.globalCompositeOperation='source-over';ctx.fillStyle='#fff';ctx.strokeStyle='#ff3fa4';ctx.lineWidth=2;ctx.beginPath();ctx.arc(P.x,P.y,3.5,0,TAU);ctx.fill();ctx.stroke();ctx.globalCompositeOperation='lighter'}
 if(P.charge>0.05){ctx.strokeStyle=P.charge>0.5?'#ffe14a':'rgba(255,225,74,.4)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(P.x,P.y,22,-Math.PI/2,-Math.PI/2+TAU*P.charge/1.6);ctx.stroke()}
 // enemy bullets
 if(SET.hc){ctx.globalCompositeOperation='source-over';ctx.globalAlpha=tstop>0?0.5:1;for(const b of EB){ctx.fillStyle='#000';ctx.beginPath();ctx.arc(b.x,b.y,b.r+2.4,0,TAU);ctx.fill();ctx.fillStyle=b.col;ctx.beginPath();ctx.arc(b.x,b.y,b.r+0.9,0,TAU);ctx.fill()}ctx.globalCompositeOperation='lighter'}
 else for(const b of EB){ctx.fillStyle=b.col;ctx.globalAlpha=tstop>0?0.2:0.32;ctx.beginPath();ctx.arc(b.x,b.y,b.r*1.75,0,TAU);ctx.fill();ctx.globalAlpha=tstop>0?0.5:0.9;ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,TAU);ctx.fill()}
 ctx.globalAlpha=1;ctx.fillStyle='#ffffff';ctx.beginPath();for(const b of EB){ctx.moveTo(b.x+b.r*0.5,b.y);ctx.arc(b.x,b.y,b.r*0.5,0,TAU)}ctx.fill();
 // fx
 ctx.lineWidth=2;for(const p of FX){ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.strokeStyle=p.col;ctx.beginPath();if(p.ghost){ctx.arc(p.x,p.y,8,0,TAU)}else{ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*0.04,p.y-p.vy*0.04)}ctx.stroke()}
 for(const r of RINGS){const k=1-r.t/r.max;ctx.globalAlpha=r.t/r.max;ctx.strokeStyle=r.col;ctx.lineWidth=3;ctx.beginPath();ctx.arc(r.x,r.y,r.r+(r.R-r.r)*k,0,TAU);ctx.stroke()}
 contentRender();ctx.strokeStyle='#bfe8ff';for(const b of BOLTS){ctx.globalAlpha=b.t/0.2;ctx.beginPath();ctx.moveTo(b.x1,b.y1);for(let i=1;i<6;i++){const k=i/6;ctx.lineTo(b.x1+(b.x2-b.x1)*k+rnd(-10,10),b.y1+(b.y2-b.y1)*k+rnd(-10,10))}ctx.lineTo(b.x2,b.y2);ctx.stroke()}
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='700 13px Orbitron,sans-serif';for(const t of TXT){ctx.globalAlpha=t.t;ctx.fillStyle=t.col;ctx.fillText(t.s,t.x,t.y)}ctx.globalAlpha=1;
 ctx.setTransform(DPR,0,0,DPR,0,0);hud()}
function hud(){ctx.textBaseline='top';ctx.fillStyle='#e9ecff';ctx.font='700 18px Orbitron,sans-serif';ctx.textAlign='left';ctx.fillText(String(score).padStart(8,'0'),14,12);
 ctx.font='600 12px Orbitron,sans-serif';ctx.fillStyle='#ffe14a';ctx.fillText('×'+mult.toFixed(1),14,36);ctx.fillStyle='#9097c4';ctx.fillText('GRAZE '+grazes,70,36);
 ctx.textAlign='right';ctx.fillStyle='#9097c4';ctx.fillText('HI '+String(Math.max(hi,score)).padStart(8,'0'),W-14,14);ctx.fillStyle='#4ff3ff';ctx.fillText('WAVE '+wave+(nullTier()?' · NULL '+nullTier():''),W-14,32);
 if(boss&&!boss.dead){ctx.globalAlpha=0.25;ctx.fillStyle=boss.col;ctx.fillRect(20,58,W-40,6);ctx.globalAlpha=1;ctx.fillRect(20,58,(W-40)*Math.max(0,boss.hp/boss.maxhp),6);ctx.textAlign='center';ctx.font='700 11px Orbitron,sans-serif';ctx.fillText(boss.name,W/2,70)}
 // bottom
 const by=H-26;ctx.textAlign='left';ctx.textBaseline='middle';
 for(let i=0;i<P.maxHp;i++){ctx.strokeStyle='#4ff3ff';ctx.lineWidth=2;ctx.strokeRect(14+i*20,by-6,14,12);if(i<P.hp){ctx.fillStyle='#4ff3ff';ctx.fillRect(17+i*20,by-3,8,6)}}
 let x=14+P.maxHp*20+8;if(M.shield){ctx.strokeStyle=P.shield?'#4ff3ff':'#2a3a66';ctx.beginPath();for(const[a,b]of reg(6))ctx.lineTo(x+7+a*7,by+b*7);ctx.closePath();ctx.stroke();x+=24}
 for(let i=0;i<P.maxBombs;i++){ctx.strokeStyle='#ff8a4a';ctx.beginPath();ctx.arc(x+7+i*18,by,6,0,TAU);ctx.stroke();if(i<P.bombs){ctx.fillStyle='#ff8a4a';ctx.fill()}}
 {const uy=by-24,ux=W/2-60,full=P.ult>=100;ctx.fillStyle='rgba(255,225,74,.18)';ctx.fillRect(ux,uy-3,120,6);ctx.fillStyle=full?((time*4)%1<0.5?'#ffe14a':'#ffffff'):'#ffe14a';ctx.fillRect(ux,uy-3,120*Math.min(1,P.ult/100),6);
  if(P.ultT>0){ctx.fillStyle=SHIP.c;ctx.fillRect(ux,uy-3,120*Math.min(1,P.ultT/6),6)}ctx.textAlign='center';ctx.fillStyle=full?'#ffe14a':'#8a8fb8';ctx.font='600 10px Orbitron,sans-serif';ctx.fillText(full?'ULTIMATE READY · V':P.ultT>0?ULTS[SHIP.id].n.toUpperCase():'ULTIMATE',W/2,uy-12)}
 ctx.textAlign='right';ctx.fillStyle='#ffe14a';ctx.font='600 11px Orbitron,sans-serif';ctx.fillText('PWR '+'■'.repeat(P.power)+'□'.repeat(4-P.power),W-14,by);
 if(M.dash){ctx.fillStyle=P.dashCd>0?'#5a5f88':'#4ff3ff';ctx.fillText('DASH',W-120,by)}
 if(M.graze){ctx.fillStyle='rgba(255,63,164,.25)';ctx.fillRect(W-150,by-22,136,4);ctx.fillStyle='#ff3fa4';ctx.fillRect(W-150,by-22,136*Math.min(1,P.odMeter/100),4)}
 const tm=[['OD',P.od,'#ff3fa4'],['TS',tstop,'#7ab8ff'],['PR',P.prism,'#ffffff'],['SH',P.bubble,'#4ff3ff']].filter(t=>t[1]>0);
 tm.forEach((t,i)=>{ctx.fillStyle=t[2];ctx.fillText(t[0]+' '+t[1].toFixed(1),W-14,by-40-i*16)});
 if(banner){const a=Math.min(1,banner.t*2);ctx.globalAlpha=a;ctx.textAlign='center';ctx.fillStyle=banner.c;ctx.font='900 34px Orbitron,sans-serif';ctx.fillText(banner.a,W/2,H*0.38);if(banner.b){ctx.font='600 14px Orbitron,sans-serif';ctx.fillStyle='#e9ecff';ctx.fillText(banner.b,W/2,H*0.38+34)}ctx.globalAlpha=1}}
