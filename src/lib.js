import data from './data.json'
export const {draft:DRAFT, rules:RULES, friends:FRIENDS, blobs:BLOBS} = data
export const img = p => import.meta.env.BASE_URL + p
const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0))
export async function lookup(tok){
  const key = await crypto.subtle.importKey('raw', await crypto.subtle.digest('SHA-256', new TextEncoder().encode(tok)), 'AES-GCM', false, ['decrypt'])
  for(const blob of BLOBS){
    try{
      const raw = b64(blob)
      const pt = await crypto.subtle.decrypt({name:'AES-GCM', iv:raw.slice(0,12)}, key, raw.slice(12))
      const [g,t] = new TextDecoder().decode(pt).split(':').map(Number)
      return {giver:FRIENDS[g], target:FRIENDS[t]}
    }catch(e){}
  }
  return null
}
export const first = f => f.name.split(' ')[0]
export const store = {
  get(k){try{return localStorage.getItem(k)}catch(e){return null}},
  set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
}
export const RARITY = ['#4b69ff','#8847ff','#d32ce6','#eb4b4b']
