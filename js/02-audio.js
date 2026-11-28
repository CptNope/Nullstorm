// Nullstorm · Sound effects and the adaptive synthwave soundtrack
// ---------- audio ----------
let AC=null,muted=store.get('ns_mute',false),lastShot=0,lastGraze=0,noiseBuf=null,sfxBus=null,musBus=null,musFilt=null;
const SET=Object.assign({mus:0.5,sfx:0.8,shake:1,fx:1,speed:1,hc:0,hitbox:0},store.get('ns_set',{})||{});
function applyVol(){if(!AC)return;sfxBus.gain.value=muted?0:SET.sfx;musBus.gain.value=muted?0:SET.mus*0.55}
function audioInit(){if(AC)return;try{AC=new(window.AudioContext||window.webkitAudioContext)();sfxBus=AC.createGain();sfxBus.connect(AC.destination);musFilt=AC.createBiquadFilter();musFilt.type='lowpass';musFilt.frequency.value=16000;musBus=AC.createGain();musBus.connect(musFilt).connect(AC.destination);applyVol();MUS.next=AC.currentTime+0.1}catch(e){AC=null}}
// ---- adaptive synthwave: chords per bar, layers by intensity ----
const MUS={step:0,next:0,bpm:124},PROG=[[0,3,7],[-4,0,3],[3,7,10],[-2,2,5]],KEYS=[0,3,-2,5];
const mtof=m=>440*Math.pow(2,(m-69)/12);
function mv(type,f,t,d,g,cut,att){const o=AC.createOscillator(),gg=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);gg.gain.setValueAtTime(0.0001,t);gg.gain.linearRampToValueAtTime(g,t+(att||0.008));gg.gain.exponentialRampToValueAtTime(0.0001,t+d);let n=o;if(cut){const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=cut;o.connect(fl);n=fl}n.connect(gg).connect(musBus);o.start(t);o.stop(t+d+0.05)}
function mn(t,d,g,type,freq){if(!noiseBuf)return;const sr=AC.createBufferSource(),fl=AC.createBiquadFilter(),gg=AC.createGain();sr.buffer=noiseBuf;fl.type=type;fl.frequency.value=freq;gg.gain.setValueAtTime(g,t);gg.gain.exponentialRampToValueAtTime(0.0001,t+d);sr.connect(fl).connect(gg).connect(musBus);sr.start(t,R()*0.5);sr.stop(t+d+0.02)}
function musI(){return(state==='play'||state==='pause'||state==='draft'||state==='event')?(boss&&!boss.dead?2:1):0}
function playStep(st16,t){const I=musI(),bar=(MUS.step>>4)&3,ch=PROG[bar],key=45+KEYS[sector%KEYS.length],spb=60/MUS.bpm/4;
 if(!noiseBuf){noiseBuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const c=noiseBuf.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=R()*2-1}
 if(st16===0)for(const n of ch){mv('sawtooth',mtof(key+12+n)*1.003,t,spb*16,0.022,900+I*500,0.4);mv('sawtooth',mtof(key+12+n)*0.997,t,spb*16,0.022,900+I*500,0.4)}
 const arpEvery=I>=2?1:2;if(st16%arpEvery===0){const n=ch[(st16/arpEvery|0)%3]+(st16>=8?12:0);mv(I?'square':'triangle',mtof(key+24+n),t,spb*1.6,I?0.03:0.045,2400+I*1500)}
 if(I>=1){if(st16%2===0)mv('sawtooth',mtof(key+ch[0]+(st16%4===2?12:0)),t,spb*1.8,0.09,500+I*350);
  if(st16%4===0){const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(42,t+0.12);g.gain.setValueAtTime(0.5,t);g.gain.exponentialRampToValueAtTime(0.0001,t+0.22);o.connect(g).connect(musBus);o.start(t);o.stop(t+0.25)}
  if(st16===4||st16===12)mn(t,0.16,I>=2?0.2:0.12,'bandpass',1800);
  if(I>=2||st16%4===2)mn(t,0.04,st16%4===2?0.06:0.03,'highpass',7000);
  if(I>=2&&st16===0&&bar===0)mn(t,0.9,0.09,'highpass',5000)}}
function musTick(){if(!AC||AC.state!=='running')return;const spb=60/MUS.bpm/4;if(MUS.next<AC.currentTime-0.25)MUS.next=AC.currentTime+0.05;
 while(MUS.next<AC.currentTime+0.15){try{if(SET.mus>0&&!muted)playStep(MUS.step&15,MUS.next)}catch(e){}MUS.step=(MUS.step+1)%64;MUS.next+=spb}
 const muf=state==='play'||state==='title'?16000:state==='over'?2500:800;musFilt.frequency.setTargetAtTime(muf,AC.currentTime,0.15)}
setInterval(musTick,30);
function tone(f,d,type,vol,slide){if(!AC||muted)return;try{const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,slide),t+d);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g).connect(sfxBus);o.start(t);o.stop(t+d+0.02)}catch(e){}}
function noise(d,vol,freq){if(!AC||muted)return;try{if(!noiseBuf){noiseBuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const ch=noiseBuf.getChannelData(0);for(let i=0;i<ch.length;i++)ch[i]=R()*2-1}
 const t=AC.currentTime,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf;f.type='lowpass';f.frequency.setValueAtTime(freq,t);f.frequency.exponentialRampToValueAtTime(60,t+d);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(0.0001,t+d);s.connect(f).connect(g).connect(sfxBus);s.start(t);s.stop(t+d)}catch(e){}}
const sfx={shot(){if(time-lastShot<0.09)return;lastShot=time;tone(900,0.05,'square',0.012,500)},
 boom(big){noise(big?0.9:0.3,big?0.32:0.09,big?1800:2600)},hit(){tone(170,0.45,'sawtooth',0.12,40);noise(0.5,0.25,1200)},
 pick(){tone(660,0.08,'triangle',0.07,1320)},power(){tone(440,0.3,'triangle',0.1,1760)},
 graze(){if(time-lastGraze<0.05)return;lastGraze=time;tone(2000,0.03,'sine',0.02)},
 bomb(){noise(1.4,0.4,3000);tone(90,1,'sine',0.25,30)},draft(){tone(520,0.12,'triangle',0.08,780);setTimeout(()=>tone(780,0.15,'triangle',0.08,1170),90)},
 dash(){tone(300,0.15,'sawtooth',0.05,1200)},warn(){tone(110,0.6,'square',0.08,90)}};
