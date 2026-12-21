import {useEffect,useMemo,useRef,useState} from 'react'
import {motion,animate,useMotionValue,useMotionValueEvent,AnimatePresence} from 'framer-motion'
import confetti from 'canvas-confetti'
import {FRIENDS,RARITY,img,first} from './lib.js'
import {sfx} from './sound.js'
import {Crate,Star} from './Art.jsx'
import PhotoDeck from './PhotoDeck.jsx'

const LEN=64, TARGET_IDX=52, GOLD='#ffd000'
const rand=n=>Math.floor(Math.random()*n)

function buildStrip(giver,target){
  const pool=FRIENDS.filter(f=>f!==giver)
  const items=[]
  for(let i=0;i<LEN;i++){
    let f=pool[rand(pool.length)]
    while(i>0&&f===items[i-1].f&&pool.length>1) f=pool[rand(pool.length)]
    items.push({f,c:RARITY[rand(RARITY.length)],p:f.photos[rand(f.photos.length)]})
  }
  items[TARGET_IDX]={f:target,c:GOLD,p:target.photos[0]}
  // vecinos del objetivo distintos a él, para el casi-casi
  for(const j of [TARGET_IDX-1,TARGET_IDX+1]) while(items[j].f===target) {const g=pool[rand(pool.length)];items[j]={f:g,c:RARITY[rand(RARITY.length)],p:g.photos[0]}}
  return items
}

export default function Opener({giver,target,reduce,onClose,onSeen}){
  const [phase,setPhase]=useState(reduce?'reveal':'shake')
  const items=useMemo(()=>buildStrip(giver,target),[giver,target])
  const viewport=useRef(null), btn=useRef(null), ctl=useRef(null), timers=useRef([])
  const x=useMotionValue(0)
  const [w,setW]=useState(()=>innerWidth<620?132:176)
  const last=useRef(-1), ptr=useRef(null)

  const clearT=()=>{timers.current.forEach(clearTimeout);timers.current=[]}
  const later=(fn,ms)=>{timers.current.push(setTimeout(fn,ms))}

  const reveal=()=>{
    clearT(); ctl.current?.stop(); setPhase('reveal'); onSeen?.()
    sfx.reveal()
    if(!reduce){
      const o={colors:['#ffd000','#ff5a1f','#c4161c','#f7f1e3'],zIndex:300,disableForReducedMotion:true}
      confetti({...o,particleCount:130,spread:80,startVelocity:55,origin:{x:.5,y:.62}})
      later(()=>confetti({...o,particleCount:60,angle:60,spread:60,origin:{x:0,y:.7}}),250)
      later(()=>confetti({...o,particleCount:60,angle:120,spread:60,origin:{x:1,y:.7}}),250)
    }
  }

  useEffect(()=>{
    document.body.style.overflow='hidden'
    const onR=()=>setW(innerWidth<620?132:176)
    addEventListener('resize',onR)
    return()=>{document.body.style.overflow='';removeEventListener('resize',onR);clearT();ctl.current?.stop()}
  },[])

  useEffect(()=>{
    if(phase==='reveal'&&reduce){onSeen?.()}
  },[])

  useEffect(()=>{
    if(phase==='shake'){ sfx.shake(); later(()=>{sfx.thud();setPhase('roll')},1700) }
    if(phase==='roll'){
      const cw=viewport.current?.offsetWidth||innerWidth
      const jitter=(Math.random()*.7-.35)*w
      const final=cw/2-(TARGET_IDX*w+w/2+jitter)
      x.set(cw/2-w/2); last.current=-1
      sfx.whoosh()
      ctl.current=animate(x,final,{duration:7.4,ease:[.07,.72,.11,1],onComplete:()=>{ later(reveal,1100) }})
    }
    if(phase==='reveal') later(()=>btn.current?.focus(),300)
  },[phase])

  useMotionValueEvent(x,'change',v=>{
    if(phase!=='roll') return
    const cw=viewport.current?.offsetWidth||innerWidth
    const idx=Math.floor((cw/2-v)/w)
    if(idx!==last.current){
      last.current=idx; sfx.tick()
      const el=ptr.current; if(el){el.classList.remove('kick');void el.offsetWidth;el.classList.add('kick')}
    }
  })

  useEffect(()=>{
    const k=e=>{ if(e.key==='Escape'&&phase==='reveal') onClose() }
    addEventListener('keydown',k); return()=>removeEventListener('keydown',k)
  },[phase])

  return (
  <motion.div className="opener" role="dialog" aria-modal="true" aria-label="Abriendo la caja" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.35}}>
    <div className="vignette" aria-hidden="true"/>
    {phase!=='reveal'&&<button className="skip" onClick={reveal}>Saltar animación</button>}
    <div className="sr" aria-live="polite">{phase==='reveal'?`Te tocó ${target.name}`:'Abriendo la caja'}</div>

    <AnimatePresence mode="wait">
    {phase==='shake'&&(
      <motion.div key="shake" className="op-center" exit={{opacity:0,scale:.8}}>
        <div className="crate-shake"><Crate/></div>
        <p className="op-title">Abriendo caja…</p>
      </motion.div>)}

    {phase==='roll'&&(
      <motion.div key="roll" className="op-roll" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
        <p className="op-title">Caja del Grupo KFC</p>
        <div className="viewport" ref={viewport} style={{'--w':w+'px'}}>
          <motion.div className="strip" style={{x}}>
            {items.map((it,i)=>(
              <div key={i} className="chip-card" style={{'--rc':it.c,width:w}}>
                <div className="cc-img"><img src={img(it.p.s)} style={{objectPosition:it.p.p}} alt="" draggable="false"/></div>
                <div className="cc-name">{first(it.f)}</div>
              </div>))}
          </motion.div>
          <div className="pointer" ref={ptr} aria-hidden="true"/>
          <div className="fade l" aria-hidden="true"/><div className="fade r" aria-hidden="true"/>
        </div>
        <p className="op-sub">¿A quién te tocó?</p>
      </motion.div>)}

    {phase==='reveal'&&(
      <motion.div key="reveal" className="op-reveal" initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}} transition={{type:'spring',stiffness:140,damping:16}}>
        <div className="rays" aria-hidden="true"/>
        <p className="rare"><Star size={16}/> Objeto especial raro <Star size={16}/></p>
        <motion.div className="reveal-deck" initial={{rotate:-6,y:30,opacity:0}} animate={{rotate:0,y:0,opacity:1}} transition={{type:'spring',stiffness:120,damping:12,delay:.1}}><PhotoDeck photos={target.photos} alt={target.name} reduce={reduce} dark/></motion.div>
        <h2 className="reveal-name">{first(target)}</h2>
        {target.name!==target.nick&&<p className="reveal-full">{target.name}</p>}
        <p className="reveal-tag">{target.tagline}</p>
        <div className="reveal-actions">
          <button ref={btn} className="btn primary" onClick={onClose}>Ver su ficha completa</button>
        </div>
      </motion.div>)}
    </AnimatePresence>
  </motion.div>)
}
