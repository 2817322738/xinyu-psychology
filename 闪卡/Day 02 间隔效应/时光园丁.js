// Registration in the 1024 × 1536 original print.
(function(env){
const S={},boxes={}
function cut(id,box,path){S[id]=path;boxes[id]=box}
cut('glass',[425,32,175,268],'M430 57 Q435 45 446 52 Q511 22 580 51 Q599 46 595 69 L583 73 Q600 86 580 92 L577 137 Q594 154 575 157 Q594 164 578 184 L580 230 Q599 231 592 242 Q604 266 576 263 L568 254 Q530 256 520 278 L513 299 L503 275 Q495 258 456 254 Q444 274 427 257 L430 246 Q422 226 443 228 L446 179 Q428 164 446 157 Q428 151 447 135 L446 91 Q430 90 435 73 Q425 69 430 57Z')
S.throat='M473 78 Q510 70 552 78 C575 120 516 136 516 157 C516 172 578 192 552 234 Q513 240 473 234 C447 191 509 173 509 157 C509 138 450 117 473 78Z'
S.topBulb='M474 79 Q512 72 551 79 C573 117 515 135 514 156 H510 C510 136 452 116 474 79Z'
S.baseBulb='M474 233 Q513 237 551 233 C573 194 515 175 514 156 H510 C510 175 452 195 474 233Z'
S.brass='M430 57 Q435 45 446 52 Q511 22 580 51 Q599 46 595 69 L583 73 Q600 86 580 92 L577 137 Q594 154 575 157 Q594 164 578 184 L580 230 Q599 231 592 242 Q604 266 576 263 L568 254 Q530 256 520 278 L513 299 L503 275 Q495 258 456 254 Q444 274 427 257 L430 246 Q422 226 443 228 L446 179 Q428 164 446 157 Q428 151 447 135 L446 91 Q430 90 435 73 Q425 69 430 57Z M457 83 Q521 72 566 83 L564 232 H458Z'
cut('head',[104,222,343,309],'M119 435 Q113 414 136 397 Q112 388 122 360 Q130 344 130 334 Q124 311 154 306 Q144 284 178 271 C168 248 192 240 213 252 C257 224 291 249 320 253 Q352 258 365 289 Q404 294 411 322 Q444 337 425 353 Q451 376 422 400 Q418 440 370 442 Q376 463 350 454 L342 474 L326 484 Q322 518 291 497 L259 477 L211 510 L185 463 L155 448Z')
cut('locks0',[105,272,211,191],'M115 445 Q110 426 134 414 Q110 395 131 375 Q112 352 132 338 Q126 289 169 303 L245 277 L275 329 Q228 327 232 413 Q191 436 164 443 L130 453Z')
cut('locks1',[144,229,254,122],'M151 307 Q151 272 178 272 Q172 236 217 254 Q247 231 282 244 Q302 250 316 247 Q360 261 369 293 L384 329 Q315 296 248 315 Q206 330 174 314Z')
cut('locks2',[187,277,248,112],'M197 348 C226 276 295 337 342 298 C414 269 421 337 401 352 Q377 315 347 355 Q298 386 268 365 Q226 342 200 362Z')
cut('eye',[320,383,57,52],'M325 394 Q345 383 369 406 L355 426 Q330 418 325 394Z')
cut('robe',[12,448,359,823],'M16 524 Q54 459 131 474 Q218 510 228 560 L261 611 L339 684 Q377 806 350 840 Q334 855 326 855 C251 1037 140 1044 302 1245 L251 1263 L111 1206 L31 1156 L16 1110Z')
cut('sleeve',[57,570,265,547],'M67 1094 Q117 1016 185 976 Q253 934 268 818 L296 585 Q245 618 214 666 C156 733 166 839 88 900 L106 940 Q95 1034 67 1094Z')
cut('shoulder',[15,449,237,261],'M17 522 Q59 463 126 473 Q206 484 241 639 C165 575 68 685 17 613Z')
cut('arm',[252,390,273,412],'M271 777 Q277 697 294 594 L355 514 Q394 442 473 397 L510 451 L447 485 Q427 491 415 537 Q339 718 271 777Z')
cut('pour',[376,366,258,205],'M383 470 L467 391 L524 373 Q543 376 565 384 L578 403 L583 445 Q626 459 628 490 L628 499 Q599 481 577 498 C542 558 509 574 472 551 Q441 534 444 504 L449 484 L423 490 L401 520Z')
cut('handle',[443,382,192,186],'M446 491 Q462 471 484 454 L503 421 Q520 385 540 391 Q583 379 583 445 Q636 465 627 496 Q580 474 562 521 Q531 578 471 551 Q435 536 446 491Z')
cut('fingers',[376,361,217,166],'M382 472 L464 391 L522 373 L565 384 L577 404 Q573 410 546 401 L526 397 L508 405 L538 409 Q553 413 543 426 L534 438 Q535 453 520 452 Q520 469 494 468 L466 481 L423 491 L404 518Z')
cut('dawn',[568,485,109,159],'M621 493 C618 528 578 548 578 594 C578 651 666 652 666 594 C666 549 626 532 621 493Z')
cut('night',[568,636,109,146],'M621 641 C616 678 578 692 578 733 C578 793 665 790 665 733 C665 691 627 678 621 641Z')
cut('dusk',[568,776,109,154],'M621 779 C618 815 577 836 578 881 C579 940 666 941 666 881 C667 841 625 815 621 779Z')
S.dawnSky='M621 516 C611 545 580 561 581 591 Q580 614 603 623 Q624 632 654 617 Q668 592 658 572 Q650 554 621 516Z'
S.nightSky='M621 660 C614 682 581 704 581 733 C581 787 661 787 661 733 Q662 711 641 689Z'
S.duskSky='M621 797 Q615 820 587 851 Q577 877 585 893 L654 898 Q669 868 647 837Z'
cut('sunCloud',[576,590,91,49],'M582 604 Q595 597 605 605 Q611 593 624 601 Q631 592 640 598 Q649 592 662 596 Q659 635 622 634 Q589 633 582 604Z')
cut('mist',[575,703,92,78],'M582 722 Q594 714 599 727 Q623 726 613 748 L627 747 L638 736 Q653 721 662 729 Q662 773 620 773 Q581 768 582 722Z')
cut('ridge',[576,851,94,76],'M581 878 L604 869 L632 879 L642 877 L645 864 L648 877 L653 857 L658 882 L662 873 C663 935 581 941 581 878Z')
cut('cloud0',[685,233,252,135],'M687 344 Q769 339 749 310 C684 305 748 214 848 248 C905 255 942 307 919 351 L879 344 Q913 303 849 274 Q771 254 767 295 Q812 323 749 339Z')
cut('cloud1',[775,299,241,163],'M1008 320 Q935 295 923 355 C851 312 793 323 794 364 Q762 390 807 410 Q831 472 871 432 Q823 421 884 403 Q932 385 952 412 L1008 439Z')
cut('cloud2',[654,430,361,216],'M668 582 Q725 579 745 552 Q788 466 839 506 Q877 416 1009 456 L1009 617 Q952 572 897 610 Q966 602 936 542 Q913 507 881 538 C895 592 774 503 802 563 Q781 607 732 578Z')
cut('cloud3',[700,718,313,306],'M720 1000 C789 991 811 930 878 942 Q927 893 977 903 C990 856 906 870 879 850 Q842 821 900 790 Q926 725 1009 744 L1009 997 Q959 932 873 991 Q812 976 720 1000Z')
cut('cloud4',[325,695,246,144],'M332 749 Q340 707 424 724 Q444 773 506 768 Q493 788 554 801 Q510 817 462 805 Q398 783 365 808Z')
cut('leafL',[287,1122,233,146],'M504 1261 Q426 1152 331 1159 Q287 1160 307 1203 Q273 1173 320 1146 Q406 1098 504 1261Z')
cut('leafR',[511,1123,208,146],'M516 1255 Q594 1091 672 1149 Q711 1172 699 1185 Q646 1107 516 1255Z')
cut('slim',[351,1051,166,223],'M504 1260 Q463 1060 355 1077 Q442 1035 504 1260Z')
cut('bud',[602,1038,95,92],'M611 1110 Q624 1038 664 1047 L689 1053 Q668 1054 659 1087 Q649 1104 619 1119Z')
cut('green',[492,1096,132,174],'M502 1266 Q506 1169 543 1131 L564 1114 Q528 1155 515 1196 Q536 1173 561 1163 Q590 1134 620 1099 L623 1111 L577 1164 L541 1194 L534 1245Z')
const petals=[
'M507 1032 Q425 1017 428 947 Q490 916 515 973 L528 1012Z',
'M512 1011 Q490 941 568 916 Q616 954 577 1012 L547 1026Z',
'M552 1007 Q625 955 659 1033 Q634 1019 618 1042 Q585 1075 533 1039Z',
'M539 1024 Q632 1052 592 1127 Q587 1103 555 1103 Q525 1084 511 1049Z',
'M521 1027 Q570 1078 486 1132 Q454 1087 485 1042Z',
'M513 1033 Q466 1086 400 1053 Q402 991 458 991 Q507 998 513 1033Z']
for(const [i,p] of petals.entries())cut('petal'+i,[392,911,273,227],p)
cut('trumpet',[484,963,113,102],'M497 1028 L516 980 Q545 954 574 986 Q603 1014 569 1040 Q537 1055 511 1043Z')
S.bloom='M429 949 Q461 925 510 948 Q523 927 571 917 Q607 968 587 991 Q633 976 659 1033 Q634 1024 608 1052 L591 1057 Q620 1082 593 1127 Q568 1101 536 1092 Q516 1102 486 1131 Q462 1081 478 1063 Q450 1072 401 1053 Q397 1009 455 991 Q451 965 429 949Z'
cut('pagesL',[156,1201,361,239],'M165 1427 L274 1244 Q348 1244 384 1223 Q468 1191 512 1243 L512 1423 Q462 1379 343 1415Z')
cut('pagesR',[511,1201,353,239],'M511 1243 Q554 1191 638 1223 Q690 1246 747 1244 L856 1427 Q552 1389 511 1427Z')
S.paper='M211 1395 L277 1244 C354 1246 463 1171 512 1250 C559 1172 673 1246 746 1245 L816 1396 C718 1397 587 1310 512 1400 C437 1310 307 1397 211 1395Z'
S.book='M150 1434 L246 1260 L277 1244 C354 1246 463 1171 512 1250 C559 1172 673 1246 746 1245 L780 1260 L875 1439 Q689 1406 512 1449 Q310 1416 150 1434Z'
const corners=[[164,133,93],[860,133,93],[108,1344,82],[918,1345,82]]
const stars=[[793,207,18],[474,353,12],[588,358,10],[633,400,10],[700,448,19],[786,459,10],[859,591,9],[414,652,12],[480,678,20],[422,858,9],[770,899,18],[374,921,19],[839,737,13],[693,39,6],[255,168,6],[926,573,8],[731,970,6],[748,831,12],[861,1001,6],[355,1111,8],[722,1015,8],[756,696,7]]
const trail=[[415,160],[340,170],[271,186],[231,208],[225,232],[237,245],[413,292],[492,315],[631,339],[707,363],[760,402],[767,436],[741,481],[661,523],[575,567],[487,596],[443,633],[439,667],[467,698],[543,723],[657,739],[730,754],[794,787],[832,826],[823,879],[763,919],[638,960],[500,1014],[403,1114],[316,1075],[291,1023],[306,973],[380,919],[469,884],[580,865]]
const roots=[
 [[510,1268],[486,1256],[435,1236],[410,1240],[365,1253]],[[505,1270],[479,1284],[430,1281],[398,1294],[361,1306],[309,1316]],
 [[505,1273],[473,1293],[449,1313],[408,1328],[365,1346]],[[507,1273],[486,1311],[454,1330],[444,1351]],[[510,1267],[517,1295],[533,1322],[547,1355]],
 [[515,1270],[541,1254],[591,1238],[625,1244],[666,1248]],[[519,1272],[551,1280],[616,1286],[655,1309],[716,1322]],
 [[517,1273],[551,1294],[581,1301],[637,1320],[676,1347]],[[511,1270],[534,1301],[562,1334],[568,1367]],
 [[505,1272],[466,1278],[434,1262],[394,1276]],[[516,1272],[547,1281],[588,1293],[618,1315],[615,1345]],[[512,1274],[508,1317],[493,1348],[495,1375]]]
env.GardenDesign={S,boxes,corners,stars,trail,roots}
})(typeof window==='undefined'?module.exports:window)

