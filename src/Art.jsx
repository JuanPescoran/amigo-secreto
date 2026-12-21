export function Crate({className=''}){
  const stripes=[];
  for(let k=0;k<8;k++){const x0=62+k*25;stripes.push(<rect key={k} x={x0} y="100" width="25" height="170" fill={k%2?'#fbf3df':'#d81e24'}/>)}
  const piece=(x,y,r,rot)=>(
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d="M-9 20 -9 52" stroke="#f4e9cf" strokeWidth="13" strokeLinecap="round"/>
      <circle cx="-14" cy="56" r="8" fill="#f4e9cf" stroke="#140a0a" strokeWidth="4"/><circle cx="-3" cy="58" r="8" fill="#f4e9cf" stroke="#140a0a" strokeWidth="4"/>
      <path d="M-9 20 -9 52" stroke="#140a0a" strokeWidth="0"/>
      <ellipse cx="0" cy="0" rx={r} ry={r*.82} fill="#e0922f" stroke="#140a0a" strokeWidth="5"/>
      <path d={`M${-r*.6} ${-r*.2}q${r*.3}-${r*.5} ${r*.8}-${r*.45}`} fill="none" stroke="#ffd98a" strokeWidth="5" strokeLinecap="round"/>
      <circle cx={r*.35} cy={r*.2} r="3" fill="#b8651a"/><circle cx={-r*.1} cy={r*.35} r="2.5" fill="#b8651a"/><circle cx={r*.1} cy={-r*.05} r="2.5" fill="#b8651a"/>
    </g>)
  return (
  <svg className={className} viewBox="0 0 320 300" role="img" aria-label="Cubeta del Grupo KFC">
    <defs>
      <radialGradient id="cg" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#ffd000" stopOpacity=".8"/><stop offset="1" stopColor="#ffd000" stopOpacity="0"/></radialGradient>
      <clipPath id="bk"><path d="M52 100H268L238 268Q160 286 82 268Z"/></clipPath>
      <linearGradient id="sh" x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity=".35"/><stop offset=".3" stopColor="#000" stopOpacity="0"/><stop offset=".7" stopColor="#fff" stopOpacity=".0"/><stop offset="1" stopColor="#000" stopOpacity=".4"/></linearGradient>
    </defs>
    <ellipse cx="160" cy="282" rx="116" ry="12" fill="#000" opacity=".5"/>
    <circle cx="160" cy="140" r="150" fill="url(#cg)" opacity=".6"/>
    {piece(112,62,34,-18)}
    {piece(210,58,36,16)}
    {piece(160,40,34,2)}
    <g clipPath="url(#bk)">{stripes}<rect x="40" y="90" width="240" height="190" fill="url(#sh)"/></g>
    <path d="M52 100H268L238 268Q160 286 82 268Z" fill="none" stroke="#140a0a" strokeWidth="6" strokeLinejoin="round"/>
    <ellipse cx="160" cy="100" rx="110" ry="19" fill="#fbf3df" stroke="#140a0a" strokeWidth="6"/>
    <ellipse cx="160" cy="100" rx="96" ry="12" fill="#7a3f1d" stroke="#140a0a" strokeWidth="3"/>
    <path d="M70 232Q160 252 250 232" fill="none" stroke="#140a0a" strokeWidth="5" opacity=".35"/>
    <g transform="translate(160 182)">
      <ellipse cx="0" cy="0" rx="52" ry="46" fill="#140a0a"/>
      <ellipse cx="0" cy="0" rx="46" ry="40" fill="#ffd000"/>
      <ellipse cx="0" cy="0" rx="46" ry="40" fill="none" stroke="#d81e24" strokeWidth="4" strokeDasharray="2 7" strokeLinecap="round"/>
      <text x="0" y="14" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="44" letterSpacing="1" fill="#d81e24" stroke="#140a0a" strokeWidth="2.5" paintOrder="stroke">KFC</text>
      <path d="M-24-26 -20-34M0-34V-44M24-26 20-34" stroke="#140a0a" strokeWidth="4" strokeLinecap="round"/>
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
