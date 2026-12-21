let ctx=null, muted=false
const AC = typeof window!=='undefined' && (window.AudioContext||window.webkitAudioContext)
function c(){ if(!AC) return null; if(!ctx) ctx=new AC(); if(ctx.state==='suspended') ctx.resume(); return ctx }
export const setMuted = m => { muted=m }
export const unlock = () => { c() }
function tone(freq,dur,type='square',vol=.06,when=0,slide=0){
  const a=c(); if(!a||muted) return
  const t=a.currentTime+when, o=a.createOscillator(), g=a.createGain()
  o.type=type; o.frequency.setValueAtTime(freq,t); if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(40,freq+slide),t+dur)
  g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(.0001,t+dur)
  o.connect(g).connect(a.destination); o.start(t); o.stop(t+dur+.02)
}
function noise(dur,vol=.05,when=0,f0=400,f1=3000){
  const a=c(); if(!a||muted) return
  const t=a.currentTime+when, n=Math.floor(a.sampleRate*dur), buf=a.createBuffer(1,n,a.sampleRate), d=buf.getChannelData(0)
  for(let i=0;i<n;i++) d[i]=(Math.random()*2-1)*(1-i/n)
  const s=a.createBufferSource(); s.buffer=buf
  const bp=a.createBiquadFilter(); bp.type='bandpass'; bp.frequency.setValueAtTime(f0,t); bp.frequency.exponentialRampToValueAtTime(f1,t+dur)
  const g=a.createGain(); g.gain.value=vol
  s.connect(bp).connect(g).connect(a.destination); s.start(t)
}
export const sfx = {
  tick(){ tone(1150,.035,'square',.035) },
  thud(){ tone(110,.18,'sine',.2,0,-50); noise(.12,.06,0,200,900) },
  shake(){ for(let i=0;i<6;i++) tone(90+i*6,.08,'sawtooth',.05,i*.14) },
  whoosh(){ noise(.7,.07,0,300,4500) },
  reveal(){ [523,659,784,1047].forEach((f,i)=>tone(f,.5,'triangle',.09,i*.09)); tone(1568,.9,'sine',.07,.38); noise(.5,.05,0,2000,8000) },
  pop(){ tone(520,.08,'triangle',.06,0,200) }
}
