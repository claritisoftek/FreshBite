// A segmented, chamfered ring. Angles are derived from the energy per macro.
import {Scene,Mesh,Group,DirectionalLight,HemisphereLight,WebGLRenderer,OrthographicCamera,Shape,ExtrudeGeometry,MeshStandardMaterial} from 'three'
export function chart(host,percentages,quiet){
 const canvas=document.createElement('canvas')
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true})
 if(!gl)return
 const renderer=new WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
 const group=new Group(),scene=new Scene(),camera=new OrthographicCamera(-2,2,2,-2,.01,40)
 scene.add(group)
 camera.position.set(0,0,12)
 const light=new DirectionalLight(0xfff9df,2.1)
 light.position.set(-3,5,9);scene.add(light,new HemisphereLight(0xffffff,0xefe8e4,1.7))
 let theta=.24
 const full=Math.PI*2
 percentages.forEach((n,i)=>{
  const amount=n*full/100
  if(n<=0)return
  const gap=Math.min(.042,amount*.14)
  const start=theta+gap,end=theta+amount-gap
  const arc=new Shape()
  arc.absarc(0,0,1.46,start,end,false)
  arc.absarc(0,0,.83,end,start,true)
  arc.closePath()
  const mesh=new Mesh(new ExtrudeGeometry(arc,{depth:.32,bevelEnabled:true,bevelSegments:5,steps:1,bevelThickness:.058,bevelSize:Math.min(.04,gap*.72),curveSegments:60}),
   new MeshStandardMaterial({color:[0x388444,0xfb9b32,0xe96651][i],roughness:.46}))
  mesh.position.set(.045*Math.cos((start+end)/2),.045*Math.sin((start+end)/2),-.18)
  group.add(mesh);theta+=amount
 })
 host.replaceChildren(canvas)
 renderer.setPixelRatio(Math.min(2,devicePixelRatio||1))
 let x,rot=.1,raf,live=false,started=0
 const draw=()=>{
  group.rotation.set(-.71,.12,rot)
  renderer.render(scene,camera)
 }
 const resize=new ResizeObserver(()=>{
  const w=host.clientWidth,h=host.clientHeight
  if(!w||!h)return
  const sy=Math.max(1.51,1.68*h/w)
  Object.assign(camera,{left:-sy*w/h,right:sy*w/h,top:sy,bottom:-sy})
  camera.updateProjectionMatrix();renderer.setSize(w,h,false);draw()
 })
 resize.observe(host)
 function animate(t){
  if(started===0)started=t
  const p=Math.min(1,(t-started)/1300)
  rot=.1+1.35*(1-p)**3
  draw()
  if(p<1&&live)raf=requestAnimationFrame(animate)
 }
 const watch=new IntersectionObserver(entries=>{
  if(entries[0].isIntersecting&&!quiet&&!started){live=true;raf=requestAnimationFrame(animate)}
 })
 watch.observe(host)
 function turn(delta){live=false;rot+=delta;draw()}
 canvas.onpointerdown=e=>{if(!e.isPrimary)return;x=e.clientX;canvas.setPointerCapture(e.pointerId);live=false}
 canvas.onpointermove=e=>{if(e.isPrimary&&x!==undefined){turn((e.clientX-x)*.018);x=e.clientX}}
 canvas.onlostpointercapture=()=>{x=undefined}
 host.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn(e.key==='ArrowLeft'?-.25:.25)}}
 return ()=>{live=false;watch.disconnect();resize.disconnect();cancelAnimationFrame(raf);group.children.forEach(m=>{m.geometry.dispose();m.material.dispose()});renderer.dispose();renderer.forceContextLoss()}
}
