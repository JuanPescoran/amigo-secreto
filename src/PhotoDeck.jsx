import {useEffect,useRef,useState} from 'react'
import {motion} from 'framer-motion'
import {img} from './lib.js'

const pos=(slot)=>({x:slot*16,y:-slot*10,rotate:slot===0?0:(slot%2?4:-4)*slot*.7,scale:1-slot*.045})

export default function PhotoDeck({photos,alt,reduce,dark}){
  const n=photos.length
  const [idx,setIdx]=useState(0)
  const [prev,setPrev]=useState(null)
  const [paused,setPaused]=useState(false)
  const t0=useRef(0)
  const go=d=>{ if(n<2) return; setPrev(idx); setIdx(i=>(i+d+n)%n) }
  useEffect(()=>{
    if(n<2||reduce||paused) return
    const t=setInterval(()=>go(1),3400); return()=>clearInterval(t)
  },[n,paused,idx,reduce])
  const onKey=e=>{ if(e.key==='ArrowRight') go(1); if(e.key==='ArrowLeft') go(-1) }
  return (
  <div className={'deck'+(dark?' dark':'')} onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocus={()=>setPaused(true)} onBlur={()=>setPaused(false)}
       role="group" aria-roledescription="carrusel" aria-label={`Fotos de ${alt}`} tabIndex={n>1?0:-1} onKeyDown={onKey}>
    <div className="deck-stage">
      {photos.map((src,i)=>{
        const slot=(i-idx+n)%n, p=pos(Math.min(slot,3)), leaving=i===prev&&n>1&&!reduce
        return (
        <motion.div key={src.s} className="deck-card" aria-hidden={slot!==0}
          style={{zIndex:leaving?n+2:n-slot, pointerEvents:slot===0?'auto':'none'}}
          initial={false}
          animate={leaving
            ?{x:[0,'62%',p.x],y:[0,-30,p.y],rotate:[0,16,p.rotate],scale:[1,1.02,p.scale],opacity:slot>2?0:1}
            :{...p,opacity:slot>2?0:1}}
          transition={leaving?{duration:.75,times:[0,.45,1],ease:'easeInOut'}:{type:'spring',stiffness:170,damping:20}}
          drag={slot===0&&n>1?'x':false} dragSnapToOrigin dragElastic={.4}
          onDragEnd={(e,info)=>{ if(Math.abs(info.offset.x)>50) go(info.offset.x<0?1:-1) }}
          onTap={()=>go(1)} whileHover={slot===0&&n>1?{rotate:-1.5,scale:1.02}:undefined}>
          <img src={img(src.s)} style={{objectPosition:src.p}} alt={slot===0?`Foto ${i+1} de ${n}, ${alt}`:''} draggable="false" loading={i===0?'eager':'lazy'}/>
        </motion.div>)})}
    </div>
    {n>1&&<div className="deck-ui">
      <button type="button" className="deck-btn" onClick={()=>go(-1)} aria-label="Foto anterior">‹</button>
      <span className="deck-dots" aria-hidden="true">{photos.map((_,i)=><i key={i} className={i===idx?'on':''}/>)}</span>
      <button type="button" className="deck-btn" onClick={()=>go(1)} aria-label="Foto siguiente">›</button>
    </div>}
  </div>)
}

export function CardImg({f}){
  const [i,setI]=useState(0), n=f.photos.length
  const ref=useRef(null)
  useEffect(()=>{
    const el=ref.current?.closest('button'); if(!el||n<2) return
    let t; const on=()=>{t=setInterval(()=>setI(x=>(x+1)%n),1100); setI(x=>(x+1)%n)}, off=()=>{clearInterval(t);setI(0)}
    el.addEventListener('mouseenter',on); el.addEventListener('mouseleave',off); el.addEventListener('focus',on); el.addEventListener('blur',off)
    return()=>{clearInterval(t);el.removeEventListener('mouseenter',on);el.removeEventListener('mouseleave',off);el.removeEventListener('focus',on);el.removeEventListener('blur',off)}
  },[n])
  return <span ref={ref} className="cimg">{f.photos.map((s,k)=><img key={s.s} src={img(s.s)} style={{objectPosition:s.p}} alt="" loading="lazy" className={k===i?'on':''}/>)}</span>
}
