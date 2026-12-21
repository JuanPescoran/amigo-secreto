export function Crate({className=''}){
  return (
  <svg className={className} viewBox="0 0 320 300" role="img" aria-label="Caja del Grupo KFC">
    <defs>
      <linearGradient id="cf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d81e24"/><stop offset="1" stopColor="#8f0f14"/></linearGradient>
      <linearGradient id="ct" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f2282e"/><stop offset="1" stopColor="#b3141a"/></linearGradient>
      <linearGradient id="cs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6d0a0e"/><stop offset="1" stopColor="#9d1218"/></linearGradient>
      <radialGradient id="cg" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#ffd000" stopOpacity=".75"/><stop offset="1" stopColor="#ffd000" stopOpacity="0"/></radialGradient>
    </defs>
    <ellipse cx="160" cy="268" rx="120" ry="16" fill="#000" opacity=".45"/>
    <circle cx="160" cy="130" r="150" fill="url(#cg)" opacity=".55"/>
    <path d="M52 112 160 66 268 112 160 160Z" fill="url(#ct)" stroke="#140a0a" strokeWidth="5" strokeLinejoin="round"/>
    <path d="M52 112 160 160V262L52 214Z" fill="url(#cs)" stroke="#140a0a" strokeWidth="5" strokeLinejoin="round"/>
    <path d="M268 112 160 160V262L268 214Z" fill="url(#cf)" stroke="#140a0a" strokeWidth="5" strokeLinejoin="round"/>
    <path d="M160 66 160 160" stroke="#140a0a" strokeWidth="5"/>
    <path d="M110 89 218 135" stroke="#f7f1e3" strokeWidth="14" strokeLinecap="round" opacity=".92"/>
    <path d="M52 112 160 160" stroke="#140a0a" strokeWidth="5"/>
    <path d="M268 112 160 160" stroke="#140a0a" strokeWidth="5"/>
    <path d="M214 178 214 228" stroke="#f7f1e3" strokeWidth="0"/>
    <g transform="translate(214 196) skewY(-22)">
      <path d="M0-26 8-8 28-6 13 8 17 28 0 18-17 28-13 8-28-6-8-8Z" fill="#ffd000" stroke="#140a0a" strokeWidth="4" strokeLinejoin="round"/>
    </g>
    <path d="M72 168 128 192" stroke="#ffd000" strokeWidth="6" strokeLinecap="round" opacity=".9"/>
    <path d="M72 186 112 204" stroke="#ffd000" strokeWidth="6" strokeLinecap="round" opacity=".5"/>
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
