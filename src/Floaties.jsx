import {motion,useScroll,useTransform} from 'framer-motion'
import {Sticker} from './Art.jsx'
const ITEMS=[
 {k:'leg',l:'4%',t:'10%',s:76,d:9,r:-10,p:.18},{k:'pad',l:'91%',t:'8%',s:80,d:11,r:8,p:.3},
 {k:'fries',l:'92%',t:'46%',s:70,d:10,r:10,p:.12},{k:'burger',l:'3%',t:'44%',s:74,d:12,r:-8,p:.25},
 {k:'leg',l:'90%',t:'78%',s:64,d:9,r:14,p:.2},{k:'pad',l:'5%',t:'82%',s:60,d:10,r:-6,p:.15}]
export default function Floaties(){
  const {scrollY}=useScroll()
  return <div className="floaties" aria-hidden="true">{ITEMS.map((it,i)=>{
    const y=useTransform(scrollY,[0,3000],[0,-3000*it.p])
    return <motion.i key={i} className="fl" style={{left:it.l,top:it.t,width:it.s,height:it.s,y,'--r':it.r+'deg','--d':it.d+'s',animationDelay:-i*1.7+'s'}}><Sticker kind={it.k}/></motion.i>})}
  </div>
}
