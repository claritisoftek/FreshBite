import {db} from "hatchable"
export function check(ok,message='Please review the recipe fields.',status=400){
 if(!ok)throw Object.assign(new Error(message), {status})
}
export async function respond(req,res,fn){
 res.setHeader('Cache-Control','private, no-store')
 try{
  if(req.method==='POST')check(req.headers['x-freshbite']==='1','Refresh the editor and try again.',403)
  res.json(await fn(req.body || {}))
 }catch(err){
  if(!err.status)throw err
  res.status(err.status).json({error:err.message})
 }
}
export async function catalog(){
 const {rows:[row]}=await db.query('SELECT revision,body FROM freshbite_catalog WHERE id=1')
 return {revision:Number(row.revision),data:JSON.parse(row.body)}
}
const photos='salad pasta biryani yogurt toast karahi chaat pancakes salmon quinoa mousse chicken soup greek chia apples omelette daal paratha kheer palak lassi'.split(' ')
const diets=['Vegetarian','Vegan','Gluten-free','Low-carb']
const text=(v,len=180)=>typeof v==='string'&&v.trim().length>0&&v.length<=len
const num=(v,min,max)=>Number.isFinite(v)&&v>=min&&v<=max
const int=(v,min,max)=>Number.isSafeInteger(v)&&num(v,min,max)
const array=(v,min,max)=>Array.isArray(v)&&v.length>=min&&v.length<=max
export function validate(data,previous){
 check(data&&array(data.recipes,1,500)&&data.settings,'Include at least one recipe.')
 check(JSON.stringify(data).length<1600000,'The collection is too large.')
 const {recipes,settings:s}=data
 const ids=new Set(),active=new Set()
 for(const r of recipes){
  check(text(r?.id,64)&&/^[a-z][a-z0-9-]*$/.test(r.id)&&!ids.has(r.id),'Check recipe IDs.')
  ids.add(r.id)
  check(text(r.name,82)&&text(r.description,1600),'Give every recipe a name and description.')
  check(['Breakfast','Lunch','Dinner','Dessert'].includes(r.type)&&array(r.tags,0,4)&&r.tags.every(t=>diets.includes(t)),'Check the category and diet tags for '+r.name)
  check(typeof r.local==='boolean'&&typeof r.archived==='boolean','Check the visibility of '+r.name)
  if(!r.archived)active.add(r.id)
  check(photos.includes(r.photo)&&typeof r.custom==='string'&&(!r.custom||/^\/api\/media\/[a-f0-9]{32}$/.test(r.custom)),'Select a valid photo for '+r.name)
  check(int(r.cost,1,1000000)&&int(r.minutes,1,2880)&&num(r.rating,0,5)&&int(r.kcal,1,50000)&&['protein','fat','carbs'].every(k=>num(r[k],0,5000)),'Review costs, timing, rating and nutrition for '+r.name)
  check(array(r.ingredients,1,80)&&r.ingredients.every(i=>text(i?.name,180)&&num(i.qty,.001,50000)&&typeof i.unit==='string'&&i.unit.length<36),'Review ingredients for '+r.name)
  check(array(r.steps,1,32)&&r.steps.every(step=>text(step?.text,1600)&&int(step.seconds,0,Math.min(86400,r.minutes*60))),'Check cooking instructions and timers for '+r.name)
 }
 check(previous.recipes.every(r=>ids.has(r.id)),'Archive recipes to retain existing meal plans.')
 check(text(s.brand,26)&&text(s.headline,64)&&text(s.seasonal,80)&&text(s.seasonalText,240)&&text(s.collection,80),'Fill in the discovery page titles.')
 check(typeof s.accent==='string'&&/^#[0-9a-f]{6}$/i.test(s.accent)&&typeof s.motion==='boolean','Check the theme.')
 check(array(s.feature,3,3)&&s.feature.every(id=>active.has(id))&&array(s.labels,3,3)&&s.labels.every(v=>text(v,48)),'Choose three active featured recipes and labels.')
 check(array(s.season,1,100)&&s.season.every(id=>active.has(id)),'Pick at least one active seasonal recipe and unselect archived dishes.')
}
