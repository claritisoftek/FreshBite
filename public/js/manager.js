import {esc,recipes as original,types,diets,money} from './model.js'
import {icon} from './icons.js'
const $=s=>document.querySelector(s)
const editor=$('#editor'),save=$('#publish')
let catalog,items,settings,current,active='recipes',busy=false,dirty=false,search=''
const photo=r=>r.custom||'assets/'+r.photo+'.webp'
const namefield=(key,title,value,type='text',attr='')=>`<label>${title}<input data-key="${key}" type="${type}" value="${esc(value)}" ${attr}></label>`
const check=(field,txt,on)=>`<label class="flag"><input type="checkbox" data-key="${field}" ${on?'checked':''}> ${esc(txt)}</label>`
const button=(action,label,title='')=>`<button type="button" data-act="${action}" ${title?'title="'+esc(title)+'" aria-label="'+esc(title)+'"':''}>${label}</button>`
const select=(key,title,opts,value)=>`<label>${title}<select data-key="${key}">${opts.map(([k,t])=>'<option value="'+esc(k)+'" '+(value===k?'selected':'')+'>'+esc(t)+'</option>').join('')}</select></label>`
const status=(text,err=false)=>{const el=$('.status');el.textContent=text;el.classList.toggle('error',err)}
function lock(on){
 busy=on
 editor.inert=on
 save.disabled=busy||!dirty
}
function changed(){
 dirty=true;save.disabled=busy
 status('Unsaved changes')
}
async function request(url,data){
 const file=data instanceof File
 const options=data?{method:'POST',headers:{'x-freshbite':'1'},body:null}:{cache:'no-store'}
 if(file){options.body=new FormData();options.body.append('file',data)}
 else if(data){options.headers['Content-Type']='application/json';options.body=JSON.stringify(data)}
 const res=await fetch(url,options)
 const value=await res.json()
 if(!res.ok)throw Error(value.error||'Please try again.')
 return value
}
function list(){
 const q=search.trim().toLowerCase()
 $('.ed-list').innerHTML=items.filter(r=>(r.name+' '+r.type).toLowerCase().includes(q)).map(r=>`<button data-id="${r.id}" aria-pressed="${current===r}">
   <img src="${photo(r)}" alt=""><span><strong>${esc(r.name)}</strong><small>${r.archived?'Archived':r.type+' · '+money(r.cost)}</small></span>
 </button>`).join('')||'<p>No matches</p>'
}
function fields(){
 let r=current
 const number=(key,label,min=0,max=5000,step='any')=>namefield(key,label,r[key],'number','min="'+min+'" max="'+max+'" step="'+step+'" required')
 const row=(key,i)=>`<div class="row-actions">${i?button('up:'+key+':'+i,icon('up',16),'Move up'):''}${r[key].length>1?button('del:'+key+':'+i,icon('trash',16),'Remove') :''}</div>`
 const pos=items.indexOf(r)
 $('.ed-main').innerHTML=`<div class="edit-title"><h1>Recipe details</h1><div class="row-actions">${pos?button('earlier',icon('up',17),'Move recipe earlier'):''}${pos<items.length-1?button('later',icon('down',17),'Move recipe later'):''}</div></div>
 <p>Reorder recipes with the arrows. The first eight visible recipes appear on Discover.</p>
 <div class="ed-photo">
   <img src="${photo(r)}" alt="Recipe preview">
   <div>${select('photo','Built-in image',original.map(r=>[r.id,r.name]),r.photo)}
    <label>Custom photo · JPEG, PNG or WebP up to 5 MB<input type="file" accept="image/jpeg,image/png,image/webp" id="upload"></label>
    ${r.custom?button('revert','Use built-in image'):''}</div></div>
 <div class="two">${namefield('name','Recipe name',r.name,'text','required maxlength=82')}${select('type','Meal type',types.map(t=>[t,t]),r.type)}</div>
 <label>Introduction<textarea rows="3" maxlength="1600" data-key="description" required>${esc(r.description)}</textarea></label>
 <div class="flags">${check('local','Pakistani collection',r.local)}${check('archived','Archive recipe',r.archived)}</div>
 <h3>Per serving</h3>
 <div class="three">${number('minutes','Minutes',1,2880,1)}${number('cost','Cost (PKR)',1,1000000,1)}${number('rating','Rating out of 5',0,5,0.1)}${number('kcal','Calories (kcal)',1,50000,1)}${number('protein','Protein (g)')}${number('carbs','Carbs (g)')}${number('fat','Fat (g)')}</div>
 <div class="flags">${diets.map(t=>check('tags:'+t,t,r.tags.includes(t))).join('')}</div>
 <h3>Ingredients</h3>
 ${r.ingredients.map((x,i)=>`<div class="ed-ingredient">
 ${namefield('ingredients:'+i+':name','Ingredient '+(i+1),x.name,'text','required maxlength=180')}${namefield('ingredients:'+i+':qty','Quantity',x.qty,'number','min=0.001 step=any required')}${namefield('ingredients:'+i+':unit','Unit',x.unit,'text','maxlength=35')}${row('ingredients',i)}</div>`).join('')}
 ${button('add:ingredients','+ Add ingredient')}
 <h3>Guided cooking</h3>
 ${r.steps.map((x,i)=>`<div class="ed-step"><label>Step ${i+1}<textarea rows="3" maxlength="1600" required data-key="steps:${i}:text">${esc(x.text)}</textarea></label>
 ${namefield('steps:'+i+':seconds','Timer (sec)',x.seconds,'number','min=0 step=1 required')}${row('steps',i)}</div>`).join('')}
 ${button('add:steps','+ Add step')}
 <p>Set a timer to zero for an untimed step.</p>`
}
function draw(){
 document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===active))
 if(active==='recipes'){
  editor.innerHTML=`<aside><div class="edit-title"><h2>Recipes · ${items.length}</h2>${button('new','+ New')}</div>
  <input id="search" type="search" aria-label="Search recipes" placeholder="Search by name or meal" value="${esc(search)}"><div class="ed-list"></div></aside>
  <section class="ed-main"></section>`
  list();fields()
  $('#search').oninput=e=>{search=e.target.value;list()}
  return
 }
 const s=settings
 editor.innerHTML=`<section class="ed-main ed-config"><h1>Discover page</h1>
 <h3>Brand and design</h3>
 <div class="two">${namefield('brand','App name',s.brand,'text','maxlength=26')}${namefield('accent','Accent color',s.accent,'color')}</div>
 ${check('motion','Enable animation',s.motion)}
 <h3>Featured recipes</h3><p>Choose the three slides and their captions. The default salmon, pasta and soup images use wide photography.</p>
 ${s.feature.map((id,i)=>`<div class="two">${select('feature:'+i,'Slide '+(i+1),items.map(r=>[r.id,r.name+(r.archived?' (archived)':'')]),id)}${namefield('labels:'+i,'Caption',s.labels[i],'text','maxlength=48')}</div>`).join('')}
 <h3>Collections</h3>
 ${namefield('headline','Home collection',s.headline)}
 ${namefield('collection','Pakistani collection',s.collection)}
 ${namefield('seasonal','Seasonal title',s.seasonal)}
 ${namefield('seasonalText','Seasonal description',s.seasonalText)}
 <p>Include these recipes in the seasonal collection</p>
 <div class="flags">${items.filter(r=>!r.archived||s.season.includes(r.id)).map(r=>check('season:'+r.id,r.name+(r.archived?' (archived)':''),s.season.includes(r.id))).join('')}</div></section>`
}
function top(){
 window.scrollTo(0,0)
 if(matchMedia('(max-width:760px)').matches)$('.ed-main').scrollIntoView({block:'start'})
}
document.querySelector('nav').onclick=e=>{
 if(!catalog||busy||!e.target.dataset.view)return
 active=e.target.dataset.view;draw();window.scrollTo(0,0)
}
editor.addEventListener('input',e=>{
 const el=e.target
 if(!el.dataset.key)return
 const [k,i,j]=el.dataset.key.split(':')
 const r=active==='recipes'?current:settings
 const value=el.type==='number'?el.valueAsNumber:el.type==='checkbox'?el.checked:el.value
 if(k==='tags'||k==='season')r[k]=el.checked?[...r[k],i]:r[k].filter(x=>x!==i)
 else if(j!==undefined)r[k][i][j]=value
 else if(i!==undefined)r[k][i]=value
 else r[k]=value
 if(k==='photo'&&!r.custom)$('.ed-photo img').src=photo(r)
 if(['name','archived','type','cost','photo'].includes(k))list()
 changed()
})
editor.addEventListener('change',async e=>{
 if(e.target.id!=='upload')return
 let file=e.target.files[0]
 if(!file)return
 if(file.size>5000000){status('Choose a photo up to 5 MB.',true);return}
 status('Uploading photo…');lock(true)
 try{current.custom=(await request('./api/admin/upload',file)).path;list();fields();changed()}catch(err){status(err.message,true)}finally{lock(false)}
})
editor.onclick=e=>{
 const b=e.target.closest('button')
 if(!b||busy)return
 if(b.dataset.id){current=items.find(r=>r.id===b.dataset.id);list();fields();top();return}
 const [act,key,i]=b.dataset.act.split(':')
 const r=current
 if(act==='new'){
  const id='dish-'+crypto.randomUUID()
  current={...original[0],id,photo:'salad',name:'New recipe',type:'Dinner',description:'',ingredients:[{name:'',unit:'',qty:1}],steps:[{text:'',seconds:0}],tags:[],cost:100,kcal:100,minutes:10,protein:0,carbs:0,fat:0,rating:0,custom:'',local:false,archived:false}
  items.push(current);search='';draw();top();$('[data-key=name]').select()
 }else{
  if(act==='up')r[key].splice(i-1,0,r[key].splice(i,1)[0])
  if(act==='del')r[key].splice(i,1)
  if(act==='add')r[key].push(key==='steps'?{text:'',seconds:0}:{name:'',qty:1,unit:''})
  if(act==='revert')r.custom=''
  if(act==='earlier'||act==='later'){
   const pos=items.indexOf(r),newIndex=pos+(act==='earlier'?-1:1)
   items.splice(newIndex,0,items.splice(pos,1)[0])
  }
  list();fields()
  if(act==='add')editor.querySelectorAll('[data-key^="'+key+':"]').forEach((el,index)=>{if(el.dataset.key.split(':')[1]==r[key].length-1&&/name|text/.test(el.dataset.key))el.focus()})
 }
 changed()
}
save.onclick=async()=>{
 if(!dirty||busy)return
 const invalid=editor.querySelector(':invalid')
 if(invalid){invalid.reportValidity();return}
 lock(true);status('Saving changes…')
 try{
  const result=await request('./api/admin/catalog',catalog)
  catalog.revision=result.revision;dirty=false;status('Saved. Refresh the recipe app to see your changes.')
 }catch(err){status(err.message,true)}finally{lock(false)}
}
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=true}})
request('./api/catalog').then(value=>{
 catalog=value;items=catalog.data.recipes;settings=catalog.data.settings;current=items[0];draw()
 status('Changes are visible to readers after you save.')
}).catch(e=>status(e.message,true))
