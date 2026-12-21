import {useEffect,useRef,useState,useCallback} from 'react'
import {motion,AnimatePresence,useMotionValue,useSpring,useTransform} from 'framer-motion'
import {DRAFT,RULES,FRIENDS,lookup,img,first,store} from './lib.js'
import {sfx,setMuted,unlock} from './sound.js'
import {Crate,Star} from './Art.jsx'
import Floaties from './Floaties.jsx'
import Opener from './Opener.jsx'
import PhotoDeck,{CardImg} from './PhotoDeck.jsx'

const reduce=typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion:reduce)').matches
const DEMO='vista-previa'

function Chips({title,list,empty}){
  return <div className="cg"><h4>{title}</h4>
    <ul>{(list&&list.length?list:[empty]).map((x,i)=><li key={i} className={list&&list.length?'':'none'}>{x}</li>)}</ul></div>
}

function Ficha({f,id,onReplay,compact}){
  return (
  <article className={'ficha'+(compact?' compact':'')} style={{'--theme':f.color}} aria-labelledby={id}>
    <div className="f-photo"><PhotoDeck photos={f.photos} alt={f.name} reduce={reduce}/></div>
    <div className="f-body">
      <p className="f-kicker"><Star size={14}/> {compact?'Ficha':<>Tu víctima <span aria-hidden="true">💀</span></>}</p>
      <h3 id={id}>{f.name}</h3>
      <p className="f-tag">{f.tagline}</p>
      <p className="f-handle">En el chat: <b>{f.handle}</b></p>
      <blockquote className="f-quote"><p>“{f.quote}”</p><footer>— {f.nick}, una vez</footer></blockquote>
      <div className="cg lore"><h4>Expediente</h4><ul>{f.lore.map((x,i)=><li key={i}>{x}</li>)}</ul></div>
      <div className="f-groups">
        <Chips title="Hobbies" list={f.hobbies} empty="Pendiente"/>
        <Chips title="Qué le gusta" list={f.likes} empty="Pendiente"/>
        <Chips title="Ideas de regalo" list={f.ideas} empty="Pendiente"/>
        <Chips title="Mejor evita" list={f.avoid} empty="Nada anotado"/>
      </div>
      {onReplay&&<button className="btn ghost" onClick={onReplay}>Ver la animación otra vez</button>}
    </div>
  </article>)
}

function Tilt({children,className,...rest}){
  const rx=useMotionValue(0), ry=useMotionValue(0)
  const sx=useSpring(rx,{stiffness:200,damping:18}), sy=useSpring(ry,{stiffness:200,damping:18})
  const onMove=e=>{ if(reduce) return; const r=e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX-r.left)/r.width-.5)*14); rx.set(-((e.clientY-r.top)/r.height-.5)*14) }
  const onLeave=()=>{rx.set(0);ry.set(0)}
  return <motion.button className={className} style={{rotateX:sx,rotateY:sy,transformPerspective:700}} onMouseMove={onMove} onMouseLeave={onLeave} whileHover={reduce?{}:{y:-8,scale:1.03}} whileTap={{scale:.98}} {...rest}>{children}</motion.button>
}

function Modal({f,onClose}){
  useEffect(()=>{
    const k=e=>e.key==='Escape'&&onClose(); addEventListener('keydown',k)
    document.body.style.overflow='hidden'
    return()=>{removeEventListener('keydown',k);document.body.style.overflow=''}
  },[])
  return <motion.div className="modal" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}>
    <motion.div className="modal-box" role="dialog" aria-modal="true" aria-label={f.name} initial={{y:40,scale:.95}} animate={{y:0,scale:1}} exit={{y:30,opacity:0}} onClick={e=>e.stopPropagation()}>
      <button className="x" onClick={onClose} aria-label="Cerrar">×</button>
      <Ficha f={f} id="mf" compact/>
    </motion.div>
  </motion.div>
}