;
/* Time Gardener – hourglass, articulated person, three individual landscapes, and a living bulb. */
(function(root){
'use strict'
const {S,boxes,corners,stars,trail,roots}=root.GardenDesign
const {sin,cos,exp,pow,abs,max,min,PI,sqrt,hypot,atan2,floor}=Math
const clamp=(x,l=0,h=1)=>max(l,min(x,h)),mix=(a,b,f)=>a+(b-a)*f
const ramp=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
const pulse=(x,p,w)=>exp(-(((x-p)/w)**2))
const tau=2*PI,cycle=(t,p)=>t*tau/p,fract=x=>x-floor(x)
const seed=i=>fract(6378.31*sin(i*12.4913+7.795))
const core='#fff0cd',light='#ffe2a1',amber='#f4b34d',honey='#eaaf39',bronze='#cc903e',mauve='#886382'
const colors=['#ed9a72','#a8bdeb','#ffd582']
const memo=new Map()
function path(d){
 if(typeof d!=='string')return d
 if(!memo.has(d))memo.set(d,new Path2D(S[d]||d))
 return memo.get(d)
}
function spline(points,q){
 let u=clamp(q)*(points.length-1),i=min(points.length-2,floor(u)),t=u-i
 const a=points[max(0,i-1)],b=points[i],c=points[i+1],d=points[min(points.length-1,i+2)]
 return b.map((v,j)=>.5*(2*v+(c[j]-a[j])*t+(2*a[j]-5*v+4*c[j]-d[j])*t*t+(-a[j]+3*v-3*c[j]+d[j])*t*t*t))
}
function arc(points,start,end,count=32){
 const p=new Path2D()
 for(let i=0;i<=count;i++)p.lineTo(...spline(points,mix(start,end,i/count)))
 return p
}
const worlds=[
 {id:'dusk',cy:875,tip:779,r:51,period:7,stage:1.30,start:1.63,hit:1.97,returnAt:4.78},
 {id:'night',cy:730,tip:641,r:49,period:8,stage:2.12,start:2.66,hit:3.04,returnAt:5.00},
 {id:'dawn',cy:588,tip:493,r:51,period:6,stage:3.24,start:3.83,hit:4.29,returnAt:5.21}
]
const neck=[[511,1265],[499,1223],[491,1178],[490,1138],[497,1081],[508,1039],[544,1011]]
const skyReturn=[[544,1011],[600,961],[621,877],[558,814],[567,759],[621,730],[685,671],[673,603],[621,586],[682,512],[756,454],[737,393],[654,350],[537,321],[464,306],[513,259],[513,164]]
function schedule(t){
 const prime=ramp(.58,1.32,t)*(1-ramp(4.32,5.39,t))
 const opening=1-.44*prime+.108*ramp(1.96,2.22,t)+.134*ramp(3.04,3.34,t)+.198*ramp(4.29,4.67,t)-.44*ramp(4.32,5.39,t)
 const hit=worlds.map(w=>pulse(t,w.hit+.064,.09))
 const dusk=ramp(1.3,1.67,t)*(1-ramp(1.99,2.49,t))
 const night=ramp(2.06,2.47,t)*(1-ramp(3.05,3.55,t))
 const dawn=ramp(3.22,3.80,t)*(1-ramp(4.42,5.44,t))
 const angle=.104*prime+.027*pulse(t,3.81,.24)+ramp(5.39,6.22,t)*.008*sin(cycle(t,5))
 return {prime,hit,dusk,night,dawn,opening,angle,ambient:ramp(5.23,5.93,t)}
}
function model(props={}){
 return {t:0,clock:0,pose:1,mx:-2000,my:-2000,flower:0,watch:0,book:0,at:[0,0,0],focus:-1,extra:[0,0,0],last:[-92,-92,-92],level:0,signal:-9,rootIndex:-1,turn:0,sky:0,fx:0,fy:0,...props}
}
function step(d,t,dt,on){
 d.t=t;d.schedule=schedule(t)
 const near=(x,y,w,h)=>on?1-ramp(.30,1,hypot((d.mx-x)/w,(d.my-y)/h)):0
 const follow=1-exp(-dt*10),f=(x,n)=>mix(x,n,follow)
 d.watch=f(d.watch,near(512,160,149,165))
 d.clock+=dt*(1+.18*d.watch)
 d.flower=f(d.flower,near(535,1029,195,156));d.book=f(d.book,near(512,1324,382,134))
 d.turn=f(d.turn,d.watch*clamp((d.mx-512)/72,-1,1))
 d.fx=f(d.fx,d.flower*clamp((d.mx-534)/105,-1,1));d.fy=f(d.fy,d.flower*clamp((d.my-1029)/91,-1,1))
 let focus=-1,best=.001
 worlds.forEach((w,i)=>{
   const inAir=t<w.start||t>w.returnAt
   const v=inAir?near(621,w.cy-11,72,77):0
   if(v>best){focus=i;best=v}
 })
 if(focus!==d.focus&&focus>=0)d.last[focus]=t
 d.focus=focus
 d.at.forEach((v,i)=>{d.at[i]=f(v,focus===i?min(1,best*1.35):0);d.extra[i]+=dt*d.at[i]})
 if(on&&d.book>.14&&d.my>1210){
   let index=0,dist=1e6
   roots.forEach((pts,i)=>{for(let j=1;j<pts.length;j++){
    let [x,y]=pts[j],k=hypot(d.mx-x,d.my-y)
    if(k<dist){dist=k;index=i}
   }})
   if(d.rootIndex!==index||t-d.signal>2.72){d.rootIndex=index;d.signal=t}
 }
}
function placement(d,i){
 const t=d.t,w=worlds[i],a=d.at[i],s=d.schedule,period=w.period
 const f=t>=w.returnAt?0:clamp((t-w.start)/(w.hit-w.start)),u=f*f,impact=t>=w.returnAt?0:ramp(w.hit,w.hit+.114,t)
 const again=ramp(w.returnAt,w.returnAt+.272,t)
 let appear=again>0?again:(t>=w.returnAt?0:1-impact)
 const x0=621+2.4*sin(cycle(t,period)+1.5*i)*ramp(.61,1.31,t)
 const y0=w.cy+3.8*cos(cycle(t,period*.72)+i*2)*ramp(.60,1.31,t)+(i===2?46*s.angle:0)
 const z=pulse(t,w.start-.042,.088)
 const x=mix(x0,548,f*(.34+.66*f))+sin(f*PI)*[4,19,-16][i]+(i===1?z*2.25*sin(t*80):0)
 const y=mix(y0,1004,u)
 const base=(1+.08*a)*(1-.68*u)
 const sx=base*(1-.11*z-.156*sin(f*PI)+1.8*impact)
 const sy=base*(1+.13*z+.24*sin(f*PI)-.85*impact)
 const scale=again>0?again:1
 const back=1-d.pose
 if(d.exiting&&d.falling===i&&impact<1)return {x,y,sx,sy,appear,f,again}
 if(d.exiting&&f===1&&appear<.05)return {x:621,y:w.cy,sx:back,sy:back,appear:back,f:0,again:0}
 return {x:mix(x,621,back),y:mix(y,w.cy,back),sx:mix(sx*scale,1,back),sy:mix(sy*scale,1,back),appear:mix(appear,1,back),f,again}
}
function prepare(img){
 let parts={}
 for(let [key,[x,y,w,h]] of Object.entries(boxes)){
  const c=document.createElement('canvas');c.width=w;c.height=h
  let g=c.getContext('2d');g.translate(-x,-y);g.clip(path(key))
  g.drawImage(key.startsWith('cloud')?img.stage:img.face,0,0)
  parts[key]={im:c,x,y}
 }
 return parts
}
const sprite=new Map()
function soft(color){
 if(sprite.has(color))return sprite.get(color)
 const c=document.createElement('canvas');c.height=c.width=164
 const k=c.getContext('2d'),grad=k.createRadialGradient(82,82,0,82,82,82)
 for(const [pos,alpha] of [[0,'ff'],[.12,'df'],[.28,'94'],[.50,'42'],[.78,'10'],[1,'00']])grad.addColorStop(pos,color+alpha)
 k.fillStyle=grad;k.fillRect(0,0,164,164);sprite.set(color,c);return c
}
class Theatre{
 constructor(g,img,parts){this.g=g;this.image=img;this.parts=parts||prepare(img)}
 with(d,draw){const g=this.g;g.save();g.clip(path(d));draw();g.restore()}
 move(x,y,angle,draw,dx=0,dy=0,sx=1,sy=1){
   const g=this.g;g.save();g.translate(x+dx,y+dy);g.rotate(angle);if(sx!==1||sy!==1)g.scale(sx,sy)
   g.translate(-x,-y);draw();g.restore()
 }
 layer(id,x=0,y=0,ang=0,dx=0,dy=0,sx=1,sy=1){
   const p=this.parts[id];this.move(x,y,ang,()=>this.g.drawImage(p.im,p.x,p.y),dx,dy,sx,sy)
 }
 mark(d,color,a,w=0,op='source-over'){
  if(a<.002)return
  const g=this.g;g.save();g.globalAlpha*=clamp(a);g.globalCompositeOperation=op
  if(w){g.lineWidth=w;g.strokeStyle=color;g.stroke(path(d))}else{g.fillStyle=color;g.fill(path(d))}g.restore()
 }
 glow(x,y,w,h,color,alpha,op='screen'){
  if(alpha<.002||w<.02||h<.02)return
  let g=this.g;g.save();g.globalCompositeOperation=op;g.globalAlpha*=clamp(alpha);g.drawImage(soft(color),x-w,y-h,2*w,2*h);g.restore()
 }
 oval(x,y,w,h,color,a,b=0,r=0){
  if(w<=0||h<=0||a<.002)return
  const p=new Path2D();p.ellipse(x,y,w,h,r,0,tau);this.mark(p,color,a,b)
 }
 flash(x,y,size,amt,col=core,ang=0){
  if(amt<.002)return
  this.glow(x,y,size*2.7,size*2.7,col,amt*.57)
  this.move(x,y,ang,()=>{const g=this.g;g.translate(x,y);g.scale(size,size);this.mark('M0 -1 Q.055 -.08 .83 0 Q.052 .076 0 1 Q-.062 .081 -.83 0 Q-.065 -.08 0 -1',col,amt)})
 }
 foil(x,y,w,h,amt,ang=0){
   if(amt<.004)return
   const g=this.g;g.save()
   let p=new Path2D();p.ellipse(x,y,w,h,ang,0,tau);g.clip(p)
   g.globalAlpha*=clamp(amt);g.globalCompositeOperation='screen'
   g.drawImage(this.image.gilt,0,0);g.restore()
 }
 render(d){
  if(!d.schedule)d.schedule=schedule(d.t)
  this.d=d;this.s=d.schedule;this.t=d.t;this.e=d.pose
  const g=this.g,e=d.pose
  g.save();g.setTransform(g.canvas.width/1024,0,0,g.canvas.height/1536,0,0)
  g.lineJoin='round';g.lineCap='round'
  g.drawImage(this.image.stage,0,0)
  g.save();g.beginPath();g.roundRect(14,12,996,1511,34);g.clip()
  this.sky();this.hourglass();this.book();this.gardener();this.bloom()
  for(let i=0;i<3;i++)this.world(i)
  this.returnLight();this.boundary()
  g.restore()
  const fade=d.exiting?1-ramp(0,.59,e):1-ramp(0,.77,e)
  if(fade>.001){g.globalAlpha=fade;g.drawImage(this.image.face,0,0)}
  g.restore()
 }
 guide(points,progress,length,width,amount,color=light){
   if(progress<0||progress>1+length||amount<.003)return
   const start=max(0,progress-length),end=min(1,progress)
   const p=arc(points,start,end)
   this.mark(p,color,amount*.23,width*3.2,'screen');this.mark(p,color,amount,width,'screen')
   this.flash(...spline(points,end),width*4.25,amount,color)
 }
 sky(){
  const {t,d,s,e,g}=this
  const flow=ramp(0,.69,t)*e
  for(let j=0;j<5;j++){
   const [x,y,w,h]=boxes['cloud'+j],f=cycle(t,12-j*.87)+j*1.56
   this.move(x+w*.71,y+h*.5,flow*.013*sin(f),()=>{
      this.layer('cloud'+j)
      this.with('cloud'+j,()=>{
        let a=x+w*fract(t/8+.23*j)
        this.glow(a,y+h/2,104,h*.54,mauve,flow*.29)
        this.foil(a,y+h/2,37,98,.31*flow,.36)
      })
   },flow*(3.5+j*.63)*cos(f),flow*1.95*sin(f*.83),1+.008*sin(f)*flow)
  }
  this.glow(641,824,419,416,colors[0],.16*s.dusk*e)
  this.glow(671,699,810,878,'#101136',.43*s.night*e,'source-over')
  this.glow(613,593,374,352,colors[2],.18*s.dawn*e)
  for(let i=0;i<stars.length;i++){
    const [x,y,r]=stars[i]
    this.flash(x,y,r,e*ramp(i*.021,i*.021+.34,t)*(.33+.24*sin(cycle(t,2.8+.13*i)+i)+.22*s.night))
  }
  const clock=s.ambient,slow=fract(t/9.67)
  this.passage=[0,0,0]
  for(let segment of [[[536,576],[581,565],[642,535],[675,516]],[[533,721],[582,734],[681,744],[707,747]],[[655,952],[614,966],[566,988]],[[535,867],[591,864],[631,862]]]){
    this.mark(arc(segment,0,1),amber,.49*flow,1.46,'screen')
    for(let k=0;k<13;k++){
      const [px,py]=spline(segment,k/13)
      this.oval(px,py+seed(k+5)*3,1.18,1.6,light,flow*(.59+.26*cos(k+slow*tau)))
    }
  }
  for(let j=0;j<32;j++){
    const f=fract(slow*(j%3===0?-1:1)+j*.034)
    const [x,y]=spline(trail,f)
    if(x<413&&y<486||x>398&&x<631&&y>913&&y<1104)continue
    const leader=j===2||j===17||j===27
    const strength=flow*(leader?.87:.36+.24*sin(t*2+j))*(.66+.34*clock)
    this.flash(x,y,leader?8.7:2.8+3.6*seed(j+6),strength,light)
    if(leader)worlds.forEach((w,i)=>{
       this.passage[i]=max(this.passage[i],1-ramp(29,93,hypot(x-621,y-w.cy)))
    })
  }
  this.guide(trail,.32+.228*ramp(2.04,2.64,t),.06,2.5,e*pulse(t,2.38,.24))
  this.guide(trail,.14+.277*ramp(3.12,3.75,t),.078,2.4,e*pulse(t,3.38,.23))
 }
 hourglass(){
   const {t,d,e,g}=this
   const elapsed=max(0,t-.07),n=floor(elapsed/15),u=elapsed-n*15
   const pct=ramp(0,.532,u)
   let angle=PI*(n+pct)+.047*sin(73*t)*exp(-12*t)
   if(d.exiting){
     angle=(angle-tau*Math.round(angle/tau))*e
   }
   const phase=clamp((u-.532)/14.468),flip=sin(pct*PI)
   const wheel=t*.022+d.turn*.18,shimmer=e*(.42+.31*d.watch+.26*pulse(t,.51,.22))
   this.glow(512,152,154,160,amber,.16*shimmer)
   for(let j=0;j<40;j++){
     const q=j*tau/40
     let x=512+cos(q+wheel)*177,y=165+sin(q+wheel)*142
     this.oval(x,y,1.42,2.83,light,shimmer*.83,0,q+wheel+PI/2)
     if(j%5===0)this.flash(x,y,6,shimmer*.88)
     const a=new Path2D()
     a.moveTo(512+102*cos(q),165+103*sin(q));a.lineTo(512+175*cos(q),165+142*sin(q))
     this.mark(a,core,.76*pulse(t,.062+.45*j/40,.14)+.31*d.watch,1.63,'screen')
   }
   this.move(512,157,angle,()=>{
     this.layer('glass')
     const down=cos(angle)
     let top=n%2?1:0
     const fill=(n===0?.74:.90)*(1-phase)+.10*phase
     let level=0
     for(let i=0;i<2;i++){
       const bulb=i===0?'topBulb':'baseBulb'
       this.with(bulb,()=>{
          g.save();g.translate(512,157);g.rotate(-angle)
          const glass=g.createLinearGradient(-55,-75,58,89)
          glass.addColorStop(0,'#392533');glass.addColorStop(.41,'#8b5941');glass.addColorStop(.63,'#503443');glass.addColorStop(1,'#c98547')
          g.fillStyle=glass;g.fillRect(-113,-113,226,226)
          this.glow(-25,36,61,51,amber,.28)
          // Sort vertical projections of a sampled lobe. The free surface stays horizontal as the frame turns.
          let mass=i===top?1-fill:fill
          if(n===0&&u<.532)mass=i===top?mix(.58,.26,ramp(0,.46,pct)):mix(.26,.74,ramp(0,.46,pct))
          const f=d.exiting?mix(i===0?.58:.26,mass,e):mass
          let ys=[]
          for(let k=0;k<25;k++){
            const h=2+3.05*k,w=47*min(1,pow(h/52,1.22))*(1-.13*ramp(65,79,h))
            for(let z=-w;z<=w;z+=5)ys.push(z*sin(angle)+(i?1:-1)*h*cos(angle))
          }
          ys.sort((a,b)=>a-b)
          let surface=ys[min(ys.length-1,floor(ys.length*(1-f)))]
          const lower=(i?1:-1)*down>0
          if(lower)level=surface
          let shape=new Path2D();shape.moveTo(-106,surface+3)
          for(let x=-100;x<=100;x+=4)shape.lineTo(x,surface+(lower?min(9,abs(x)*.26):1.7*sin(x*.072+d.clock*.33)))
          shape.lineTo(106,123);shape.lineTo(-106,123);shape.closePath()
          this.mark(shape,'#ea9a33',1)
          this.mark(shape,'#ffde81',1,2.1)
          this.with(shape,()=>{
            this.glow(0,surface,74,43,amber,.76)
            for(let j=0;j<82;j++){
              const x=seed(j+23)*94-47,y=surface+seed(j+101)*48
              this.oval(x,y,.5+seed(j)*.76,.83,j%4?light:'#ab542a',.68)
            }
          })
          if(lower&&abs(down)>.66){
            const end=surface+3
            const line=new Path2D();line.moveTo(0,0);line.lineTo(0,end)
            this.mark(line,core,.6,1.45)
            const amount=14+floor(12*d.watch)
            for(let j=0;j<amount;j++){
              let a=fract(d.clock*(1.76+.25*seed(j+81))+seed(123+j)),x=2*seed(j+17)-1
              this.oval(x,(.34*a+.66*a*a)*end,1,1.68,core,.9)
              if(j%4===0)this.oval((j%8?1:-1)*a*10,surface-18*a*(1-a),.91,1.3,light,1-a)
            }
          }
          g.restore()
          const x=489+14*sin(cycle(t,5.73))
          this.glow(x,i?212:103,12,43,core,.54)
          this.mark('M483 77 Q476 102 489 118 M483 225 Q478 200 500 178',core,.73,4)
       })
     }
     this.glow(513,157,17,22,light,.47+flip*.37)
     this.foil(512+60*cos(t*.85),160,17,127,.41+.28*d.watch,.1)
   })
 }

 gardener(){
   const {d,s,t,g,e}=this
   const a=ramp(.53,1.33,t)*e,f=cycle(t,7.06),breath=sin(cycle(t,4.8))*a
   this.layer('shoulder',187,597,.004*breath,0,-1.45*breath,1,1+.006*breath)
   this.layer('sleeve',231,678,.008*sin(f)*a,1.42*cos(f)*a,0,1+.006*cos(f)*a)
   const goldPath=[[56,520],[111,489],[169,510],[207,567],[247,632],[233,720],[205,814],[184,898],[136,972]]
   const q=(t-.55)/.97
   this.guide(goldPath,q,.173,2.42,.77*e)
   const [hx,hy]=spline(goldPath,fract((t-.53)/10))
   this.with('robe',()=>this.foil(hx,hy,59,79,a*(.21+.22*sin(f))))
   this.move(221,465,.045*s.prime*e+.004*breath,()=>{
     this.layer('head')
     for(let j=0;j<3;j++){
      const w=cycle(t,6.2+j*1.13)-j*.71
      this.layer('locks'+j,[212,288,337][j],[411,296,332][j],a*.017*sin(w),-a*(1.9+1.8*sin(w)),a*1.66*cos(w))
     }
     const blinkTime=floor(t/14)
     const blink=pulse(t-14*blinkTime,6.1+1.8*seed(blinkTime+32),.087)
                +pulse(t-14*blinkTime,12.98+.74*seed(blinkTime+35),.099)
     if(blink>.002)this.with('eye',()=>{
       this.oval(350,402,16,7*blink,'#e5944d',.88*blink,0,.66)
       this.mark('M334 395 Q344 412 357 416','#3a1916',.88*blink,1.99)
     })
     this.glow(354,427,88,86,colors[2],.34*e*s.dawn)
   })
   this.move(415,476,s.angle*e,()=>{
      this.layer('pour')
      this.layer('fingers',411,474,.0038*e*sin(cycle(t,5)))
      this.with('handle',()=>{
        const b=424+209*fract((t-.61)/1.54)
        this.foil(b,480,29,145,e*(.35+.33*pulse(t,1.16,.54)),.49)
        this.glow(b,494,64,122,amber,e*(.22+.16*s.dawn))
      })
      this.glow(518,445,87,63,colors[2],s.dawn*.47*e)
      this.glow(600,480,95,66,colors[2],s.dawn*.45*e)
   })
 }
 world(i){
   const {d,s,t,e,g}=this,w=worlds[i],c=colors[i],cy=w.cy
   let {x,y,sx,sy,appear,f,again}=placement(d,i)
   const more=d.at[i],other=Math.max(...d.at)-more
   const scene=ramp(w.stage,w.start+.025,t)*(1-ramp(w.hit,w.hit+.07,t))
   const phase=cycle(t+d.extra[i]*.83,w.period)+i*1.41
   const air=sin(f*PI)
   if(f>.025&&f<1&&i===2){
    for(let j=1;j<=12;j++){
      const q=j/13
      this.flash(x+sin(31*j)*9,y-sy*92-q*57,2+3*seed(j),e*air*(1-q)*.94,light)
    }
   }
   if(appear<.005||sx<.006||sy<.006)return
   g.save();g.globalAlpha*=clamp(appear)
   this.glow(x,y,94*sx,88*sy,c,e*(.37+.29*scene+.39*more))
   this.move(621,cy,0,()=>{
     for(let k=0;k<60;k++){
       const a=k*tau/60+PI/60
       const dx=cos(a),dy=sin(a),len=57+23*(k%3===1?1:.62)+7*sin(phase)+6*more
       if(dy<-.83&&i>0)continue
       let p=new Path2D();p.moveTo(621+dx*43,cy+dy*45);p.lineTo(621+dx*len,cy+dy*len)
       this.mark(p,c,e*(.28+.19*scene+.16*more+.09*cos(k+phase)),k%3?1.02:1.5,'screen')
     }
     this.layer(w.id)
     this.with(w.id,()=>{
       const drift=sin(phase)*(1+1.38*more)+2.2*air
       if(i===2){
         const rise=clamp(scene+.88*more+s.ambient*(.41+.34*sin(phase)))
         const sunY=597-15.88*rise,off=1.6*drift
         this.with('dawnSky',()=>{
           const gradient=g.createLinearGradient(0,526,0,612)
           gradient.addColorStop(0,'#bd614d');gradient.addColorStop(.72,'#f9a547');gradient.addColorStop(1,'#ffd279')
           this.mark('dawnSky',gradient,1)
           for(let j=0;j<19;j++){
             const a=PI+PI*j/18
             let p=new Path2D()
             p.moveTo(621+off,sunY);p.lineTo(621+off+(51+39*rise)*cos(a),sunY+(50+41*rise)*sin(a))
             this.mark(p,light,.66+.3*rise,1.06+.46*rise)
           }
           this.glow(621+off,sunY,37,42,light,.7+rise*.37)
           this.oval(621+off,sunY,14.4,14.4,'#ffdf84',1)
           this.oval(621+off,sunY,14.4,14.4,core,.95,1.29)
         })
         for(const sign of [-1,1]){
           g.save();g.beginPath();g.rect(sign<0?574:621,585,47,56);g.clip()
           this.layer('sunCloud',621,604,.024*sin(phase+sign),sign*rise*4+drift*.42,1.83*rise)
           g.restore()
         }
         this.glow(621,589,48,62,colors[2],rise*.34)
       }else if(i===1){
         this.glow(618+drift*3,724,51,64,'#556bac',.28+.21*more)
         this.layer('mist',621,767,0,drift*1.35,1.21*cos(phase),1.015)
         for(let j=0;j<15;j++){
           const x=591+seed(j+63)*61,y=678+seed(j+5)*60
           this.flash(x+drift*.62,y,1.2+seed(j)*2.3,e*(.5+.46*sin(phase*3+j*.91)),j%2?light:core)
         }
         this.flash(622,706,12,.55+.37*sin(phase*2.92)+.3*more,core)
         const shooting=t-d.last[1],meteor=shooting<1?shooting/.71:scene?(t-2.16)/.49:(fract((t-5.8)/8)*8-.7)/.74
         this.guide([[642,677],[628,696],[611,710],[588,727]],meteor,.38,1.57,.99,core)
       }else{
         const sink=clamp(scene+more+s.ambient*(.35+.29*sin(phase)))
         const yy=854+22*sink
         this.with('duskSky',()=>{
            this.glow(632,852,56,62,'#e98559',.42+.28*scene)
            this.mark('duskSky','#5a325e',.12+.29*sink)
            this.glow(615,yy,25,26,'#ff954f',.7)
            this.oval(615+drift*.43,yy,8.3,8.3,'#ffcf77',.99)
            this.oval(615+drift*.43,yy,7.4,7.4,core,.44)
            this.oval(643+drift*3,851,19,2.21,'#f3b08e',.56,0,-.15)
            this.oval(592+drift*4,862,19,2.18,'#f0a381',.6,0,-.12)
            this.mark('M578 881 L604 869 L623 875 L640 865 L665 882 L666 917 L577 912Z','#98586e',.45+.33*sink)
         })
         this.layer('ridge',621,890,0,-drift*.52,.77*cos(phase))
       }
       this.mark(w.id,'#1a1327',.115*other)
       const px=more*clamp((d.mx-x)/46,-1,1)
       this.oval(604+24*px,cy-21,3.2,11.2,core,e*(.29+.23*more),.61,.36-.64*px)
       this.glow(606+26*px,cy-18,14,26,core,.19+.19*more)
     })
     this.mark(w.id,light,.88,2.87)
     this.mark(w.id,c,e*(.15+.54*more+.38*scene+.21*sin(phase)+.51*this.passage[i]*(1-f)),4.41,'screen')
   },x-621,y-cy,sx,sy)
   g.restore()
 }

 book(){
   const {t,d,s,e,g}=this
   const wind=e*(s.hit[1]*.011+s.hit[2]*.009+.0029*sin(cycle(t,7)))
   this.layer('pagesL',512,1353,.5*wind,0,0,1,1+wind)
   this.layer('pagesR',512,1353,-.51*wind,0,0,1,1+.81*wind)
   const stamp=t-d.signal
   this.with('paper',()=>{
     const glow=.20*ramp(4.3,4.78,t)+.23*pulse(t,4.67,.29)
     this.mark('paper','#371329',.21*e*(1-ramp(4.19,4.63,t)))
     this.glow(511,1297,311,148,light,e*glow)
     if(d.book>.01)this.glow(d.mx,d.my,129,68,light,.58*d.book*e)
     for(let j=0;j<roots.length;j++){
       const idx=[0,5,2,7,1,6,4,8,3,9,10,11].indexOf(j)
       const group=idx<3?0:idx<7?1:2
       const start=worlds[group].hit+.135+(idx%3)*.036
       const q=ramp(start,start+.365,t)
       const a=roots[j],p=arc(a,0,1)
       this.mark(p,'#ffe0a3',.58*e*(1-q),4)
       if(q>0){
         this.mark(arc(a,0,q),bronze,.79*e,2.3)
         this.mark(arc(a,0,q),light,.88*pulse(t,start+.22,.25)*e,3.49,'screen')
         this.guide(a,(t-start)/.41,.34,2.41,e*.93,core)
       }
       if(d.level>=2&&j%2===0){
         const [x,y]=a[2],sign=x>512?1:-1
         this.mark(arc([[x,y],[x+9*sign,y+11],[x+28*sign,y+14],[x+41*sign,y+20]],0,1),bronze,.82*e,1.87)
       }
       if(t>5.5)this.guide(a,fract((t-5.5)/9.5+j/12)*5.5,.26,2.08,e*.89,core)
       if(d.rootIndex===j&&stamp<1.2){
         this.mark(p,bronze,e*pulse(stamp,.29,.22),3)
         this.guide([...a].reverse(),stamp/.57,.41,3,e,core)
       }
       if(t>4.43&&t<4.88&&j%2===0)this.guide([...a].reverse(),(t-4.44)/.28,.49,2.7,.94*e)
     }
   })
   this.with('book',()=>{
     const a=fract(t/8.9)
     this.glow(157+690*a,1399+19*cos(7*a),72,27,light,e*.42)
   })
 }
 bloom(){
   const {t,d,s,e,g}=this,f=cycle(t,6.63)
   const last=s.hit.reduce((a,b)=>a+b,0),open=s.opening
   const sway=e*(3.15*sin(f)+d.fx*13)
   const joy=e*(.69*d.flower+.63*pulse(t-d.signal,.96,.23)+.71*pulse(t,4.51,.21))
   const shift=e*(last*8.6+d.fy*5-.97*sin(f))
   this.glow(519,1022,175,162,amber,.18*(1-open)*e)
   const a=ramp(3.04,3.46,t),b=ramp(4.28,4.83,t)
   this.layer('leafL',506,1255,e*(.027*cos(f)-.061*(1-b)),0,0,1+.033*b)
   this.layer('leafR',514,1255,e*(.019*cos(f+.68)+.064*(1-b)),0,0,1+.026*b)
   this.layer('slim',505,1258,e*(.018*sin(f+.13)+.017*b))
   this.layer('green',511,1258,e*(.011*sin(f+.4)-.021*b))
   const stem='M511 1264 Q472 1178 501 1073 Q508 1044 512 1033'
   this.mark(stem,'#59380e',e,10);this.mark(stem,'#d8992d',e,6)
   this.mark(stem,'#ffdf65',e*.61,1.92)
   for(const w of worlds)this.guide([...neck].reverse(),(t-w.hit)/.21,.38,3.62,.91*e,light)
   this.guide(neck,(t-4.55)/.22,.42,4,e,light)
   const stamp=t-d.signal
   if(stamp>=0&&stamp<1.37)this.guide(neck,(stamp-.48)/.43,.36,3.77,e,light)
   this.move(508,1066,.011*sin(f)*e,()=>{
     this.glow(524,1025,148,126,honey,.28*e+.28*joy)
     for(let j=0;j<6;j++){
       const theta=(j-2)*PI/3
       const timing=schedule(max(0,t-.024*j))
       const h=mix(1,timing.opening,e),width=1-.27*(1-h)
       const flex=(.019*sin(f+j*.64)+.024*d.flower*cos(theta))*e
       const x=518,y=1032
       this.move(x,y,theta,()=>{
         this.move(x,y,flex,()=>{
           this.move(x,y,-theta,()=>{
              this.layer('petal'+j)
              this.mark('petal'+j,core,(.61*pulse(t,3.28,.35)+.31*joy+.31*pulse(t,4.53,.28))*e,2.1,'screen')
           })
         },0,0,h,width)
       })
     }
     this.layer('trumpet',514,1032,.027*sin(f*.76)*e,0,0,.69+.31*open,.72+.28*open)
     this.glow(543,1011,69,63,honey,joy+.17*e*(1+cos(cycle(t,3.6))))
     this.flash(544,1012,12,joy*.76)
     const dew=fract((t-5.9)/8.3)
     if(t>5.9&&dew<.33){
       let q=dew/.33
       this.oval(576+q*58,1020+9*sin(q*4),3.3,3.8,core,.93*sin(PI*q)*e)
     }
   },sway,shift)
   for(let i=0;i<3;i++){
     let w=worlds[i],age=t-w.hit
     if(age<0||age>.56)continue
     let q=age/.56
     this.glow(545,1013,91,67,colors[i],e*(1-q))
     this.oval(544+sway,1015+shift,21+q*99,8+q*44,colors[i],.92*e*(1-q),3.1)
   }
   for(let j=0;j<11;j++){
      const u=fract(t/(2.11+seed(j+4))+.15*j),x=542+u*(seed(j)-.5)*127+7*sin(7*u+j)
      this.flash(x,1014-107*u,2.6+seed(j+5)*2.9,e*sin(PI*u)*clamp(.92*joy+(j<3?.63:.03)+.7*pulse(t,4.82,.41)),light)
   }
   const size=1+.063*b,grade=d.level
   this.branch(grade,size,e*(.022*sin(f*.85)-.10*a-.055*b))
 }
 branch(grade,size,ang){
   const f=cycle(this.t,6.63),e=this.e
   this.move(619,1111,ang,()=>{
     if(grade<3)this.layer('bud',618,1107,0,0,0,size,size)
     else{
       const stalk='M616 1112 Q651 1079 681 1050'
       this.mark(stalk,'#44331c',1,12);this.mark(stalk,'#948137',1,9)
       this.mark(stalk,light,.79,2)
     }
     if(grade>=1){
       if(grade<3)this.mark('bud',light,.87*e,2.47,'screen')
       this.glow(644,1078,47,42,honey,.19+.093*cos(f))
     }
     if(grade>=2){
       const scale=grade>2?.435:.29
       this.move(518,1034,-.43,()=>{
         for(let j=0;j<6;j++)this.layer('petal'+j,514,1035,(.022*sin(f+j)+.015*cos(f*2))*e,0,0,grade===2?.66:1,grade===2?.68:1)
         this.layer('trumpet',517,1030,0,0,0,.96,.96)
       },grade===2?140:165,grade===2?32:15,scale,scale)
     }
   })
 }
 history(level){
   this.e=1;this.t=0;this.d={level}
   const g=this.g;g.save()
   if(level>=3){
    g.beginPath();g.ellipse(647,1075,46,47,0,0,tau);g.clip()
    g.drawImage(this.image.stage,0,0)
   }
   g.restore()
   this.branch(level,1,-.1)
   if(level>=2)for(let j=0;j<roots.length;j+=2){
     const [x,y]=roots[j][2],sign=x>512?1:-1
     this.mark(arc([[x,y],[x+9*sign,y+11],[x+28*sign,y+14],[x+41*sign,y+20]],0,1),bronze,.86,1.87)
   }
   if(level>=4)this.newBuds()
 }
 newBuds(){
   const {d,t,e}=this
   for(let j=0;j<min(6,d.level-2);j++){
     const [x,y,a]=[[74,248,-2.1],[953,1024,.77],[138,1488,1.14],[869,151,-.84],[899,1483,-1.2],[91,1043,-.23]][j]
     this.move(619,1110,a,()=>this.layer('bud'),x-619,y-1110,.47,.47)
     this.flash(x,y-11,10,e*(.49+.46*cos(cycle(t,4.6)+j)),core)
   }
 }
 returnLight(){
    const {t,s,e}=this
    if(t<4.62||t>5.81)return
    const phase=(t-4.62)/.94
    this.guide(skyReturn,phase,.091,2.65,e*.92,light)
    for(let w of worlds)this.glow(621,w.cy,78,73,light,e*.64*pulse(t,w.returnAt+.08,.134))
    this.glow(512,163,79,83,light,e*.7*pulse(t,5.51,.14))
 }
 boundary(){
   const {t,d,e,g}=this
   for(const [j,[x,y,r]] of corners.entries()){
    const f=sin(cycle(t,5.37+j*.87)+j*.7)
    const p=new Path2D();p.ellipse(x,y,r*.86,r*.83,0,0,tau)
    this.move(x+(j%2?34:-34),y,.017*e*f,()=>this.with(p,()=>g.drawImage(this.image.face,x-r,y-r,r*2,r*2,x-r,y-r,r*2,r*2)),0,0,1+.024*e*f,1+.019*e*f)
    this.glow(x,y,52,43,honey,.18*e*(.6+.4*f))
   }
   for(const sign of [1,-1]){
    const p=new Path2D('M512 7 H59 Q9 7 10 55 V1477 Q9 1528 55 1528 H512')
    g.save();if(sign<0){g.translate(1024,0);g.scale(-1,1)}
    g.setLineDash([2430,2600]);g.lineDashOffset=2430*(1-ramp(0,.66,t))
    this.mark(p,light,.58*e*(1-ramp(.73,1.3,t)),4.5,'screen')
    g.setLineDash([132,2670]);g.lineDashOffset=142-2680*fract(t/12+.46*(sign<0))
    this.mark(p,core,e*.58,3.8,'screen')
    g.restore()
   }
   if(d.level>=4)this.newBuds()
 }
}
root.GardenEngine={Theatre,model,step,prepare,schedule,placement,ramp,worlds}
})(typeof window==='undefined'?module.exports:window)

