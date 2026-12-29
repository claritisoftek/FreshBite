import {settings} from './model.js'
export function energyRing(host,amounts){
 let cleanup,live=true
 if(host && amounts.some(x=>x>0)){
  const sum=amounts.reduce((a,b)=>a+b,0)
  const shares=amounts.map(x=>x/sum*100)
  const labels=['Protein','Carbohydrates','Fat']
  host.setAttribute('role','img')
  host.setAttribute('aria-label',shares.map((n,i)=>labels[i]+' '+Math.round(n)+'%').join(', ')+'. Drag or use arrow keys to turn the energy chart.')
  host.tabIndex=0
  host.innerHTML='<div class="ring-fallback" style="background:conic-gradient(#388444 '+shares[0]+'%,#fb9b32 0 '+(shares[0]+shares[1])+'%,#e96651 0)"></div>'
  import('./macros.js').then(({chart})=>{
    if(live&&host.isConnected)cleanup=chart(host,shares,!settings.motion||matchMedia('(prefers-reduced-motion:reduce)').matches)
    if(!cleanup)host.tabIndex=-1
  }).catch(()=>{host.tabIndex=-1})
 }else if(host)host.hidden=true
 return ()=>{live=false;cleanup?.()}
}
