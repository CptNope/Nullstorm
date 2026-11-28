// Nullstorm · Keyboard, touch and gamepad
// ---------- input ----------
const K={};
addEventListener('keydown',e=>{audioInit();const k=e.key.toLowerCase();if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();const fresh=!K[k];K[k]=true;if(!fresh)return;
 press(k,e)});
function press(k,e){
 if(k==='m'){muted=!muted;store.set('ns_mute',muted);applyVol();return}
 const on=id=>$('#'+id).classList.contains('on');
 if(on('ovSet')||on('ovHangar')||on('ovRec')||on('ovCodex')||on('ovTrials')){if(k==='escape')$(on('ovSet')?'#bSBack':on('ovRec')?'#bRBack':on('ovCodex')?'#bCxBack':on('ovTrials')?'#bTrBack':'#bHBack').click();return}
 if(state==='title'){if(k==='enter'||k===' ')reset();else if(k==='arrowleft'||k==='a')selShip(shipSel-1);else if(k==='arrowright'||k==='d')selShip(shipSel+1)}
 else if(state==='over'&&(k==='enter'||k===' ')&&on('ovOver'))toTitle();
 else if(state==='play'){if(k==='v'||k==='u')ult();else if(k==='x'||k==='k')bomb();else if(k==='c'||k==='l')dash();else if(k==='p'||k==='escape')pause()}
 else if(state==='pause'){if(k==='p'||k==='escape'||k==='enter')resume()}
 else if(state==='event'){if(k>='1'&&k<='3')chooseEvent(+k-1);else if(k==='0')skipEvent();else if(k==='arrowdown'||k==='s'){evSel=(evSel+1)%evChoices.length;markEv()}else if(k==='arrowup'||k==='w'){evSel=(evSel+evChoices.length-1)%evChoices.length;markEv()}else if(k==='enter'||k===' '){e&&e.preventDefault();chooseEvent(evSel)}}
 else if(state==='draft'){if(k>='1'&&k<='4')choose(+k-1);else if(k==='r')reroll();else if(k==='b')toggleBan();else if(k==='0')skipDraft();else if(k==='arrowdown'||k==='s'){sel=(sel+1)%choices.length;markSel()}else if(k==='arrowup'||k==='w'){sel=(sel+choices.length-1)%choices.length;markSel()}else if(k==='enter'||k===' '){e&&e.preventDefault();choose(sel)}}}
let padPrev={},padAx=0,padAy=0,padFocus=false;
function pollPad(){let gp=null;try{const gps=navigator.getGamepads?navigator.getGamepads():[];for(const g of gps)if(g&&g.connected){gp=g;break}}catch(e){}
 if(!gp){padAx=padAy=0;padFocus=false;return}
 const b=i=>!!(gp.buttons[i]&&gp.buttons[i].pressed);let ax=gp.axes[0]||0,ay=gp.axes[1]||0;if(Math.hypot(ax,ay)<0.22){ax=0;ay=0}
 if(b(12))ay=-1;if(b(13))ay=1;if(b(14))ax=-1;if(b(15))ax=1;padAx=ax;padAy=ay;padFocus=b(4)||b(5)||b(6)||b(7);
 const map={0:state==='play'?'c':'enter',1:state==='play'?'x':null,2:state==='play'?'x':null,3:state==='play'?'v':'r',8:'b',9:state==='play'||state==='pause'?'p':'enter',12:'arrowup',13:'arrowdown',14:'arrowleft',15:'arrowright'};
 for(const i in map){const now=b(+i);if(now&&!padPrev[i]&&map[i]){audioInit();press(map[i])}padPrev[i]=now}}
addEventListener('keyup',e=>{K[e.key.toLowerCase()]=false});
addEventListener('blur',()=>{for(const k in K)K[k]=false;pause()});
cv.addEventListener('pointerdown',e=>{audioInit();if(state!=='play')return;tp={id:e.pointerId,sx:e.clientX,sy:e.clientY,px:P.x,py:P.y,tx:P.x,ty:P.y};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(!tp||e.pointerId!==tp.id)return;const k=e.pointerType==='touch'?1.4:1;tp.tx=clamp(tp.px+(e.clientX-tp.sx)/SC*k,12,W-12);tp.ty=clamp(tp.py+(e.clientY-tp.sy)/SC*k,20,H-20)});
const endTp=e=>{if(tp&&e.pointerId===tp.id)tp=null};cv.addEventListener('pointerup',endTp);cv.addEventListener('pointercancel',endTp);
const tf=$('#tFocus');tf.addEventListener('pointerdown',e=>{e.preventDefault();audioInit();vFocus=true;tf.classList.add('on')});
for(const ev of['pointerup','pointercancel','pointerleave'])tf.addEventListener(ev,()=>{vFocus=false;tf.classList.remove('on')});
$('#tUlt').addEventListener('pointerdown',e=>{e.preventDefault();audioInit();ult()});$('#tBomb').addEventListener('pointerdown',e=>{e.preventDefault();audioInit();bomb()});$('#tDash').addEventListener('pointerdown',e=>{e.preventDefault();audioInit();dash()});
