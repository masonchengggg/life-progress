const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),toggle=document.querySelector('#pause')
const {sin,cos,PI}=Math, tau=2*PI
let stopped=matchMedia('(prefers-reduced-motion: reduce)').matches,t=0,last=0,drag=null,spin=0,kick=0,form=0
function draw(){
 const w=canvas.width,h=canvas.height,s=Math.min(w/3.1,h/2.96)
 ctx.resetTransform();ctx.clearRect(0,0,w,h);ctx.translate(w/2,h/2);ctx.scale(s,s)
 ctx.rotate(-.53+.15*sin(t*.4)+spin*.18)
 // Sweep a continuously twisting elliptical section around a closed path.
 const n=240,bands=[],phase=t*.48+spin,tilt=.68+.09*sin(t*.64)
 for(let j=0;j<n;j++){
  const a=j*tau/n,twist=(1.5+form*.5)*a+phase
  const r=.93+.085*sin(twist*2+phase),x=r*cos(a),y=r*sin(a),z=.23*sin(2*a+phase)
  const u=.51+.045*cos(3*a-t)+kick*.14,v=.22+.06*sin(2*a+t)
  const ax=u*cos(twist),az=u*sin(twist),bx=-v*sin(twist),bz=v*cos(twist)
  bands.push({x,y:y*cos(tilt)-z*sin(tilt),depth:y*sin(tilt)+z*cos(tilt),a,
   A:ax*cos(a),B:ax*sin(a)*cos(tilt)-az*sin(tilt),C:bx*cos(a),D:bx*sin(a)*cos(tilt)-bz*sin(tilt)})
 }
 bands.sort((a,b)=>a.depth-b.depth)
 for(const {x,y,depth,a,A,B,C,D} of bands){
  ctx.beginPath()
  for(let k=0;k<=64;k++){
   let c=cos(tau*k/64),d=sin(tau*k/64)
   ctx.lineTo(x+A*c+C*d,y+B*c+D*d)
  }
  ctx.closePath()
  const light=(depth+1)*.5
  ctx.fillStyle='rgba(245,248,255,.067)';ctx.fill()
  ctx.strokeStyle='hsla('+(227+light*10)+',100%,'+(67-25*light)+'%,'+(.56+.42*light)+')'
  ctx.lineWidth=.006;ctx.stroke()
  let b=a*5-t*1.6
  ctx.beginPath();ctx.arc(x+A*cos(b)+C*sin(b),y+B*cos(b)+D*sin(b),.007,0,tau);ctx.fillStyle='#153fff';ctx.fill()
 }
}
new ResizeObserver(()=>{
 let d=Math.min(devicePixelRatio,2.5)
 canvas.width=canvas.clientWidth*d;canvas.height=canvas.clientHeight*d;draw()
}).observe(canvas)
function frame(now){
 if(stopped)return
 if(now-last>=30){t+=Math.min(.055,(now-last)/1000);last=now;kick*=.91;draw()}
 requestAnimationFrame(frame)
}
function state(){toggle.textContent=stopped?'▶':'Ⅱ';toggle.setAttribute('aria-label',stopped?'播放动画':'暂停动画')}
state();frame(0)
toggle.onclick=()=>{stopped=!stopped;state();if(!stopped)requestAnimationFrame(frame)}
canvas.onpointerdown=e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(drag!==null){spin+=(e.clientX-drag)*.016;drag=e.clientX;if(stopped)draw()}}
canvas.onlostpointercapture=()=>drag=null
