// Nullstorm · Sector hazards: debris, ion storms, gravity rifts
const HZNAME={debris:'Debris Field',ion:'Ion Storm',rift:'Gravity Rift'};
let HZ={kind:[],t:0,rt:0,cols:[],rift:null};
function sectorHaz(s){if(s<=0)return[];const one=['debris','ion','rift'];if(s<=3)return[one[s-1]];const combos=[['debris','ion'],['ion','rift'],['debris','rift'],['debris','ion','rift']];return combos[(s-4)%combos.length]}
function hazReset(){HZ={kind:sectorHaz(sector),t:2.5,rt:1,cols:[],rift:null};if(HZ.kind.includes('rift'))HZ.rift={x:W/2,y:H*0.42,vx:55}}
function rockPts(){const n=9,pts=[];for(let i=0;i<n;i++){const a=i*TAU/n,r=rnd(0.72,1.05);pts.push([Math.cos(a)*r,Math.sin(a)*r])}return pts}
function hazUpdate(dt){if(!HZ.kind.length)return;const active=phase==='fight';
 if(HZ.kind.includes('debris')&&active){HZ.rt-=dt;if(HZ.rt<=0){HZ.rt=rnd(1.1,2.2);const r=rnd(14,26),hp=r*0.9*hpMul;spawn('rock',rnd(30,W-30),-30,{r,hp,maxhp:hp,pts:rockPts(),vy:rnd(55,95),vx:rnd(-20,20),spin:rnd(-1.2,1.2),haz:1})}}
 if(HZ.kind.includes('ion')){HZ.t-=dt;if(HZ.t<=0&&active){HZ.t=rnd(2.2,3.4);HZ.cols.push({x:clamp(P.x+rnd(-130,130),30,W-30),w:48,warn:1.15,strike:0.35})}
  for(const c of HZ.cols){if(c.warn>0){c.warn-=dt;if(c.warn<=0){shake=Math.max(shake,6);noise(0.4,0.15,4000);for(const e of E)if(!e.dead&&Math.abs(e.x-c.x)<c.w/2+e.r)hurt(e,20*hpMul,true)}}
   else{c.strike-=dt;if(Math.abs(P.x-c.x)<c.w/2+2)playerHit();if(c.strike<=0)c.dead=1}}
  sweep(HZ.cols)}
 const g=HZ.rift;if(g){g.x+=g.vx*dt;if(g.x<80||g.x>W-80){g.vx*=-1;g.x=clamp(g.x,80,W-80)}
  const dx=g.x-P.x,dy=g.y-P.y,d=Math.hypot(dx,dy)||1;if(d<320&&P.dashI<=0&&!tp){const f=(1-d/320)*110*dt;P.x+=dx/d*f;P.y+=dy/d*f}
  for(const b of EB){if(b.dead)continue;const bx=g.x-b.x,by=g.y-b.y,q=bx*bx+by*by;if(q<57600){const bd=Math.sqrt(q)||1;b.vx+=bx/bd*160*dt;b.vy+=by/bd*160*dt;if(bd<16)b.dead=1}}}}
function hazRender(){const g=HZ.rift;
 if(g){ctx.globalCompositeOperation='source-over';ctx.fillStyle='#000';ctx.beginPath();ctx.arc(g.x,g.y,14,0,TAU);ctx.fill();ctx.globalCompositeOperation='lighter';
  for(let i=0;i<5;i++){ctx.strokeStyle=`rgba(122,184,255,${0.35-i*0.06})`;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(g.x,g.y,22+i*24+((time*30)%24),time*2+i,time*2+i+4.2);ctx.stroke()}}
 for(const c of HZ.cols){if(c.warn>0){const fl=(time*16|0)%2;ctx.strokeStyle=`rgba(255,225,74,${fl?0.55:0.25})`;ctx.lineWidth=1.5;ctx.setLineDash([10,8]);ctx.beginPath();ctx.moveTo(c.x-c.w/2,0);ctx.lineTo(c.x-c.w/2,H);ctx.moveTo(c.x+c.w/2,0);ctx.lineTo(c.x+c.w/2,H);ctx.stroke();ctx.setLineDash([])}
  else{ctx.fillStyle='rgba(255,240,160,.35)';ctx.fillRect(c.x-c.w/2,0,c.w,H);ctx.strokeStyle='#ffffff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(c.x,0);for(let y=0;y<H;y+=40)ctx.lineTo(c.x+rnd(-14,14),y);ctx.lineTo(c.x,H);ctx.stroke()}}}