;
(function(){
'use strict'
const {Theatre,step,model,ramp,prepare,worlds}=window.GardenEngine
const own=document.currentScript,one=!!document.getElementById('garden-single')
const outside=one&&window.parent!==window
const stageId='day-02-spacing-effect',folder='闪卡/Day 02 间隔效应/',art=folder+'原画.png',viewer=folder+'间隔效应.html'
const selector=one?'#garden-stage':'.tile[data-id="'+stageId+'"][data-action=read]'
const media=matchMedia('(prefers-reduced-motion: reduce)')
const embedded=one?JSON.parse(document.getElementById('cards').textContent)[0].images:null
const file=name=>one?embedded[name]:new URL('配图/'+name+'.webp',own.src).href
let current=null,pending=null,ready=null,grade=0,off=false
const disabled=()=>document.hidden||document.body.classList.contains('static')||media.matches||off
const load=src=>{const im=new Image();im.src=src;return im.decode().then(()=>im)}
function ensure(img){
 if(ready)return ready
 ready=Promise.all([img.decode(),load(file('stage')),load(file('gold'))]).then(([,stage,gilt])=>{
   const images={face:img,stage,gilt}
   return {images,parts:prepare(images)}
 }).catch(e=>{ready=null;throw e})
 return ready
}
function decorate(n){
 grade=Math.max(0,Math.min(5,Math.floor(n)||0))
 if(current)current.data.level=grade
 if(grade){
   document.body.style.setProperty('--garden-history','url("'+file('growth'+grade)+'")')
   document.body.classList.add('garden-grown')
 }else{document.body.classList.remove('garden-grown');document.body.style.removeProperty('--garden-history')}
}
function locate(el,ev){
 const b=el.getBoundingClientRect()
 return !ev?[-900,-900]:[(ev.clientX-b.left)/b.width*1024,(ev.clientY-b.top)/b.height*1536]
}
function stop(s){
 cancelAnimationFrame(s.id);s.panel.remove()
 if(current===s){
   s.el.classList.remove('garden-moving','garden-up')
   s.el.style.removeProperty('--gx');s.el.style.removeProperty('--gy')
   current=null
 }
}
function leave(el){
 if(pending?.el===el){clearTimeout(pending.timer);pending=null}
 const s=current
 if(!s||el!==s.el||s.leaving)return
 s.leaving=true;s.el.classList.remove('garden-up')
 const d=s.data
 d.exiting=true;d.falling=-1
 s.until=0;s.hold=0
 for(const [i,w] of worlds.entries()){
   if(d.t>w.start&&d.t<w.hit+.114){
     d.falling=i;s.until=w.hit+.116
     s.hold=Math.min(.68,Math.max(0,(w.hit+.035-d.t)/.74))
   }
 }
 s.end=performance.now();s.stopAt=s.until||d.t;s.was=d.pose
}
function draw(s,now){
 if(current!==s||!s.el.isConnected||disabled())return stop(s)
 const d=s.data,elapsed=(now-s.start)*.001
 if(s.leaving&&now-s.end>=740)return stop(s)
 if(now-s.last<((elapsed>5.7&&!s.leaving)?28:14)&&now>s.start){s.id=requestAnimationFrame(v=>draw(s,v));return}
 const dt=Math.min(.09,Math.max(0,(now-s.last)*.001));s.last=now
 const q=s.leaving?(now-s.end)/740:0
 d.pose=s.leaving?s.was*(1-ramp(s.hold,1,q)):s.base+(1-s.base)*ramp(0,.205,(now-s.begin)*.001)
 const t=s.leaving?Math.min(s.stopAt,elapsed):elapsed
 step(d,t,dt,!s.leaving)
 const k=1-Math.exp(-dt*11),a=s.leaving||d.mx<0?0:1
 s.rx+=k*(a*(1-d.my/768)*2.41-s.rx)
 s.ry+=k*(a*(d.mx/512-1)*2.74-s.ry)
 const rx=s.rx.toFixed(2),ry=s.ry.toFixed(2)
 if(rx!==s.tx||ry!==s.ty){
   s.el.style.setProperty('--gx',rx+'deg');s.el.style.setProperty('--gy',ry+'deg')
   s.tx=rx;s.ty=ry
 }
 if(s.resize){
   const w=s.el.clientWidth
   s.panel.width=Math.min(1024,Math.max(376,Math.round(w*Math.max(devicePixelRatio,w>460?1.33:1.59)/2)*2))
   s.panel.height=s.panel.width*1.5;s.resize=false
 }
 s.scene.render(d)
 s.id=requestAnimationFrame(v=>draw(s,v))
}
function attempt(el,ev){
 if(!el||disabled())return
 const face=el.querySelector('img.picture')
 if(!face||(!one&&face.getAttribute('src')!==art))return
 let [mx,my]=locate(el,ev)
 if(current?.el===el){
   const s=current
   if(s.leaving){
    s.leaving=false;s.data.exiting=false;s.data.falling=-1;s.begin=performance.now()
    s.base=s.data.pose;s.start=s.begin-1000*s.data.t
    el.classList.add('garden-up')
   }
   s.data.mx=mx;s.data.my=my
   return
 }
 if(pending?.el===el){pending.mx=mx;pending.my=my;return}
 if(pending)clearTimeout(pending.timer)
 const ticket=pending={el,mx,my}
 const prepared=ensure(face)
 ticket.timer=setTimeout(async()=>{
   try{
     const {images,parts}=await prepared
     if(pending!==ticket||!el.isConnected||disabled())return
     if(current)stop(current)
     const panel=document.createElement('canvas');panel.className='garden-frame';panel.setAttribute('aria-hidden','true')
     const g=panel.getContext('2d',{alpha:false,willReadFrequently:true})
     const data=model({mx:ticket.mx,my:ticket.my,level:grade,pose:0})
     const now=performance.now()
     const s=current={el,panel,data,scene:new Theatre(g,images,parts),start:now,last:now,begin:now,rx:0,ry:0,base:0,resize:true}
     el.classList.add('garden-moving','garden-up')
     el.querySelector('.face').append(panel)
     draw(s,now)
   }catch(error){if(current?.el===el)stop(current);console.warn('时光园丁保留原画',error)}
   finally{if(pending===ticket)pending=null}
 },150)
 prepared.catch(()=>{})
}
function hover(e){
 if(e.pointerType==='touch'||!e.isPrimary)return
 const el=e.target.closest?.(selector)
 if(el)attempt(el,e)
}
function clear(){
 if(pending){clearTimeout(pending.timer);pending=null}
 if(current)stop(current)
}
document.addEventListener('pointerover',hover,{passive:true})
document.addEventListener('pointermove',hover,{passive:true})
document.addEventListener('pointerout',e=>{
 const el=e.target.closest?.(selector)
 if(el&&!el.contains(e.relatedTarget))leave(el)
})
document.addEventListener('focusin',e=>{if(e.target.matches?.(selector+':focus-visible'))attempt(e.target)})
document.addEventListener('focusout',e=>leave(e.target))
window.addEventListener('resize',()=>{if(current)current.resize=true})
window.addEventListener('pagehide',clear)
document.addEventListener('visibilitychange',clear)
media.addEventListener('change',clear)
if(one){
 const el=document.getElementById('garden-stage')
 const pic=el.querySelector('img')
 pic.src=embedded.face
 ensure(pic).then(()=>el.dataset.ready='yes').catch(console.warn)
 el.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'){el.setPointerCapture(e.pointerId);attempt(el,e)}})
 el.addEventListener('pointermove',e=>{if(e.pointerType==='touch'&&e.buttons)attempt(el,e)})
 for(const name of ['pointerup','pointercancel'])el.addEventListener(name,e=>{if(e.pointerType==='touch')leave(el)})
 if(outside){
   window.addEventListener('message',e=>{
     if(e.source!==window.parent||e.data?.kind!=='time-garden:status')return
     decorate(e.data.level);off=e.data.off===true
     if(off)clear()
   })
   window.parent.postMessage({kind:'time-garden:ready'},'*')
 }
 return
}
// Progress is controlled exclusively by a completed learning session in the reader.
const today=()=>{
 let d=new Date()
 return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
function clean(data){
 const list=Array.isArray(data)?data:[]
 return [...new Set(list.filter(x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x+'T00:00:00Z').toISOString().slice(0,10)===x))].sort()
}
function update(){
 const log=clean(prefs.gardenDays)
 decorate(Math.max(0,log.length-1))
 const frame=document.querySelector('iframe.native-card[src="'+viewer+'"]')
 if(frame)frame.contentWindow.postMessage({kind:'time-garden:status',level:grade,off:!prefs.motion},'*')
}
window.addEventListener('message',e=>{
 if(e.data?.kind!=='time-garden:ready')return
 const frame=document.querySelector('iframe.native-card[src="'+viewer+'"]')
 if(frame&&e.source===frame.contentWindow)update()
})
function notes(page,c,tab){
 if(c.id!==stageId||tab!=='text')return
 let panel=page.querySelector('.garden-log')
 if(!panel){panel=document.createElement('section');panel.className='garden-log';page.append(panel)}
 const log=clean(prefs.gardenDays),last=log.at(-1),done=!!last&&last>=today()
 const total=Math.max(0,log.length-1)
 let info=log.length?'上次学习于 '+last.replaceAll('-','.')+'　·　已复习 '+total+' 次':'完成初学后，换一天再来复习。'
 panel.dataset.day=today()
 let label=done?'今日已记录':log.length?'完成本次复习':'完成首次学习'
 panel.innerHTML='<div><h3>学习记录</h3><span role="status">'+info+'</span></div><button type="button" class="secondary" '+(done?'disabled':'')+'>'+label+'</button><small>仅在完成学习后记录，每个自然日记一次。花苞记录你回来的次数，不能衡量掌握程度。</small>'
 panel.querySelector('button').onclick=async ev=>{
   const btn=ev.currentTarget,stamp=today(),old=clean(prefs.gardenDays)
   if(old.length&&old.at(-1)>=stamp){notes(page,c,tab);return}
   btn.disabled=true
   const dates=[...old,stamp]
   try{
      await save({state:{...prefs,gardenDays:dates}})
      prefs.gardenDays=dates;update()
      if(page.isConnected&&currentId===stageId&&panel.isConnected)notes(page,c,tab)
      toast(old.length?'已记录本次复习':'已记下首次学习')
   }catch(error){btn.disabled=false;toast('未保存学习记录。'+error.message)}
 }
}
window.GardenReview={clean,update,notes}
function refreshDate(){
 if(document.hidden)return
 const p=document.querySelector('#reader .reading')
 if(p&&currentId===stageId&&panel==='text'&&p.querySelector('.garden-log')?.dataset.day!==today())notes(p,card(currentId),panel)
}
document.addEventListener('visibilitychange',refreshDate)
window.addEventListener('focus',refreshDate)
setInterval(refreshDate,60000)
})()
