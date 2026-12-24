import {createTracker} from './loader.js'
const canvas=document.querySelector('canvas'), ctx=canvas.getContext('2d'),video=document.querySelector('video'),audio=document.querySelector('audio')
const layer=document.createElement('canvas')
layer.width=1280;layer.height=960
const g=layer.getContext('2d'),{sin,cos,PI,hypot}=Math,T=2*PI
const clamp=x=>Math.min(1,Math.max(0,x))
const keys=[ // source frame, centre, spread, orbit tilt
[0,176,246,.95,0],[19,175,235,.97,.25],[43,164,221,.81,.4],[54,174,225,.55,.6],[67,189,230,.03,1],[82,189,226,.02,1],[94,182,232,.97,.2],[124,168,200,.94,-.4],[145,160,196,.71,-.66],[165,159,219,.4,-.25],[177,164,225,.04,0],[188,152,228,.95,.65],[205,163,216,.73,1.17],[228,173,229,.9,.58],[252,171,219,.86,-.58],[269,168,225,.05,-.92],[282,151,218,.92,-1.3],[307,168,238,.94,-.65],[330,182,229,.7,.3],[345,181,231,.03,.83],[353,180,230,0,1]]
function choreography(t){
 let n=Math.max(0,t)*30%353,b=keys.findIndex(k=>k[0]>n),a=keys[b-1],u=(n-a[0])/(keys[b][0]-a[0])
 const [,x,y,s,r]=a.map((v,i)=>v+(keys[b][i]-v)*u*u*(3-2*u))
 return [240+(x-170)*1.45,180+(y-220)*1.25,s,r,1]
}
function circle(x,y,r,c,fill=true){
 g.beginPath();g.arc(x,y,r,0,T)
 if(fill){g.fillStyle=c;g.fill()}else{g.strokeStyle=c;g.stroke()}
}
function draw(t,poses,live=false){
 ctx.fillStyle='#030409';ctx.fillRect(0,0,1280,960)
 if(live){
  let k=Math.max(1280/video.videoWidth,960/video.videoHeight),w=k*video.videoWidth,h=k*video.videoHeight
  ctx.save();ctx.translate(640,480);ctx.scale(-1,1);ctx.globalAlpha=poses.length?.73:1;ctx.drawImage(video,-w/2,-h/2,w,h);ctx.restore()
 }else{
  let bg=ctx.createRadialGradient(640,480,0,640,480,630)
  bg.addColorStop(0,'#191828');bg.addColorStop(1,'#030409');ctx.fillStyle=bg;ctx.fillRect(0,0,1280,960)
 }
 if(!poses.length)return
 g.clearRect(0,0,1280,960)
 if(poses.length===2){
  const [[ax,ay],[bx,by]]=poses
  g.save();g.scale(8/3,8/3)
  for(let j=0;j<3;j++)for(let i=0;i<100;i++){
   let u=(i/100+t*.45)%1
   circle(ax+(bx-ax)*u,ay+(by-ay)*u+sin(u*PI)*sin(u*13+t*6+j*2)*11,1.1,'hsla('+(180+j*47)+',90%,78%,.85)')
  }
  g.restore()
 }
 for(const [x,y,s,r,z,pinch] of poses){
 g.save();g.scale(8/3,8/3);g.translate(x,y);g.scale(z,z);g.lineWidth=.36;g.textAlign='center';g.textBaseline='middle'
 if(pinch){
  for(let i=0;i<160;i++){
   const a=i*2.4+t*3,rad=20+((i*.618+t*1.4)%1)*137
   circle(rad*cos(a),rad*sin(a),1.3,'#ffce65')
  }
  circle(0,0,103+12*sin(t*10),'#ffe39a',false)
 }
 const radius=11+68*s,inner=radius*.31
 // Two concentric rows of transparent piano keys
 g.save();g.rotate(r*.36+.09*sin(t*2))
 for(let i=0;i<60;i++){
  const a=T*i/60,hue=(i*6+52+360)%360
  const hit=Math.pow(Math.max(0,cos(i*2.38+3*t+sin(i*41+t*7))),5)
  g.rotate(T/60)
  for(let j=0;j<2;j++){
   let lo=j?radius*.71:inner,hi=j?radius:radius*.68
   g.beginPath();g.arc(0,0,lo,-.044,.044);g.arc(0,0,hi,.044,-.044,true);g.closePath()
   g.strokeStyle='rgba(255,243,227,.69)';g.stroke()
   g.fillStyle='hsla('+hue+',95%,'+(j?77:62)+'%,'+(.035+hit*(j?.54:.97))+')';g.fill()
   if(hit>.48){g.fillStyle='rgba(255,255,245,'+hit+')';g.fillRect(hi*.81,-lo*.04,hi*.18,lo*.08)}
  }
 }
 g.restore()
 // Project rotating numerical meridians with depth-dependent opacity
 g.save();g.rotate(r)
 for(let j=0;j<9;j++)for(let i=0;i<24;i++){
  let a=j*T/9+t*1.64-i*.017,b=(i-12)*.113+.14*sin(t*2+j),d=sin(a)*cos(b)
  let X=cos(a)*cos(b)*(90+12*s),Y=sin(b)*102+d*23
  g.globalAlpha=(.16+.76*s)*(.54+.45*d)*(.62+.38*sin(j*18+i*.19+t*3))
  g.font=(8+3*d)+'px monospace';g.fillStyle='hsl('+(95+65*sin(j*17+b+t))+',87%,77%)'
  g.fillText(Math.floor(t*8+i*.19+j)%10,X,Y)
 }
 g.restore()
 for(let i=0;i<17;i++){
  const a=i*T/17+t*.42+r*.6, hue=48+115*sin(i*23+t)
  g.save();g.rotate(a)
  let base=radius+9+23*s+5*sin(i+t*3),len=119-base+24*sin(i*7+t*2)+24*s
  let bend=sin(t*2.2+i*13)*31*s
  circle(base,0,6.6,'#fffbf1',false)
  for(let k=0;k<=36;k++){
   let u=k/36,X=base+len*u,Y=bend*u*u
   g.globalAlpha=.44+.55*Math.pow(cos(6*u-t*4+i),2)
   circle(X,Y,.44+.29*u,'#fffbea')
   if(k>30)circle(X-70*(u-.85)**2,Y+190*(u-.85)**2,.8,'hsl('+hue+',98%,75%)')
  }
  g.restore()
 }
 for(let i=0;i<430;i++){
  let a=i*137.508+t*.54,rad=94+31*sin(i*55.2+t*.92)
  g.globalAlpha=.65*s*(.5+.5*sin(i*23+t*5));circle(rad*cos(a),rad*sin(a),.52,'#ffecc8')
 }
 g.restore()
 }
 ctx.globalCompositeOperation='lighter'
 ctx.filter='blur(5px)'+tint;ctx.globalAlpha=.72;ctx.drawImage(layer,0,0);ctx.filter=tint||'none';ctx.globalAlpha=1;ctx.drawImage(layer,0,0);ctx.filter='none';ctx.globalCompositeOperation='source-over'
}
let tint='',color=0,tracks=[],lastTime=-1
palette.onclick=()=>{
 color=(color+1)%3
 palette.textContent=['Spectrum','Plasma','Silver'][color]
 tint=['',' hue-rotate(115deg) saturate(2)',' grayscale(1)'][color]
}
let mode='idle',start=performance.now(),target=choreography(0),pose=target,tracker,last=0,seen=0,epoch=0
let slowFrames=0,controller,engine='',failures=0,goodFrames=0
function stop(){
 controller?.abort()
 epoch++;video.srcObject?.getTracks().forEach(t=>t.stop());video.srcObject=null
 cam.textContent='Start camera';tracks=[];mode='idle';statusText.textContent='Camera off'
}
demo.onclick=()=>{stop();mode='demo';statusText.textContent='● Demo';start=performance.now();audio.currentTime=0}
function fail(id,message){
 if(id!==epoch)return
 stop()
 cam.textContent='Retry camera'
 statusText.textContent=message
}
async function init(id,cpuOnly=false){
 if(!tracker){
  const state=await createTracker(controller.signal,text=>{
   if(id===epoch)statusText.textContent=text
  },cpuOnly)
  if(id!==epoch){state.instance.close();return}
  tracker=state.instance
  engine=state.delegate
 }
 mode='camera';cam.textContent='Stop camera';seen=0;lastTime=-1
}
async function recover(){
 const id=epoch
 mode='loading';tracks=[];goodFrames=0
 try{tracker.close()}catch{}
 tracker=null
 if(++failures>2){fail(id,'Tracking interrupted. Retry camera.');return}
 statusText.textContent='Restoring tracking on CPU…'
 try{await init(id,true)}catch(e){fail(id,e.message)}
}
cam.onclick=async()=>{
 if(mode==='camera'||mode==='loading'){stop();return}
 mode='loading';cam.textContent='Cancel';statusText.textContent='Opening camera…'
 let id=++epoch;controller=new AbortController();failures=0;goodFrames=0
 try{
  let stream=await navigator.mediaDevices.getUserMedia({video:{width:1280,height:960},audio:false})
  if(id!==epoch){stream.getTracks().forEach(t=>t.stop());return}
  stream.getVideoTracks()[0].onended=()=>fail(id,'Camera disconnected. Reconnect and retry.')
  video.srcObject=stream
  await video.play()
 }catch(e){
  fail(id,e.name==='NotAllowedError'?'Allow camera access in browser settings, then retry.':'Camera unavailable · '+e.message)
  return
 }
 if(id!==epoch)return
 try{await init(id)}catch(e){fail(id,e.message)}
}
function hand(p,w,h){
 const dist=(i,j)=>hypot((p[i].x-p[j].x)*w,(p[i].y-p[j].y)*h)
 let size=dist(0,9),spread=[8,12,16,20].reduce((a,i)=>a+dist(i,0),0)/(4*size)
 let k=Math.max(480/w,360/h)
 return [240+(.5-(p[0].x+p[9].x)*.5)*w*k,180+((p[0].y+p[9].y)*.5-.5)*h*k,clamp((spread-.88)/1.07),Math.atan2((p[0].x-p[9].x)*w,(p[0].y-p[9].y)*h),.62+.56*clamp((size*k-25)/70),dist(4,8)<size*.32]
}
function loop(now){
 let t=audio.paused?(now-start)/1000:audio.currentTime
 if(mode==='camera'&&now-last>40&&video.readyState>=2&&lastTime!==video.currentTime){
  last=now;lastTime=video.currentTime
  let result
  const tick=performance.now()
  try{result=tracker.detectForVideo(video,now)}
  catch(e){console.warn(e);recover();requestAnimationFrame(loop);return}
  if(engine==="GPU"){
   slowFrames=performance.now()-tick>160?slowFrames+1:0
   if(slowFrames>=3){recover();requestAnimationFrame(loop);return}
  }
  if(++goodFrames>=60)failures=0
  let prev=tracks.slice()
  const next=result.landmarks.map(p=>{
   const v=hand(p,video.videoWidth,video.videoHeight)
   prev.sort((a,b)=>hypot(a[0]-v[0],a[1]-v[1])-hypot(b[0]-v[0],b[1]-v[1]))
   const old=prev.shift()
   if(!old||hypot(old[0]-v[0],old[1]-v[1])>95)return v
   const gain=.42+.48*clamp(hypot(old[0]-v[0],old[1]-v[1])/32)
   return v.map((x,i)=>i===5?x:old[i]+(i===3?Math.atan2(sin(x-old[i]),cos(x-old[i])):x-old[i])*(i<2?gain:.48))
  })
  if(next.length){seen=now;tracks=next}
  if(now-seen>180)tracks=[]
  statusText.textContent=engine+' · '+(tracks.length?('● '+tracks.length+' tracked · '+(tracks.some(v=>v[5])?'Pinch':tracks[0][2]>.6?'Open':tracks[0][2]<.3?'Fist':'Flow')):'Show your palm')
 }
 if(mode==='demo')pose=choreography(t)
 if(mode==='drag')pose=pose.map((v,i)=>v+(target[i]-v)*.32)
 if((mode==='camera'||mode==='loading')&&video.readyState>=2)draw(t,tracks,true)
 else draw(t,['demo','drag'].includes(mode)?[pose]:[])
 requestAnimationFrame(loop)
}
canvas.onpointerdown=e=>{if(['camera','loading'].includes(mode))return;stop();mode='drag';canvas.setPointerCapture(e.pointerId);statusText.textContent='● Manual';canvas.onpointermove(e)}
canvas.onpointermove=e=>{
 if(!canvas.hasPointerCapture(e.pointerId))return
 const b=canvas.getBoundingClientRect(),k=Math.min(b.width/480,b.height/360),x=(e.clientX-b.left-b.width/2)/k,y=(e.clientY-b.top-b.height/2)/k
 target=[240+x,180+y,clamp(.5-y/160),x/120,1]
}
full.onclick=()=>canvas.requestFullscreen()
sound.onclick=async()=>{
 if(audio.paused){audio.currentTime=((performance.now()-start)/1000)%11.75;await audio.play()}
 else{start=performance.now()-audio.currentTime*1000;audio.pause()}
 sound.textContent=audio.paused?'Sound off':'Sound on'
}
let recorder
rec.onclick=()=>{
 if(recorder?.state==='recording'){recorder.stop();return}
 const stream=canvas.captureStream(30),chunks=[]
 if(!audio.paused&&audio.captureStream)audio.captureStream().getAudioTracks().forEach(track=>stream.addTrack(track))
 recorder=new MediaRecorder(stream,{mimeType:'video/webm'})
 recorder.ondataavailable=e=>chunks.push(e.data)
 recorder.onstop=()=>{
  let link=document.createElement('a');link.download='lumaweave.webm';link.href=URL.createObjectURL(new Blob(chunks,{type:'video/webm'}));link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),10000);stream.getTracks().forEach(t=>t.stop());rec.textContent='Record'
 }
 recorder.start();rec.textContent='Stop & save'
}
if(location.search==='?render')window.render=t=>{draw(t,[choreography(t)]);return canvas.toDataURL('image/jpeg',.93).split(',')[1]}
else {requestAnimationFrame(loop);cam.click()}
