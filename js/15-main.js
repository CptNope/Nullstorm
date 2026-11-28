// Nullstorm · Main loop
// ---------- loop ----------
let last=performance.now();
function frame(now){const dt=Math.min(0.033,(now-last)/1000);last=now;try{pollPad();if(state==='play')update(dt);else if(state!=='pause'&&state!=='draft'&&state!=='event')bgUpdate(dt);render()}catch(err){console.error(err)}requestAnimationFrame(frame)}
fit();requestAnimationFrame(frame);
