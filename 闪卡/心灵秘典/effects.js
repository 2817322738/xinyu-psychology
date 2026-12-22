// Pose an articulated print in its original coordinate system. No remote resources.
(function(){
'use strict'
const W=512,H=768,TAU=Math.PI*2,{cos,sin,abs,pow,min,max,sqrt,exp}=Math
const data=window.AtlasPlates,byId=new Map(data.map(c=>[c.id,c]))
const gold='#ffba47',warm='#ffe7a0',white='#fff2cc',teal='#55ddc0'
const clamp=(n,lo=0,hi=1)=>max(lo,min(hi,n))
const smooth=n=>clamp(n)**2*(3-2*clamp(n))
const ease=(a,b,x)=>smooth((x-a)/(b-a))
const pulse=(v,c,s)=>exp(-((v-c)**2)/(s*s))
const mix=(a,b,f)=>a+(b-a)*f
const frac=n=>n-Math.floor(n)
const seed=i=>frac(sin(17.57*i+4.71)*74547.24)
const TA=(t,period=6)=>TAU*t/period
const cache=new Map()
function path(d){
  if(typeof d!=='string')return d
  if(!cache.has(d))cache.set(d,new Path2D(d))
  return cache.get(d)
}
function curve(points,f){
  const u=clamp(f)*(points.length-1),i=min(points.length-2,u|0),t=u-i
  const a=points[max(0,i-1)],b=points[i],c=points[i+1],d=points[min(points.length-1,i+2)]
  return b.map((v,j)=>.5*(2*v+(-a[j]+c[j])*t+(2*a[j]-5*v+4*c[j]-d[j])*t*t+(-a[j]+3*v-3*c[j]+d[j])*t*t*t))
}
function route(points,f,begin=0,n=110){
  const p=new Path2D()
  for(let i=0;i<=n;i++){
    const [x,y]=curve(points,mix(begin,f,i/n));if(i)p.lineTo(x,y);else p.moveTo(x,y)
  }
  return p
}
const sprites=new Map()
function halo(color){
  if(sprites.has(color))return sprites.get(color)
  const c=document.createElement('canvas');c.width=c.height=192
  const ctx=c.getContext('2d'),light=ctx.createRadialGradient(96,96,0,96,96,96)
  for(const [stop,a] of [[0,'ff'],[.09,'dc'],[.28,'8a'],[.54,'3a'],[.78,'10'],[1,'00']])light.addColorStop(stop,color+a)
  ctx.fillStyle=light;ctx.fillRect(0,0,192,192);sprites.set(color,c);return c
}
function bounds(d){
  const p=path(d),canvas=document.createElement('canvas');canvas.width=W;canvas.height=H
  const c=canvas.getContext('2d',{willReadFrequently:true})
  c.fill(p);const a=c.getImageData(0,0,W,H).data
  let x0=W,x1=0,y0=H,y1=0
  for(let j=3;j<a.length;j+=4)if(a[j]){const v=j>>2,x=v%W,y=v/W|0;x0=min(x0,x);x1=max(x,x1);y0=min(y0,y);y1=max(y,y1)}
  return [max(0,x0-1),max(0,y0-1),min(W,x1+2)-max(0,x0-1),min(H,y1+2)-max(0,y0-1)]
}
function prepare(c,source){
  const parts={}
  for(const part of c.parts){
    const [x,y,w,h]=part.rect||bounds(part.d)
    const canvas=document.createElement('canvas')
    canvas.width=w*2;canvas.height=h*2
    const k=canvas.getContext('2d')
    k.setTransform(2,0,0,2,-x*2,-y*2);k.clip(path(part.d))
    k.drawImage(source,0,0,W,H)
    parts[part.id]={...part,canvas,rect:[x,y,w,h]}
  }
  return parts
}
class Print {
  constructor(c,g,p,source,ground){
    this.c=c;this.g=g;this.p=p;this.orig=source;this.ground=ground
  }
  near(x,y,r=92){return 1-ease(.08,1,Math.hypot(this.mx-x,this.my-y)/r)}
  layer(id,dx=0,dy=0,turn=0,sx=1,sy=1,fold=0,depth=0){
    const g=this.g,p=this.p[id],{x,y,canvas,rect}=p
    if(this.pose<1){
      dx*=this.pose;dy*=this.pose;turn*=this.pose;fold*=this.pose
      sx=mix(1,sx,this.pose);sy=mix(1,sy,this.pose);depth*=this.pose
    }
    g.save()
    g.translate(x+dx+depth*this.u,y+dy+depth*this.v);if(turn)g.rotate(turn)
    g.scale(sx,sy)
    if(!fold)g.drawImage(canvas,rect[0]-x,rect[1]-y,rect[2],rect[3])
    else{
      // A hinged wing projects in perspective. Its outer edge rises towards the observer.
      const [left,top,w,h]=rect,a=cos(fold),s=sin(fold),cnt=12
      const project=q=>q*a/(1-abs(q)*s/1080)
      for(let i=0;i<cnt;i++){
        const q=left-x+i*w/cnt,k=1/(1-abs(q+.5*w/cnt)*s/1080)
        g.drawImage(canvas,i*canvas.width/cnt,0,canvas.width/cnt,canvas.height,project(q),(top-y)*k,project(q+w/cnt)-project(q)+.42,h*k)
      }
    }
    g.restore()
  }
  glow(x,y,r,color=gold,amount=.55,ry=r){
    if(amount<=.003||r<=0||ry<=0)return
    const g=this.g;g.save();g.globalCompositeOperation='screen';g.globalAlpha*=clamp(amount)
    g.drawImage(halo(color),x-r,y-ry,r*2,ry*2);g.restore()
  }
  shape(d,color,amount=1,w=0,blend='source-over'){
    if(amount<=.002)return
    const g=this.g;g.save();g.globalCompositeOperation=blend;g.globalAlpha*=clamp(amount)
    if(w){g.lineWidth=w;g.strokeStyle=color;g.stroke(path(d))}
    else{g.fillStyle=color;g.fill(path(d))}
    g.restore()
  }
  oval(x,y,r,h,color,amount=1,w=0,rot=0){
    if(amount<=.003||r<=.01||h<=.01)return
    const p=new Path2D();p.ellipse(x,y,r,h,rot,0,TAU)
    this.shape(p,color,amount,w)
  }
  star(x,y,r,a=1,col=warm,ang=0){
    if(a<.001||r<.1)return
    this.glow(x,y,r*2.7,col,a*.68)
    const g=this.g;g.save();g.translate(x,y);g.rotate(ang);g.scale(r,r)
    this.shape('M0 -1 Q.05 -.09 .78 0 Q.05 .09 0 1 Q-.05 .09 -.78 0 Q-.05 -.09 0 -1',col,a)
    g.restore()
  }
  clip(d,fn){const g=this.g;g.save();g.clip(path(d));fn();g.restore()}
  trail(points,f,length,width,color,amt=1){
    if(f<.001||f>1+length||amt<.001)return
    const start=max(0,f-length),end=min(f,1)
    this.shape(route(points,end,start,36),color,amt*.27,width*3.3,'screen')
    this.shape(route(points,end,start,36),color,amt,width,'screen')
    const [x,y]=curve(points,end)
    this.glow(x,y,25,color,.87*amt);this.star(x,y,8.6,amt,white)
  }
  drift(x,y,w,h,n,dir,col,s=1,a=1){
    if(a<.01)return
    for(let j=0;j<n;j++){
      const u=frac(this.t*(.2+seed(j+6)*.14)*s+seed(j+3)),dx=x+w*seed(j+2)+6*sin(TAU*u+3*j),dy=y+h*dir*u
      this.oval(dx,dy,1.2*seed(j+2)+.56,1+seed(j+6),col,sin(Math.PI*u)*a)
    }
  }
  petal(x,y,w,h,dur,delay,col,alpha=1){
    if(this.t<delay)return
    const r=frac((this.t-delay)/dur),s=sin(Math.PI*r)*alpha
    const dx=x+sin(r*7.6)*w*.43+r*w*.55,dy=y+h*r
    this.oval(dx,dy,5.9,2.9*(.2+.8*abs(cos(r*10))),col,s,r<.01?.2:0,9*r)
  }
  blink(x,y,w,h,a,color='#16110f',slant=0){
    if(a<=.03)return
    const c=this.g;c.save();c.translate(x,y);c.rotate(slant)
    const p=new Path2D();p.ellipse(0,0,w,h,0,0,TAU)
    this.clip(p,()=>{
      const peak=h*(-1+2.2*a)
      const lid=new Path2D();lid.moveTo(-w,-h);lid.lineTo(w,-h);lid.lineTo(w,peak-h*.43);lid.quadraticCurveTo(0,peak+h*.57,-w,peak-h*.43);lid.closePath()
      this.shape(lid,color)
      const line=new Path2D();line.moveTo(-w,peak-h*.43);line.quadraticCurveTo(0,peak+h*.57,w,peak-h*.43)
      this.shape(line,'#15120f',1,2.4)
    });c.restore()
  }
  flowers(delay=.25,scale=.036){
    const t=this.t
    this.c.parts.filter(p=>p.tag==='flower').forEach(({id,x,y},j)=>{
      const a=ease(delay+.07*j,delay+.88+.07*j,t),f=sin(TA(t,5.8)+1.35*j),r=scale*a
      const zone=this.c.key==='03'?this.near(x,y,184):0
      this.layer(id,0,0,r*f*(1+zone),1+r*(.4+.59*f+zone*1.25),1+r*(.66+.33*f+zone),0,.6)
      this.glow(x,y-15,22,warm,a*(.10+.085*f+.27*zone))
    })
  }
  run(t,u,v,blend){
    this.t=t;this.u=u;this.v=v;this.mx=(u+1)*256;this.my=(v+1)*384;this.pose=blend
    const g=this.g;g.save();g.setTransform(g.canvas.width/W,0,0,g.canvas.height/H,0,0)
    g.drawImage(this.ground,0,0,W,H);g.lineCap='round';g.lineJoin='round'
    g.save()
    g.beginPath();g.roundRect(9,9,494,750,16);g.clip()
    scenes[+this.c.key-1].call(this)
    g.restore()
    g.save()
    g.beginPath();g.rect(0,0,W,H);g.roundRect(10,10,492,748,15);g.clip('evenodd')
    g.drawImage(this.orig,0,0,W,H)
    g.restore()
    // Original cut edge. Warm specular reflection is restricted to the printed rule.
    g.save();g.beginPath();g.roundRect(5.5,5.5,501,757,17);g.lineWidth=4.5
    const o=-260+1160*(.5+sin(t*1.12-1.58+u*.9+v*.4)*.5),gradient=g.createLinearGradient(o-152,0,o+108,130)
    for(const [stop,col]of [[0,'#ffe4a000'],[.5,'#fff2ceba'],[1,'#ffcf7900']])gradient.addColorStop(stop,col)
    g.strokeStyle=gradient;g.globalCompositeOperation='screen';g.stroke();g.restore()
    if(blend<.999){g.globalAlpha=(1-blend)**1.6;g.drawImage(this.orig,0,0,W,H)}
    g.restore()
  }
}
const scenes=[]

// I. Mountain-and-water wings, separately hinged around the butterfly's thorax.
scenes.push(function(){
 const {t,u,v}=this,f=TA(t,6.7),a=ease(0,.58,t),b=ease(.4,1.45,t),open=ease(1.45,3.28,t)
 this.layer('cloud',0,-1.7*sin(f),0,1+.04*a,1)
 this.glow(256,33,59,gold,a*(.36+.24*cos(f)),28)
 ;[[197,48],[315,48],[303,281],[187,290],[96,407],[175,259],[392,225],[463,145]].forEach(([x,y],i)=>{
    this.star(x,y,7+.9*(i%3),ease(.06*i,.47+.06*i,t)*(.5+.49*sin(2*f+i)))
 })
 const flex=.68*ease(1.24,1.92,t)*(1-ease(1.92,3.46,t))+.58*open*pow(.5-.5*cos(TA(t-3.46,5.35)),2)
 for(let side of [-1,1]){
   const id=side<0?'largeL':'largeR'
   this.layer(id,0,-1.1*open,-side*open*(.022+.019*sin(f)),1,1+.036*open,flex,.92)
   const q=this.p[id];this.g.save()
   this.g.translate(q.x+u,q.y+v-1.1*open);this.g.rotate(-side*open*(.022+.019*sin(f)))
   this.g.scale(cos(flex),1+.036*open);this.g.translate(-q.x,-q.y)
   this.clip(q.d,()=>{
     for(let i=0;i<3;i++){
       const z=frac(.113*t+i*.32)
       this.glow(q.x+side*(20+175*z),119+i*6+4*sin(f),53,white,open*.39*sin(z*Math.PI),8)
       this.glow(q.x+side*(30+78*z),209-6*z,39,warm,open*.26*sin(z*Math.PI),5)
     }
   });this.g.restore()
 }
 this.layer('gown',0,-1.35*sin(f)*b,0,1,1+.012*sin(f)*b)
 this.layer('lock1',0,0,.02*b*sin(f),1,1,0,.4)
 this.layer('lock2',0,0,.028*b*sin(f-.6),1,1,0,.4)
 for(let i=0;i<2;i++){
   const p=this.p['fly'+i],q=ease(.43+.29*i,2.12+.25*i,t)
   const dx=q*(i?32:-13)+q*17*sin(1.53*f+i),dy=-q*(i?33:24)+q*13*sin(2*f+i)
   this.layer(p.id,dx,dy,q*(.38*sin(2*f+i)+.26*(i?1:-1)),1,1,q*(.7+.45*sin(12*t+i)))
   for(let j=0;j<6;j++){
     let r=frac(t*.89+.17*j)
     this.star(p.x+dx+(seed(7*j+i)-.5)*28,p.y+dy+8+39*r,3.5,q*(1-r),warm)
   }
 }
 this.flowers(.1,.056)
 this.petal(87,188,32,190,5.6,2.8,white,.88)
 this.petal(181,315,-65,140,5.8,4.8,'#ffce81',.7)
 for(let i=0;i<9;i++){
   const d=frac(i*.317+t*.94),x=409+i%4*11
   this.oval(x,354+52*d,1.33,11,white,open*.85*sin(Math.PI*d),0,.06)
 }
 for(let i=0;i<4;i++)this.glow(378+i*33+sin(f)*18,412+sin(i+f)*6,50,warm,open*.23,10)
})
// II. A constrained iris moves behind the almond aperture. The masks turn in depth order.
function eye(s,d,cx,cy,r,col,dx,dy,opening,base){
 const g=s.g,ratio=max(.015,opening)
 s.shape(d,'#130f0c')
 g.save();g.translate(0,cy);g.scale(1,ratio);g.translate(0,-cy)
 s.clip(d,()=>{
   s.shape(d,base)
   g.translate(cx+dx,cy+dy);g.scale(1,1/ratio)
   s.oval(0,0,r,r,'#16120f')
   s.oval(0,0,r*.88,r*.88,col)
   for(let i=0;i<42;i++){
     const a=i*TAU/42,u=r*(.51+.09*seed(i)),v=r*(.78+.09*seed(73+i)),p=new Path2D()
     p.moveTo(cos(a)*u,sin(a)*u);p.lineTo(cos(a)*v,sin(a)*v)
     s.shape(p,i%3?'#292524':'#fff2af',.44,1.28)
   }
   s.oval(0,0,r*.53,r*.53,'#100e0c')
   s.oval(r*.21,-r*.31,r*.117,r*.117,'#fff4c6',.9)
 });g.restore()
}
scenes.push(function(){
 const {t,u,v}=this,f=TA(t,6.4),a=ease(0,.48,t),b=ease(1.6,3,t)
 const blink=max(pulse(t,.41,.102),pulse(frac((t+.8)/6.9),.83,.017))
 this.oval(256,360,223,275,'#000000',.085*a)
 this.layer('redMask',0,0,0,1,1+.045*sin(f))
 for(const x of [245,267])this.glow(x,21,11,'#ffa051',a*(.58+.3*sin(f)),6)
 this.c.parts.filter(p=>p.tag==='crowd').forEach((p,i)=>{
   const start=.51+.048*i,z=ease(start,start+.52,t),q=ease(0,.4,t)*(1-z)
   const dx=Math.sign(256-p.x)
   this.layer(p.id,dx*z*1.8,1.1*sin(i+f),z*(.116*dx+.06*sin(f+i)),1+.05*z,1,0,.5)
   this.oval(p.x,p.y,p.rect[2]*.53,p.rect[3]*.54,'#0a0907',.72*q)
   this.glow(p.x,p.y-4,p.rect[3]*.48,gold,.38*pulse(t,start+.41,.26)+.11*z*(.5+.5*sin(f*2+i)))
 })
 const ap='M177 90 Q253 35 335 90 Q256 141 177 90Z'
 eye(this,ap,256,84,28.8,'#e99c1e',this.sx*39*a,clamp(v*12+4,-7,11)*a,1-blink,'#f2c077')
 this.shape('M174 90 Q254 34 337 90 M174 90 Q256 143 337 90','#110e0c',1,4)
 this.glow(256+this.sx*37,85,50,gold,.16*a,25)
 this.clip('M176 489 Q214 473 254 490 Q302 481 332 489 L333 560 L171 560Z',()=>{
    this.g.drawImage(this.orig,346,1102,324,141,173,484,162,133)
 })
 this.layer('mask',.9*sin(f),-27*b+1.9*sin(f),.019*sin(f)*b,1,1,0,1.2)
 const my=420-27*b
 this.clip('M212 371 Q253 325 300 371 L295 443 L256 464 L215 438Z',()=>{
   this.glow(120+(t-1.9)*203,my,32,white,.72*pulse(t,2.59,.44),104)
   this.glow(254+53*sin(f),my,26,warm,.21*b,88)
 })
 for(const x of [239,277]){
    this.oval(x,206,7.2,3.3,'#efc386',.85*b)
    this.oval(x+this.lag*3.2,206+this.v*1.17,3.24,3.41,'#17110e',b)
    this.oval(x+this.lag*3.2+1.23,205+this.v*1.17,1,1,white,b)
 }
 this.layer('hemL',0,0,.024*sin(f),1,1,0,1);this.layer('hemR',0,0,.026*sin(f+.4),1,1,0,1)
 this.flowers(.25,.03)
})
// III. Four independent zones. Weights are continuous across the moon.
scenes.push(function(){
 const {t,u,v}=this,f=TA(t,6.3)
 const rain=this.near(97,214,225),fire=this.near(423,239,218),sea=this.near(90,494,185),bloom=this.near(352,561,206)
 const storm=ease(.45,1.32,t),hot=ease(1.42,2.47,t),b=ease(2.25,3.7,t)
 this.layer('bolt',0,0,.052*sin(2*f))
 this.glow(256,31,41,white,.35+.6*pulse(t,.23,.083))
 this.oval(238,294,172,171,warm,.44*ease(.03,.41,t),2)
 this.clip('M73 300 A168 168 0 1 1 285 457 L208 461 A165 165 0 0 1 73 300Z',()=>{
   this.glow(285+sin(f)*72,274,111,'#fff5cc',.32*b,233)
   this.oval(125+15*sin(f),282,114,179,'#1a111d',b*(.06+.3*rain))
 })
 for(let i=0;i<3;i++)this.layer('storm'+i,(4+i*2)*sin(f*1.36+i)*storm,3*sin(f+i),.043*sin(f+i)*storm,1+rain*.075,1+rain*.1,0,.86)
 this.glow(135,137,121,'#9e5fc6',.34*storm+.18*rain)
 const flash=pulse(t,.91,.12)+pulse(t,1.17,.049)+pulse(frac((t+.07)/6.45),.89,.019)
 const arc='M144 148 L108 185 L165 241 L142 276 L152 297 M161 241 L181 250 L193 281 M144 274 L119 289 L105 322'
 this.shape(arc,'#ccb9ff',flash*.33,11,'screen');this.shape(arc,'#fff7cf',flash,4,'screen')
 this.glow(135,186,135,'#ffe3ff',flash*.56)
 const rc=12+32*rain
 this.clip('M20 151 L214 212 L119 382 L13 407Z',()=>{
  for(let i=0;i<45;i++){
   const r=frac(t*(.86+seed(i)*.8)+seed(i+4)),x=41+seed(i+11)*187-r*74,y=153+r*260
   const p=new Path2D();p.moveTo(x,y);p.lineTo(x-4,y+13+seed(i)*9)
   this.shape(p,'#fbe5c2',storm*clamp(rc-i)*(.34+.56*seed(i+23))*sin(Math.PI*r),1.3+seed(i)*1.7)
  }
 })
 for(let i=0;i<3;i++){
   const a=hot*(1+fire*.8),q=sin(f*2.1+i)
   this.layer(['fire0','fire1','flameTip'][i],q*1.6*a,-a*(2+3*sin(i+f*2.6)),.027*q*a,1+.031*a*sin(f*1.68+i),1+.056*a*(.52+.48*sin(3*f+i)),0,.9)
 }
 this.glow(418,254,91,'#ff4c0b',hot*(.33+.14*sin(f*3)+.32*fire),176)
 this.drift(374,329,108,241,24,-1,'#ffbb3b',1.72,hot*(.51+.46*fire))
 for(let i=0;i<3;i++){
   const a=hot*(1+.88*sea),q=sin(f*1.96-i*.81)
   this.layer(['waveBack','waveMid','waveNear'][i],a*(3.2*cos(f*1.96-i*.81)+1),a*(-4+3.8*q),.047*q*a,1,1+.044*a,0,.67)
   for(let j=0;j<7;j++){
     const z=frac(t*.84+seed(12*i+j)),x=[96,177,74][i]+z*35-13*j/6
     this.oval(x,[384,487,563][i]-z*(1-z)*(72+65*sea)*seed(2*j+i),1.3,2.5,'#ffecca',sin(z*Math.PI)*hot,0,.2)
   }
 }
 this.flowers(2.08,.065)
 for(let i=0;i<4;i++)this.petal(310+i*27,528+i*33,61,-142,2.7+i*.4,2.5+i*.3,i%2?'#ef5233':white,b*(.17+.8*bloom))
})
// IV. Each guardian wakes in turn, then responds to proximity.
scenes.push(function(){
 const {t}=this,f=TA(t,6.8),a=ease(0,.61,t),z=ease(2.43,3.5,t)
 const king=this.near(256,274,131),crow=this.near(80,156,101),lion=this.near(69,360,105),deer=this.near(449,287,118),snake=this.near(426,499,121)
 this.layer('gem',0,0,.077*sin(f),1,1+.1*sin(f))
 this.glow(256,22,34,'#ffc3ff',.59*a)
 this.star(256,23+90*ease(.08,.65,t),8,pulse(t,.41,.23))
 this.oval(256,124,79+20*frac(t*.29),79+20*frac(t*.29),warm,.53*sin(Math.PI*frac(t*.29))*a,2)
 this.glow(255,123,121,'#ffab2b',(.09+.13*z+.06*sin(f))*a)
 this.layer('king',0,-4.4*z+sin(f)*.63,0,1,1+z*.018,0,.34)
 this.star(256,114,8,a*(.62+.33*sin(f)))
 this.glow(145,214,36,'#df84ff',z*(.58+.32*sin(f)))
 this.star(145,212,9,z*(.72+.22*sin(f)))
 const turn=.19*pulse(t,1.01,.31)+crow*(.145+.046*sin(2*f))
 this.layer('raven',0,0,turn)
 this.layer('ravenWing',0,-4*turn,turn+.45*pulse(t,1.29,.32),1,1,0,.2)
 this.layer('lion',0,-6*ease(1,1.64,t)+sin(f*1.42)*1.2,.02*sin(f),1+.02*cos(f*2),1+.023*lion,0,.35)
 const blink=max(pulse(frac((t+.23)/3.29),.49,.032),lion*pulse(frac(t*.61),.42,.092))
 for(const x of [66,91])this.blink(x,329,6,4,blink,'#e19624')
 const lean=-.06*pulse(t,1.79,.38)-.089*deer*(.8+.2*sin(f))
 this.layer('stag',0,0,lean);this.layer('ear',-55*-lean,0,-.36*pulse(t,1.91,.21)+lean+.08*sin(3*f))
 for(const [x,y] of [[414,211],[460,214],[481,201]])this.star(x-6*deer,y,7,clamp(pulse(t,2,.35)+deer*.44+king*.54),'#eaffff')
 const raise=ease(1.91,2.59,t),hiss=raise*(.46+.54*snake)
 const rotate=.093*hiss*(.89+.34*sin(f*1.67))
 this.layer('snake',-3*hiss,0,rotate,1,1+.06*hiss,0,.55)
 this.layer('tail',0,sin(f*1.7)*2.5*raise,.025*sin(f*1.7)*raise,1+.042*raise*sin(f*1.67))
 const tongue=pulse(t,2.51,.15)+pulse(frac(t*.4),.6,.07)
 if(tongue>.035){
   const g=this.g;g.save();g.translate(394+68*rotate-3*hiss,486-57*rotate);g.scale(tongue,1)
   this.shape('M0 0 Q-18 -3 -25 4 L-34 1 M-25 4 L-30 10','#e86e53',.98,2.4);g.restore()
 }
 this.layer('cape',0,0,.026*z*sin(f),1+.02*z*sin(f*2))
 ;[[100,115,crow],[74,335,lion],[458,278,deer],[435,473,snake]].forEach(([x,y,p],i)=>{
   this.glow(x,y,43,warm,.48*pulse(t,.81+i*.49,.28)+.14*p+.25*king)
   this.star(x,y,5,.55*p+.19*king)
 })
 this.flowers(.6,.034)
})
// V. A single luminous seed passes through all stages of metamorphosis.
const growthPath=[[254,401],[182,357],[76,388],[75,486],[172,567],[263,581],[361,565],[428,488],[435,398],[430,276],[396,182],[351,131],[257,123]]
scenes.push(function(){
 const {t}=this,f=TA(t,6.75),tt=t<4.5?t:((t-4.5)%6.75)/1.5
 const a=ease(.01,.5,t)
 this.layer('sprout',0,0,.09*sin(f),1+.108*a,1+.13*a)
 this.layer('wick',sin(6*f)*1.4,0,.085*sin(4*f),.99+.09*sin(5*f),1+.19*a+.064*sin(5*f))
 this.glow(255,400,98,'#ff9722',a*(.6+.085*sin(6*f)))
 this.glow(255,399,42,white,a*.74)
 const q=tt<1.28?2*ease(.38,1.28,tt):tt<2.25?2+3.5*ease(1.28,2.25,tt):tt<3.16?5.5+2.5*ease(2.25,3.16,tt):8+4*ease(3.16,4.25,tt)
 const pulseEgg=pulse(tt,1.21,.32),pupa=pulse(tt,3,.27)
 this.layer('leaf',0,pulseEgg*3,.053*pulseEgg+.016*sin(2*f),1,1,0,.6)
 ;[[84,363],[65,377],[46,397],[81,392],[105,383],[102,407],[58,417],[83,422]].forEach(([x,y],i)=>{
    this.glow(x,y+3*pulseEgg,16,'#fff4b2',pulse(tt,.96+i*.067,.105)*.98)
 })
 const w=ease(1.27,1.54,tt)*(1-ease(2.25,2.62,tt))
 this.layer('larva',-1.8*w,0,-.02*w*sin(tt*9),1+.046*w*sin(tt*9),1-.11*w*sin(tt*9),0,.48)
 for(let i=0;i<7;i++)this.glow(155+i*28,581-19*cos(i*.84),25,'#fff060',pulse(tt,1.6+.107*i,.09)*.42)
 this.layer('chrysalis',0,0,.016*sin(f)+.079*pupa*sin(24*tt),1+.048*pupa,1+.038*pupa)
 this.glow(432,402,59,'#ffaf28',.68*pupa,104)
 const wing=1-ease(3.33,4.36,tt),open=ease(3.04,3.64,tt)*wing
 for(const sign of [-1,1]){
   const id=sign===-1?'mothL':'mothR'
   this.layer(id,0,0,sign*(.021*open-.034*ease(3.41,4.29,t)),1,1,.67*open+.24*ease(4.15,4.57,t)*(.5+.5*sin(f*1.93)),.7)
   for(let j=0;j<2;j++){
     const x=256+sign*[83,51][j],y=[108,175][j],o=pulse(tt,4.03+.13*j+.066*sign,.15)
     this.glow(x,y,29,'#fff592',o);this.star(x,y,9,o)
   }
 }
 if(tt>.31){
   const P=q/12,z=ease(.33,.61,tt)*(1-ease(4.16,4.47,tt))
   this.trail(growthPath,P,.076,2.1,'#ffcf54',z)
   const [x,y]=curve(growthPath,P);this.star(x,y,14,z,white,f)
 }
 this.drift(151,144,215,212,23,1,warm,.94,ease(3.54,4.38,t)*(.55+.28*sin(f)))
 this.flowers(.35,.039)
})
// VI. The dark swan leads, then the white swan mirrors her after 300 ms.
scenes.push(function(){
 const {t}=this,f=TA(t,7.4),a=ease(.04,.5,t),b=ease(1.95,3.28,t)
 this.layer('rings',0,0,.092*sin(f*1.75),1+.038*sin(f*1.75))
 this.glow(256,35,45,gold,.35*a,24)
 for(let j=0;j<2;j++){
   const sign=j?1:-1,x=j?337:176,delay=j*.3,q=t-delay
   const lean=ease(.55,2.4,q),reach=lean*1.1-7.1*pulse(q,.64,.44)+b*.48*sin(f*1.45)
   const bob=2.45*sin(f*1.24-.31*j)*a
   this.layer(j?'white':'black',-sign*reach*.31,bob,-sign*reach*.0051,1,1,0,.4)
   this.layer('reflection'+j,-sign*reach*.76+3*sin(f*2.7+j),-bob*.59,-sign*.027*sin(1.4*f+j),1+.037*sin(f*2.3+j),1+.053*sin(f*2.7+j))
   this.glow(x,118,79,gold,ease(.06,.6,q)*(.35+.23*sin(f*(1.24+.11*j)+j)))
   this.star(x,118,17,ease(.23,.65,q)*(.56+.28*sin(f*1.96+j)))
 }
 this.glow(255,216,26,warm,.42*pulse(t,2.58,.56))
 this.clip('M12 429 H500 V511 H12Z',()=>{
   for(let i=0;i<9;i++){
     let q=frac((t+1.16*i)/4.8)
     const r=16+q*132
     this.oval([256,101,411][i%3],433+(i%3)*21+q*6,r,r*.109,'#ffe9ad',.62*a*sin(q*Math.PI),1.4)
   }
 })
 this.flowers(1.74,.062)
 this.petal(443,206,-39,277,5.15,3.4,'#ff9798',.87)
 this.petal(88,195,46,268,6.6,6.7,'#f89e98',.71)
})
// VII. Lip, breath, trunk, bird, waveform, ear.
const words=[[113,488],[142,474],[191,465],[217,449],[182,423],[200,402],[261,384],[280,356],[232,348],[237,315],[263,277],[254,224],[238,175],[217,137],[252,94]]
const call=[[273,85],[318,72],[369,99],[407,151],[404,252],[357,328],[367,371],[399,405],[441,454]]
scenes.push(function(){
 const {t}=this,f=TA(t,6.25),z=t%6.25,speak=ease(.4,.78,z)*(1-ease(1.24,1.69,z)),reply=ease(3.2,4.05,z)*(1-ease(5,6.25,z))
 // Equalizer is reconstructed on the warm-gold engraved bars.
 for(let j=0;j<5;j++){
   const height=([6,12,18,12,6][j]+(4.7+3.7*sin(j*1.7+t*6.14))*ease(0,.35,t))
   this.oval(240+8*j,32,1.9,height,'#ffd561',.94)
 }
 this.layer('jaw',0,3.7*speak,.016*speak)
 this.layer('listen',0,-2.2*reply,.035*reply,1,1,0,.48)
 this.glow(65,414,73,gold,.55*pulse(z,.61,.44))
 this.glow(456,423,66,teal,.58*pulse(z,3.94,.68))
 this.shape('M17 447 Q32 405 84 389 M30 416 Q27 390 44 382 M38 412 Q50 396 46 383',warm,.69*pulse(z,.43,.31),2.7,'screen')
 this.shape('M482 467 Q467 399 414 397 M459 421 L467 395 L463 382 M452 416 L429 429',teal,.72*pulse(z,3.97,.49),2.8,'screen')
 this.c.parts.filter(p=>p.tag==='leaf').forEach(({id,x,y},i)=>{
   const g=pulse(z,1.72+(.5-y/890)+x/940,.49)
   this.layer(id,0,-2.2*g,.049*sin(1.73*f+i)+.124*g,1+.095*g,1+.12*g,0,.64)
   this.glow(x,y,29,'#59d6b8',.37*g)
 })
 this.trail(words,(z-.43)/1.97,.221,3.4,'#75ffda',.94)
 const lift=ease(1.74,2.62,z)*(1-ease(4.72,6.11,z)),q=ease(2.29,3.47,z)
 const fly=ease(2.06,3.26,z)*(1-ease(4.45,6.12,z))*this.pose,dy=-21*lift*this.pose+20*fly
 const g=this.g;g.save();g.translate(69*fly,dy);g.translate(263,96);g.rotate(.24*fly);g.translate(-263,-96)
 this.layer('birdBody')
 this.layer('birdWing',0,0,.19*lift*sin(t*10),1,1,(.72+.49*cos(t*12))*lift)
 g.restore()
 this.layer('birdL',0,0,.09*pulse(z,1.98,.3))
 this.layer('birdR',0,0,-.1*pulse(z,3.26,.3))
 this.trail(call,(z-2.44)/1.34,.27,2.4,'#83efdb',.94)
 if(q>0&&z<4.32){
  const p=new Path2D()
  for(let i=0;i<=45;i++){
   const h=i/45,[x,y]=curve(call,.58+.42*h)
   p.lineTo(x+7*cos(31*h+z*7),y+9*sin(31*h+z*7))
  }
  this.shape(p,'#95f6d1',pulse(z,3.51,.34)*.89,2.25,'screen')
 }
 this.glow(251,134,230,teal,.22*pulse(z,3.93,.39),104)
 this.flowers(.36,.041)
})
// VIII. A bound page turns on its spine; sparks climb along the original spiral.
const skyward=[[256,583],[261,544],[275,520],[312,495],[321,481],[304,468],[328,425],[309,407],[331,384],[316,362],[284,345],[222,337],[195,316],[208,297],[252,278],[272,264],[259,248],[255,184],[255,104],[255,69]]
scenes.push(function(){
 const {t}=this,f=TA(t,6.9),a=ease(.03,.57,t),open=ease(1.47,2.63,t),read=ease(2.68,3.63,t)
 const flip=pulse(t,.98,.29),blink=max(pulse(t,.39,.09),pulse(frac(t/6.76),.82,.018))
 this.layer('littleBook',0,-1.3*a,0,1,1,.82*pulse(t,.26,.12))
 for(let j=0;j<2;j++){
   const sign=j?1:-1
   this.layer(j?'owlR':'owlL',sign*2.2*open,0,-sign*(.027*open+.007*sin(f)),1,1,.43*pulse(t,1.67,.38)+.147*open*(1+cos(f)),.74)
   for(let i=0;i<3;i++)this.glow(256+sign*(134+i*39),257+i*63,43,'#ff882d',.43*pulse(t,1.83+.24*i,.36),111)
   const x=256+sign*43
   this.blink(x,157,21,21,blink,'#edb358')
   this.glow(x,157,23,'#ffa224',open*.15*(1-blink))
 }
 this.layer('child',0,-4*read,-.024*read+.005*sin(f),1,1+.018*read,0,.4)
 this.layer('page',0,0,0,1,1,.84*flip)
 if(t>.53&&t<1.54){
   const k=ease(.53,1.54,t),theta=k*Math.PI,w=115*cos(theta),height=45*sin(theta)
   const page=new Path2D()
   page.moveTo(256,590);page.lineTo(256,555)
   page.quadraticCurveTo(256-.6*w,512-height,256-w,501-height*.63)
   page.lineTo(256-1.21*w,537-height*.45)
   page.quadraticCurveTo(256-.6*w,557-height,256,590)
   this.shape(page,'#fff0bc',.96);this.shape(page,'#8e5025',.86,1.55)
 }
 this.glow(252,548,125,'#ffaf32',a*(.32+.1*sin(f)),73)
 this.glow(252,464,55,'#ffd362',.41*ease(.45,1.36,t),69)
 for(let j=0;j<6;j++){
    const dt=t-.57-.33*j
    if(dt<=0)continue
    const k=frac(dt/(j===0?2.55:3.61)),z=sin(Math.PI*k)**.42*(1-.91*ease(.78,.87,k)*(1-ease(.93,1,k)))
    const [x,y]=curve(skyward,k)
    this.star(x+sin(j*3.24)*5,y,4+6*z,z,white,.4*k+j*1.2)
    this.trail(skyward,k,.039,1.6,gold,z*.54)
 }
 this.c.parts.filter(p=>p.tag==='spark').forEach(({x,y,id},i)=>{
   const q=ease(2.8+i*.137,3.12+i*.137,t),v=pulse(t,3.06+i*.14,.186)
   this.layer(id,0,-3*v,0,1+.11*v,1+.11*v)
   this.glow(x,y,37,gold,q*(.4+.16*cos(f*2+i))+.38*v)
   this.star(x,y,10,.9*v+.46*q)
 })
 this.flowers(.2,.045)
})
// IX. Two breathing rhythms settle into one. Neither figure changes colour.
scenes.push(function(){
 const {t}=this,f=TA(t,7.5),a=ease(.08,.96,t),join=ease(1.06,2.78,t),reply=ease(1.46,3.22,t),sync=ease(2.35,4.18,t)
 const rise=sin(f),fall=mix(sin(TA(t,5.05)+1.69),rise,sync)
 this.layer('bud',0,-.78*sin(f),0,1+.09*sync,1+.07*sync)
 for(let [j,[x,y]] of [[254,108],[94,206],[418,207],[40,372],[472,370],[380,132],[125,124]].entries()){
   this.star(x,y,j?6:14,a*(.51+.33*sin(f+j*.8)))
 }
 this.c.parts.filter(p=>p.tag==='leaf').forEach(({id,x,y},i)=>this.layer(id,0,0,.04*sin(f+i*1.36),1,1,0,.53))
 this.layer('light',1.35*join,1.32*rise*a,.019*join,1,1+.008*rise,0,.37)
 this.layer('shade',-1.3*reply,1.32*fall*a,-.018*reply,1,1+.008*fall,0,.36)
 this.layer('hugDark',-2.1*reply,1.38*fall*a,.011*reply,1+.007*reply,1,0,.4)
 this.layer('hugLight',2.33*join,1.38*rise*a,-.012*join,1-.006*join,1,0,.54)
 this.shape('M263 157 Q278 131 303 149 C326 137 350 139 358 169 C396 170 392 211 369 244 L382 267 M267 233 L270 261 L281 266 L289 285 L319 268','#81dcc7',.37*a*(.75+.25*rise),2.28,'screen')
 this.glow(255,222,56,'#6fdbb0',.135*a)
 const inside=ease(2.38,3.08,t),outside=ease(2.99,4.12,t)
 this.layer('lotusL',0,-1.64*outside,-.13*outside,1+.05*outside,1)
 this.layer('lotusR',0,-1.64*outside,.13*outside,1+.05*outside,1)
 this.layer('lotus',0,-2.2*inside,0,1+.099*inside,1+.065*inside)
 this.glow(256,516,88,'#ffad39',inside*(.44+.1*sin(f)))
 this.glow(256,518,30,'#fff4c8',outside*(.57+.17*cos(f)))
 this.drift(191,510,129,142,16,-1,'#ffd791',.71,sync*.9)
 this.flowers(.71,.023)
})
// X. Centreline surveyed against the printed thread, including a short side corridor.
const entryPath=[[201,618],[201,610],[208,602],[232,594],[238,585],[239,554],[245,547],[259,540],[262,527],[259,514],[250,506],[219,501],[210,495],[210,486],[215,478],[226,469],[242,467],[274,467],[296,464],[304,457],[304,446],[300,434],[297,431.5]]
const detour=[[297,431.5],[305,431.5],[311,429.5],[318,426],[326,422],[332,418.3],[338,414],[342,411.5],[346,409.5],[347,413.5],[348,419]]
const solution=[[297,431.5],[293,429],[280,427],[256,427],[242,426],[233,421],[231,412],[234,400],[242,393],[256,386],[260,377],[259,367],[256,355]]
scenes.push(function(){
 const {t,u,v}=this,f=TA(t,7.05),a=ease(0,.59,t),probe=ease(.54,1.86,t)
 const turn=.175*sin(6.8*t)*exp(-1.43*t)+clamp(u*.26+v*.043,-.28,.28)*a
 this.layer('needle',0,0,turn)
 this.glow(256,62,33,'#ffb534',.39*a)
 this.layer('cape',0,0,.035*sin(f*1.8)*probe,1+.026*sin(f)*probe,1,0,.53)
 this.layer('torch',0,0,.107*sin(8*t)*a,1+.07*cos(5.1*t),1+.18*a+.11*sin(t*7.3))
 this.glow(304,534,72,'#f78a18',a*(.62+.13*sin(7*t)))
 this.glow(303,539,27,'#ffef9a',a*.77)
 this.drift(274,536,49,62,9,-1,'#ffbe5d',2,a)
 this.glow(230,575,60,'#ffa947',a*.29)
 const arrival=ease(3.65,4.37,t),reach=ease(2.96,3.88,t)
 const back=ease(1.87,2.39,t)*(1-ease(2.56,2.98,t))
 const drawThread=(points,q,brightness)=>{
   if(q<=.001)return
   const d=route(points,q)
   this.shape(d,'#eb6735',brightness,6.2)
   this.shape(d,'#ffd058',brightness,3.36)
   this.shape(d,'#fff6b8',brightness,1.27)
 }
 for(const p of [entryPath,solution])this.shape(route(p,1),'#150e10',a*.79,7.45)
 drawThread(entryPath,probe,1-.42*ease(4.21,5,t))
 drawThread(detour,back,.96)
 drawThread(solution,reach,1-.52*ease(4.21,5,t))
 const pos=t<1.86?curve(entryPath,probe):t<2.96?curve(detour,back):curve(solution,reach)
 this.glow(pos[0],pos[1],33,gold,probe*(1-arrival))
 this.star(pos[0],pos[1],11,a*(1-arrival),white,.42*t)
 this.star(...detour.at(-1),8.2,pulse(t,2.44,.13),'#ff8e46')
 const iris='M200 331 Q256 285 312 331 Q256 379 200 331Z'
 eye(this,iris,256,329,22,'#315972',arrival*(7.8*this.sx+3.5*sin(f*1.71)),arrival*3.7*v,max(.025,1-ease(.03,.49,t)+arrival),'#f3d291')
 this.shape('M200 331 Q256 285 312 331 Q256 379 200 331Z',warm,.65*arrival,1.45,'screen')
 const rad=ease(3.84,5.25,t)
 this.oval(256,330,42+rad*174,42+rad*174,gold,.76*sin(rad*Math.PI),3.6)
 this.glow(256,329,117,'#ffc95e',.37*pulse(t,4.28,.56))
 if(t>5.1){
   const q=frac((t-5.1)/5.96)
   if(q<.65)this.trail(entryPath,q/.65,.11,2.25,warm,.86)
   else this.trail(solution,(q-.65)/.35,.19,2.3,warm,.86)
 }
 this.flowers(0,.034)
})

// Mount only the active cards. No fetching, no pointer capture or click handlers.
const here=document.currentScript
const directory=here?.src?new URL('./',here.src):null
const url=(card,which)=>window.AtlasEmbedded?.[which]||new URL((which==='art'?'art/'+card.key+'.png':'base/'+card.key+'.webp'),directory).href
const art=id=>byId.has(id)?url(byId.get(id),'art'):''
const media=matchMedia('(prefers-reduced-motion: reduce)')
const blocked=()=>document.hidden||media.matches||document.body.classList.contains('static')
const states=new Map()
const selector='.tile[data-action="group"]'
function offset(el,e){
 const b=el.getBoundingClientRect()
 return [clamp(2*(e.clientX-b.left)/b.width-1,-1,1),clamp(2*(e.clientY-b.top)/b.height-1,-1,1)]
}
function mount(el,e){
 if(blocked())return
 const c=byId.get(el.dataset.id),box=el.querySelector('.face'),original=box?.querySelector('img.picture')
 if(!c||!original)return
 const [u,v]=e?offset(el,e):[0,0]
 let state=states.get(el)
 if(state){
   state.u=u;state.v=v;state.active=true
   el.classList.add('awaken');return
 }
 const plate=new Image(),canvas=document.createElement('canvas')
 const width=clamp(Math.round(el.offsetWidth*max(1.8,window.devicePixelRatio)),410,1024)
 canvas.width=width;canvas.height=Math.round(width*1.5);canvas.className='engraving';canvas.setAttribute('aria-hidden','true')
 state={u,v,x:0,y:0,t:0,amt:0,last:0,el,canvas,active:true,ready:false,frame:0}
 states.set(el,state);el.classList.add('awaken')
 function render(now){
   if(!el.isConnected||blocked())return dispose(state)
   if(state.active && state.last && now-state.last < (state.t>4.8?30:15)){
     state.frame=requestAnimationFrame(render);return
   }
   const dt=state.last?min(.125,(now-state.last)*.001):.016
   state.last=now
   const p=state.print
   state.x+=((state.active?state.u:0)-state.x)*(1-exp(-dt*12))
   state.y+=((state.active?state.v:0)-state.y)*(1-exp(-dt*12))
   p.sx+=(state.x-p.sx)*(1-exp(-dt*11))
   p.lag+=(p.sx-p.lag)*(1-exp(-dt*4.7))
   state.amt=clamp(state.amt+dt*(state.active?3.92:-2))
   if(!state.active&&state.amt===0)return dispose(state)
   state.t+=dt*(state.active?1:state.amt)
   const hx=(state.x*3).toFixed(2)+'deg',hy=(-state.y*3).toFixed(2)+'deg'
   if(state.hx!==hx){el.style.setProperty('--hx',hx);state.hx=hx}
   if(state.hy!==hy){el.style.setProperty('--hy',hy);state.hy=hy}
   p.run(state.t,state.x,state.y,smooth(state.amt))
   state.frame=requestAnimationFrame(render)
 }
 plate.src=url(c,'base')
 Promise.all([plate.decode(),original.decode()]).then(()=>{
   if(states.get(el)!==state||!el.isConnected||!state.active)return dispose(state)
   const g=canvas.getContext('2d',{alpha:false,willReadFrequently:true})
   const reg=prepare(c,original)
   state.print=new Print(c,g,reg,original,plate)
   state.print.lag=state.print.sx=0
   state.ready=true
   g.drawImage(original,0,0,canvas.width,canvas.height)
   box.appendChild(canvas)
   state.frame=requestAnimationFrame(render)
 }).catch(err=>{dispose(state);console.warn('卡面保留静态原画',err)})
}
function dispose(s){
 if(s.frame)cancelAnimationFrame(s.frame)
 s.canvas.remove()
 if(states.get(s.el)!==s)return
 states.delete(s.el);s.el.classList.remove('awaken')
 for(const name of ['--hx','--hy'])s.el.style.removeProperty(name)
}
function leave(el){
 const s=states.get(el);if(!s)return
 s.active=false
 el.classList.remove('awaken')
 if(!s.ready)dispose(s)
}
function onPoint(e){
 if(e.pointerType==='touch'||!e.isPrimary)return
 const el=e.target.closest?.(selector)
 if(el)mount(el,e)
}
document.addEventListener('pointerover',onPoint,{passive:true})
document.addEventListener('pointermove',onPoint,{passive:true})
document.addEventListener('pointerout',e=>{
 const el=e.target.closest?.(selector)
 if(el&&!el.contains(e.relatedTarget))leave(el)
})
document.addEventListener('focusin',e=>{if(e.target.matches?.(selector+':focus-visible'))mount(e.target)})
document.addEventListener('focusout',e=>{if(e.target.matches?.(selector))leave(e.target)})
const clear=()=>{for(const s of states.values())dispose(s)}
document.addEventListener('visibilitychange',clear)
window.addEventListener('pagehide',clear)
media.addEventListener('change',clear)
window.AtlasCards={art}
})()

