// Nullstorm · Particles, rings, gems, pickups
// ---------- effects ----------
function spark(x,y,col,n){if(!SET.fx)n=Math.ceil(n/3);for(let i=0;i<n&&FX.length<900;i++){const a=R()*TAU,s=rnd(60,260);FX.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rnd(0.2,0.5),max:0.5,col})}}
function boom(x,y,col,r){spark(x,y,col,8+r|0);spark(x,y,'#ffffff',4);RINGS.push({x,y,r:r*0.5,R:r*2.4,t:0.35,max:0.35,col});if(r>30)shake=Math.max(shake,8)}
function text(x,y,s,col){TXT.push({x,y,s,col,t:1})}
function gem(x,y,v){if(G.length<380)G.push({x,y,vx:rnd(-40,40),vy:rnd(-120,-40),v});else score+=v*10}
function drop(x,y,kind){PU.push({x,y,vx:rnd(-30,30),vy:-80,kind,t:0})}
function cancelB(b){if(b.dead)return;b.dead=1;if(G.length<380&&R()<0.5)G.push({x:b.x,y:b.y,vx:0,vy:rnd(-30,0),v:1,small:1});else score+=10}
function clearRadius(x,y,r){const r2=r*r;for(const b of EB){const dx=b.x-x,dy=b.y-y;if(dx*dx+dy*dy<r2)cancelB(b)}}
function explode(x,y,r,dmg,clr){const r2=r*r;for(const e of E){if(e.dead)continue;const dx=e.x-x,dy=e.y-y;if(dx*dx+dy*dy<r2+e.r*e.r*2)hurt(e,dmg)}if(clr)clearRadius(x,y,r);RINGS.push({x,y,r:6,R:r,t:0.3,max:0.3,col:'#ffb35c'});spark(x,y,'#ffb35c',6)}