export default function App(){
  const [tok,setTok]=useState(()=>decodeURIComponent(location.hash.slice(1)))
  const [status,setStatus]=useState('loading') // loading | nolink | bad | ready | unsupported
  const [me,setMe]=useState(null)
  const [open,setOpen]=useState(false)
  const [seen,setSeen]=useState(false)
  const [modal,setModal]=useState(null)
  const [mute,setMute]=useState(false)
  const fichaRef=useRef(null)

  useEffect(()=>{const h=()=>setTok(decodeURIComponent(location.hash.slice(1)));addEventListener('hashchange',h);return()=>removeEventListener('hashchange',h)},[])
  useEffect(()=>{
    let alive=true; setMe(null); setOpen(false); setSeen(false); setStatus('loading')
    ;(async()=>{
      try{
        if(!tok){ if(alive) setStatus('nolink'); return }
        if(tok===DEMO){ const t=FRIENDS[Math.floor(Math.random()*FRIENDS.length)]; if(alive){setMe({demo:true,giver:{name:'Invitado'},target:t});setStatus('ready')} return }
        if(!(window.crypto&&crypto.subtle)){ if(alive) setStatus('unsupported'); return }
        const r=await lookup(tok)
        if(!alive) return
        if(!r){ setStatus('bad'); return }
        setMe(r); setSeen(store.get('seen:'+tok)==='1'); setStatus('ready')
      }catch(e){ if(alive) setStatus('bad') }
    })()
    return()=>{alive=false}
  },[tok])
  useEffect(()=>{setMuted(mute)},[mute])

  const start=()=>{ unlock(); setOpen(true) }
  const onSeen=useCallback(()=>{ setSeen(true); if(tok!==DEMO) store.set('seen:'+tok,'1') },[tok])
  const close=()=>{ setOpen(false); setTimeout(()=>fichaRef.current?.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'}),120) }
  const myName=me&&!me.demo?first(me.giver):null

  return (<>
    <Floaties/>
    <header className="top">
      <a className="brand" href="#" onClick={e=>{e.preventDefault();history.replaceState(null,'',location.pathname+location.search+(tok?'#'+tok:''));scrollTo({top:0,behavior:'smooth'})}}><Star size={20}/> Amigo secreto</a>
      <nav aria-label="Secciones"><a href="#reglas" onClick={e=>{e.preventDefault();document.getElementById('reglas').scrollIntoView({behavior:'smooth'})}}>Reglas</a><a href="#patas" onClick={e=>{e.preventDefault();document.getElementById('patas').scrollIntoView({behavior:'smooth'})}}>Los patas</a>
        <button className="snd" onClick={()=>{setMute(m=>!m)}} aria-pressed={mute} aria-label={mute?'Activar sonido':'Silenciar sonido'}>{mute?'Sonido: off':'Sonido: on'}</button></nav>
    </header>

    <main>
    <section className="hero">
      <div className="hero-copy">
        <p className="edition">Edición Grupo KFC</p>
        <h1>Abre la caja.<br/><span>Saca a tu pata.</span></h1>
        <p className="lead">Sin cuentas ni claves, causa. {status==='ready'?'Cuando estés solo y nadie te mire el celular, dale al botón.':'Abre tu link personal y dale al botón cuando estés solo.'}</p>

        {status==='loading'&&<div className="skel" role="status" aria-label="Buscando tu sobre"><i/><i/></div>}
        {status==='ready'&&<div className="cta-row">
          <button className="btn primary big" onClick={start}>{seen?'Abrir otra vez':myName?`Abrir caja, ${myName}`:'Abrir caja de prueba'}</button>
          {me?.demo&&<span className="note">Vista previa: el amigo que sale es al azar, no es el tuyo.</span>}
        </div>}
        {status==='nolink'&&<div className="msg"><p><b>Este link no trae tu código.</b> Pídele a Juan tu link personal.</p><a className="btn ghost" href={'#'+DEMO}>Ver cómo es (vista previa)</a></div>}
        {status==='bad'&&<div className="msg err" role="alert"><p><b>Este código no abre ninguna caja.</b> Revisa que copiaste el link completo.</p><a className="btn ghost" href={'#'+DEMO}>Ver la vista previa</a></div>}
        {status==='unsupported'&&<div className="msg err" role="alert"><p><b>Tu navegador no puede abrir la caja.</b> Prueba con Chrome o Safari actualizado.</p></div>}
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="beam"/><Crate className="crate-hero"/>
      </div>
    </section>

    {status==='ready'&&<section className="ficha-sec" id="ficha" ref={fichaRef} aria-label="Tu amigo secreto">
      {seen
        ? <Ficha f={me.target} id="myf" onReplay={start}/>
        : <div className="locked"><div className="lock-ico" aria-hidden="true"><svg viewBox="0 0 48 48"><rect x="8" y="21" width="32" height="22" rx="5" fill="#ffd000" stroke="#140a0a" strokeWidth="3"/><path d="M15 21v-6a9 9 0 0 1 18 0v6" fill="none" stroke="#f7f1e3" strokeWidth="4" strokeLinecap="round"/></svg></div><div><h2>Tu ficha está bloqueada</h2><p>Abre la caja y aquí aparece tu amigo, con sus hobbies, gustos e ideas de regalo.</p></div></div>}
    </section>}

    <section className="rules" id="reglas" aria-labelledby="rt">
      <div className="rules-head">
        <h2 id="rt">Las reglas</h2>
        <p className="deliver"><b>Entrega:</b> salida al airsoft · fecha por definir</p>
        {DRAFT&&<p className="draft">Borrador: los datos de cada pata son provisionales hasta que Juan los apruebe.</p>}
      </div>
      <ol>{RULES.map((r,i)=><motion.li key={i} initial={reduce?false:{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-40px'}} transition={{delay:(i%3)*.06}}>
        <span className="n">{i+1}</span><div><b>{r[0]}</b><span>{r[1]}</span></div></motion.li>)}</ol>
    </section>

    <section className="patas" id="patas" aria-labelledby="gt">
      <h2 id="gt">Los patas del grupo</h2>
      <p className="sub">Toca uno para ver su ficha.</p>
      <div className="grid">{FRIENDS.map((f,i)=>
        <Tilt key={f.name} className={'pcard c'+(i%4)} style={{'--c':f.color}} onClick={()=>{sfx.pop();setModal(f)}}>
          <span className="p-img"><CardImg f={f}/></span>
          <span className="p-name">{first(f)}</span>
          <span className="p-tag">{f.tagline}</span>
        </Tilt>)}
      </div>
    </section>
    </main>

    <footer className="foot"><p>Hecho con amor por el único: Juancito tu terror, para el mejor grupito del William Prescott.</p></footer>

    <AnimatePresence>{open&&me&&<Opener key="op" giver={me.giver} target={me.target} reduce={reduce} onClose={close} onSeen={onSeen}/>}</AnimatePresence>
    <AnimatePresence>{modal&&<Modal key="md" f={modal} onClose={()=>setModal(null)}/>}</AnimatePresence>
  </>)
}
