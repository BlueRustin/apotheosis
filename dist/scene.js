// Adaptations of the free React Bits Silk, Blur Text and Dock effects.
// Keep the silk folds in a low-resolution canvas and apply ordered dithering.
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function Silk(){
 const c=document.querySelector('canvas'),ctx=c.getContext('2d'),sin=Math.sin,cos=Math.cos
 let w,h,frame,last=-1000,mx=0,target=0
 const threshold=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
 function resize(){
  w=c.width=Math.min(780,Math.ceil(innerWidth/1.65));h=c.height=Math.round(w*innerHeight/innerWidth*.48)
  frame=ctx.createImageData(w,h);draw(0)
 }
 function draw(time){
  const t=time*.00014,d=frame.data
  mx+=(target-mx)*.055
  for(let i=0;i<w;i++){
   const u=i/w,x=1.52*u+.12+mx,edge=Math.abs(u-.5)*2
   const slope=.03*sin(8*x-t),crest=.58-.33*edge+.08*sin(x*6+t)
   for(let j=0;j<h;j++){
    const v=j/h,y=(v-crest)*.42+slope
    const phase=5*(x+y+cos(3*x+5*y)+.02*t)+.74*sin(20*(x+y-.1*t))
    const fold=.5+.5*sin(phase)
    const fade=Math.max(0,Math.min(1,(v-crest+.2)*2.4))
    const value=fade*(.15+.85*edge)*(.06+.6*fold**3+.11*fold)*(1-.44*v)
    const cut=(threshold[(j%4)*4+i%4]+.5)/16
    const lum=135*Math.max(0,Math.min(1,(value-cut)*12+.45))*Math.min(fade*1.45,1)+value*65
    const k=(j*w+i)*4
    d[k]=9+lum*.85;d[k+1]=10+lum*.94;d[k+2]=11+lum;d[k+3]=255
   }
  }
  ctx.putImageData(frame,0,0)
 }
 function loop(now){
  if(now-last>60&&!reduced.matches&&!document.body.matches('.catalog,.quiet,.reading')){draw(now);last=now}
  requestAnimationFrame(loop)
 }
 resize();addEventListener('resize',resize);requestAnimationFrame(loop)
 addEventListener('pointermove',e=>target=.09*(e.clientX/innerWidth-.5))
}
function BlurText(container){
 if(reduced.matches)return
 let rank=0
 for(let node of container.querySelectorAll('.word,.formula,.inline')){
  node.animate([{opacity:0,filter:'blur(7px)',transform:'translateY(9px)'},{opacity:.75,filter:'blur(2px)',transform:'translateY(-.9px)'},{opacity:1,filter:'blur(0)',transform:'none'}],{duration:390,delay:Math.min(rank++,18)*18,fill:'backwards',easing:'cubic-bezier(.22,1,.36,1)'})
 }
}
function Dock(el){
 if(reduced.matches)return
 const items=[...el.querySelectorAll('button')]
 el.onpointermove=e=>{
  for(let b of items){
   let box=b.getBoundingClientRect(),reach=Math.min(1,Math.abs(e.clientX-box.left-box.width/2)/76)
   b.style.setProperty('--lift',Math.cos(reach*Math.PI/2)**2)
  }
 }
 el.onpointerleave=()=>items.forEach(b=>b.style.removeProperty('--lift'))
}
Silk()
