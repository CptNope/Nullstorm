// Nullstorm · Constants, helpers, canvas sizing, storage
const W=540,H=800,TAU=Math.PI*2;
const $=s=>document.querySelector(s);
const cv=$('#cv'),ctx=cv.getContext('2d'),scr=$('#screen'),stage=$('#stage');
let RNG=Math.random;
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function withRng(rng,fn){if(!rng)return fn();const prev=RNG;RNG=rng;try{return fn()}finally{RNG=prev}}
const R=()=>RNG(),rnd=(a,b)=>a+R()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v,pick=a=>a[(R()*a.length)|0];
let DPR=1,SC=1;
function fit(){const r=stage.getBoundingClientRect();let h=r.height-16,w=h*W/H;if(w>r.width-16){w=r.width-16;h=w*H/W}
 w=Math.max(200,w);h=w*H/W;scr.style.width=w+'px';scr.style.height=h+'px';SC=w/W;scr.style.fontSize=Math.max(13,16*SC)+'px';
 DPR=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR)}
const stageObs=new ResizeObserver(fit);stageObs.observe(stage);

const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
