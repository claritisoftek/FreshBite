import {useCatalog,settings} from './model.js'
async function boot(){
 let fallback=false
 if(globalThis.freshCatalog)useCatalog(globalThis.freshCatalog)
 if(document.documentElement.hasAttribute('data-live')){
  try {
   const response=await fetch('./api/catalog',{cache:'no-store',signal:AbortSignal.timeout(5500)})
   if(!response.ok)throw Error('Catalog unavailable')
   useCatalog((await response.json()).data)
  } catch{fallback=true}
 }
 document.documentElement.style.setProperty('--green',settings.accent)
 document.body.classList.toggle('no-motion',!settings.motion)
 await import('./app.js')
 if(fallback){
  const message=document.querySelector('#toast')
  message.textContent='Showing the built-in recipe collection. Refresh to retry.'
  message.classList.add('visible')
  setTimeout(()=>message.classList.remove('visible'),5000)
 }
}
boot().catch(error=>{console.error(error);document.querySelector('main').innerHTML='<p class="loading">Unable to load FreshBite. <a href="./">Retry</a></p>'})
