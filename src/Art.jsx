const X=(k,y)=>{const xt=52+k*27,xb=80+k*20;return xt+(xb-xt)*(y-100)/162}
function Drum({x,y,rot,sc=1}){
  return (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc})`}>
    <path d="M-7 24 -8 70" stroke="#140a0a" strokeWidth="19" strokeLinecap="round"/>
    <path d="M-7 24 -8 70" stroke="#f6ecd3" strokeWidth="11" strokeLinecap="round"/>
    <g stroke="#140a0a" strokeWidth="4.5" fill="#f6ecd3"><circle cx="-16" cy="74" r="8"/><circle cx="1" cy="76" r="8"/></g>
    <path d="M0-36C28-40 44-16 34 8 28 22 12 30 0 30-16 30-36 16-34-8-32-26-18-34 0-36Z" fill="#e39a2c" stroke="#140a0a" strokeWidth="5" strokeLinejoin="round"/>
    <path d="M-26 8C-28-8-20-24-4-28 8-30 20-26 28-14 22-18 8-20-4-14-16-8-20 2-18 16-22 18-25 14-26 8Z" fill="#b8661a" opacity=".55"/>
    <path d="M-22-14C-16-26-4-30 8-28" fill="none" stroke="#ffe2a0" strokeWidth="6" strokeLinecap="round"/>
    <g fill="#9c5212"><circle cx="12" cy="4" r="3"/><circle cx="-6" cy="14" r="2.6"/><circle cx="20" cy="-8" r="2.4"/><circle cx="2" cy="-6" r="2.2"/><circle cx="-14" cy="0" r="2.4"/></g>
    <g fill="#ffd98a"><circle cx="24" cy="12" r="2"/><circle cx="-2" cy="22" r="2"/><circle cx="-18" cy="-12" r="1.8"/></g>
  </g>)
}
export function Crate({className=''}){
  const stripes=[]
  for(let k=0;k<8;k++){
    const pts=[[X(k,80),80],[X(k+1,80),80],[X(k+1,290),290],[X(k,290),290]].map(p=>p.join(',')).join(' ')
    stripes.push(<polygon key={k} points={pts} fill={k%2?'#fbf3df':'#d81e24'}/>)
  }
  const body='M52 100Q160 140 268 100L240 262Q160 288 80 262Z'
  return (
  <svg className={className} viewBox="0 0 320 300" role="img" aria-label="Cubeta del Grupo KFC">
    <defs>
      <radialGradient id="cg" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#ffd000" stopOpacity=".8"/><stop offset="1" stopColor="#ffd000" stopOpacity="0"/></radialGradient>
      <clipPath id="bk"><path d={body}/></clipPath>
      <linearGradient id="sh" x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity=".42"/><stop offset=".22" stopColor="#000" stopOpacity=".04"/><stop offset=".62" stopColor="#fff" stopOpacity=".12"/><stop offset=".78" stopColor="#fff" stopOpacity="0"/><stop offset="1" stopColor="#000" stopOpacity=".42"/></linearGradient>
    </defs>
    <ellipse cx="160" cy="282" rx="112" ry="11" fill="#000" opacity=".5"/>
    <circle cx="160" cy="140" r="150" fill="url(#cg)" opacity=".6"/>
    <ellipse cx="160" cy="100" rx="108" ry="20" fill="#5a0b0e" stroke="#140a0a" strokeWidth="6"/>
    <Drum x={106} y={84} rot={-22} sc={.95}/>
    <Drum x={214} y={84} rot={22} sc={.95}/>
    <Drum x={160} y={72} rot={0} sc={1.08}/>
    <g clipPath="url(#bk)">{stripes}<rect x="40" y="80" width="240" height="220" fill="url(#sh)"/>
      <path d="M40 200Q160 236 280 200" fill="none" stroke="#140a0a" strokeWidth="4" opacity=".28"/>
      <path d="M40 240Q160 276 280 240" fill="none" stroke="#140a0a" strokeWidth="4" opacity=".28"/>
    </g>
    <path d={body} fill="none" stroke="#140a0a" strokeWidth="6" strokeLinejoin="round"/>
    <path d="M52 100Q160 140 268 100" fill="none" stroke="#fbf3df" strokeWidth="9" strokeLinecap="round"/>
    <path d="M52 100Q160 140 268 100" fill="none" stroke="#140a0a" strokeWidth="3" opacity=".5" transform="translate(0 6)"/>
    <g transform="translate(160 188)">
      <circle r="55" fill="#140a0a"/>
      <circle r="49" fill="#d81e24"/>
      <circle r="39" fill="#fbf3df" stroke="#140a0a" strokeWidth="3"/>
      <text y="14" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="42" fill="#ffd000" stroke="#140a0a" strokeWidth="7" strokeLinejoin="round" transform="translate(2 2)">KFC</text>
      <text y="14" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="42" fill="#d81e24" stroke="#140a0a" strokeWidth="3" paintOrder="stroke" strokeLinejoin="round">KFC</text>
      <g transform="translate(0 -29) scale(.28)"><path d="M0-26 8-8 28-6 13 8 17 28 0 18-17 28-13 8-28-6-8-8Z" fill="#ffd000" stroke="#140a0a" strokeWidth="9" strokeLinejoin="round"/></g>
      <path d="M-30 34-38 48 -22 44 -8 54 0 44 8 54 22 44 38 48 30 34Z" fill="#ffd000" stroke="#140a0a" strokeWidth="3.5" strokeLinejoin="round" opacity="0"/>
    </g>
  </svg>)
}
export function Star({size=18}){return <svg width={size} height={size} viewBox="-30 -30 60 60" aria-hidden="true"><path d="M0-26 8-8 28-6 13 8 17 28 0 18-17 28-13 8-28-6-8-8Z" fill="currentColor"/></svg>}
const S='stroke="#f7f1e3" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"'
export function Sticker({kind}){
  const p={stroke:'#f7f1e3',strokeWidth:3,strokeLinejoin:'round',strokeLinecap:'round'}
  if(kind==='leg') return <svg viewBox="0 0 64 64"><g {...p}><path d="M30 38 14 54" fill="none" strokeWidth="10"/><path d="M30 38 14 54" fill="none" stroke="#fff8e1" strokeWidth="4"/><circle cx="10" cy="52" r="5" fill="#f7f1e3"/><circle cx="15" cy="58" r="5" fill="#f7f1e3"/><ellipse cx="40" cy="24" rx="19" ry="15" transform="rotate(-35 40 24)" fill="#f0902f"/><path d="M33 16c4-3 9-3 13 0" fill="none" stroke="#fff3c4"/></g></svg>
  if(kind==='pad') return <svg viewBox="0 0 64 64"><g {...p}><rect x="5" y="18" width="54" height="30" rx="15" fill="#ff5a1f"/><path d="M19 27v12M13 33h12" strokeWidth="4"/><circle cx="43" cy="30" r="3.5" fill="#ffd23f"/><circle cx="50" cy="36" r="3.5" fill="#f7f1e3"/></g></svg>
  if(kind==='fries') return <svg viewBox="0 0 64 64"><g {...p}><rect x="14" y="6" width="8" height="30" fill="#ffd23f" transform="rotate(-10 18 20)"/><rect x="25" y="4" width="8" height="32" fill="#ffd23f"/><rect x="36" y="6" width="8" height="30" fill="#ffd23f" transform="rotate(8 40 20)"/><rect x="46" y="10" width="7" height="26" fill="#ffd23f" transform="rotate(16 49 22)"/><path d="M11 32H53L48 58H16Z" fill="#e8382f"/></g></svg>
  return <svg viewBox="0 0 64 64"><g {...p}><path d="M10 28a22 20 0 0 1 44 0z" fill="#f0902f"/><path d="M8 33q6 6 12 0t12 0 12 0 12 0" fill="none" stroke="#ffd000" strokeWidth="5"/><rect x="9" y="37" width="46" height="9" rx="4" fill="#7a3f1d"/><path d="M10 49h44a4 4 0 0 1-4 8H14a4 4 0 0 1-4-8z" fill="#f0902f"/></g></svg>
}
