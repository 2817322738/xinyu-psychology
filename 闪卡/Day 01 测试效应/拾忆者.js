/* 1024 x 1536 master registration. The elbow, carpus, fingers and star are linked in scene.js. */
(function(root){
const shape={
 hair:'M225 325 C217 292 246 258 288 261 C328 267 338 210 396 237 Q431 232 442 254 Q469 246 471 280 Q506 298 489 328 L476 353 L413 425 Q396 445 465 505 Q463 533 471 551 Q420 581 467 576 Q476 611 445 616 Q477 638 461 684 Q477 716 448 751 L346 679 L194 862 C173 847 163 881 159 904 Q108 962 54 1046 L15 1069 L16 1036 Q67 954 53 931 C17 930 20 869 74 853 Q49 841 52 816 Q0 839 23 782 Q33 752 105 749 Q150 710 65 731 C-4 738 3 641 56 638 Q0 654 42 601 Q50 580 83 581 Q58 554 67 531 Q30 529 28 506 Q24 472 54 471 Q80 431 131 457 Q116 427 147 404 Q101 369 162 353 Q173 303 225 325Z',
 face:'M220 326 C216 289 243 254 294 259 C321 263 338 211 395 237 Q431 233 442 253 Q471 246 471 280 Q498 295 494 317 L490 330 Q502 337 517 340 C536 347 510 361 519 371 Q528 373 525 386 Q538 386 531 404 C552 429 535 439 518 445 Q475 458 455 491 L426 514 Q403 549 375 512 L344 463 L280 440 L197 430 L167 362Z',
 neck:'M365 437 L401 414 L439 445 L482 464 C453 493 463 548 400 599 L428 707 L353 674 L283 555 Q355 556 390 504Z',
 gown:'M294 552 Q387 548 418 689 L439 715 L465 792 Q407 810 304 952 L295 1006 C401 993 496 957 513 1072 L511 1199 Q535 1329 526 1358 Q596 1362 636 1424 Q711 1365 806 1435 L814 1460 L735 1483 L729 1515 L512 1527 L394 1520 L299 1504 L172 1496 L103 1431 L43 1333 L18 1342 L16 1110 Q12 989 148 900 L183 850 L195 836 L210 730 Q195 627 294 552Z',
 upper:'M274 719 C304 673 381 627 415 690 L481 783 Q528 791 538 832 Q524 897 493 884 C422 866 304 758 274 719Z',
 forearm:'M465 806 C474 772 494 755 520 697 C551 636 577 574 597 515 L606 497 L623 479 Q653 481 652 513 C630 534 626 612 608 678 Q585 766 557 810 L524 873 Q514 893 487 882 L449 861 Q465 837 465 806Z',
 palm:'M604 520 L601 508 Q621 481 637 417 Q639 405 652 402 Q677 395 695 387 L713 400 L734 404 L747 401 L754 402 L747 415 L736 418 L729 426 L726 444 L723 452 L714 453 L711 462 Q701 461 701 451 L697 458 C687 484 678 496 650 513 L638 524Z',
 index:'M637 423 Q637 407 650 402 L692 374 Q698 370 711 375 L741 387 L756 397 Q757 403 747 406 Q737 409 724 402 L704 393 L675 410 L645 428Z',
 thumb:'M705 404 L728 388 L751 398 Q767 405 757 412 L741 419 L722 435 L714 437Z',
 fingertip:'M661 441 Q668 422 687 418 L700 405 Q709 408 720 426 L715 449 L711 461 Q696 457 700 438 L687 451Z',
 eye:'M424 352 L444 337 L467 334 L478 333 L483 346 L466 357 L440 358Z',
 smile:'M495 393 L505 381 L515 383 L519 394 L513 403 L502 404Z',
 curl0:'M237 350 Q169 275 157 355 Q107 363 145 407 Q111 429 132 459 Q79 436 57 472 C15 469 14 542 84 525 Q132 568 187 518 Q230 507 312 478 L286 411 L201 401Z',
 curl1:'M305 476 Q218 465 212 520 Q143 461 82 519 Q52 550 80 582 Q47 577 31 605 Q12 664 84 627 Q135 643 204 603 L228 568 L301 519Z',
 curl2:'M220 571 Q179 630 90 620 Q13 627 16 697 Q32 766 108 717 Q136 722 106 746 Q13 748 16 799 Q26 845 79 808 Q82 857 153 845 Q222 819 206 716 L234 606Z',
 curl3:'M193 762 Q129 805 116 780 Q54 763 50 820 L69 849 Q9 867 35 920 L72 950 L198 843Z',
 crown:'M152 355 Q171 301 229 327 Q287 350 333 315 L394 276 L391 368 Q348 441 312 439 Q278 425 247 452 Q197 427 186 478 L144 472 Q199 431 152 355Z',
 band:'M210 716 Q189 627 296 553 C351 528 399 597 413 691 Q346 627 288 758 L249 757Z',
 hem:'M94 1207 C265 1141 297 1390 491 1346 Q589 1336 672 1481 L642 1511 Q535 1391 366 1440 Q283 1404 213 1300 L87 1256Z',
 knee:'M253 1028 Q426 955 477 1020 C379 991 356 1194 184 1190 Q311 1120 253 1028Z',
 book:'M659 1085 Q658 1065 672 1062 L900 1014 L997 1040 Q1014 1051 1004 1081 L785 1151 Q777 1152 766 1147 L666 1110 Q657 1105 659 1085Z',
 pages:'M673 1072 L781 1111 Q784 1125 778 1139 L675 1103 Q669 1092 673 1072Z',
 water:'M408 988 Q423 955 541 943 C621 929 786 923 899 945 Q969 959 981 988 Q984 1008 943 1027 L902 1015 L655 1069 C564 1072 506 1051 483 1037 L436 1011 Q403 1009 408 988Z',
 cirrus:'M534 211 C544 154 617 132 663 171 Q602 113 687 112 Q728 112 731 139 C759 128 776 193 723 200 Q696 231 746 233 Q806 123 924 209 Q984 244 970 315 C958 369 877 390 866 360 Q846 332 798 361 C787 325 824 297 855 300 Q866 255 808 243 Q727 264 693 253 Q651 236 670 202 Q626 153 566 211 Q549 225 534 211Z',
 middle:'M587 483 Q572 445 652 368 Q708 318 779 354 Q799 362 823 348 Q810 385 755 379 Q689 349 643 417 L614 493Z',
 wisp:'M438 582 Q460 574 477 537 Q504 511 544 531 Q529 474 619 491 Q661 510 705 480 Q759 430 834 460 Q815 393 892 397 Q916 403 923 414 Q942 359 1010 374 L1009 573 L974 530 Q1010 452 912 479 C929 508 867 524 864 475 Q891 529 836 535 Q809 535 821 511 Q865 533 848 498 Q824 460 750 501 Q676 553 596 535 Q582 573 519 555 Q460 622 438 582Z',
 east:'M1010 632 Q984 617 954 646 C920 663 891 628 842 660 Q880 599 918 624 Q979 613 905 598 Q866 605 887 555 Q918 498 984 530 L1009 523Z',
 low:'M769 879 Q803 858 817 859 Q861 818 868 828 C852 779 859 741 904 732 Q959 718 975 771 Q1001 747 1012 749 L1014 839 Q951 816 912 855 Q854 866 841 884Z',
 midcurl:'M445 570 C468 564 474 514 538 534 Q552 519 571 544 L585 563 Q556 582 526 562 Q502 566 478 591 Q454 607 445 595Z',
 sun:'M342 146 A191 191 0 1 1 341.9 146Z'
}
const flowers=[
 [512,46,33],[93,51,38],[161,68,39],[46,113,35],[929,50,37],[864,70,39],[977,113,36],
 [70,1291,36],[94,1401,25],[134,1390,36],[55,1453,31],[206,1427,35],[918,1278,36],[965,1306,28],[964,1447,31],[891,1399,30],[839,1393,35],[783,1411,29],
 [338,321,20],[308,333,13],[295,370,27],[235,421,19],[207,425,21],
 [305,620,30],[354,644,16],[302,784,26],[246,932,25],[189,962,31],[228,1090,26],[187,1106,24],[252,1112,18],[428,1117,15],[394,1164,15],[352,1212,23],[319,1246,15],[398,1251,25]]
const stars=[[46,268,13],[551,117,8],[590,100,17],[655,76,12],[727,91,8],[798,110,18],[667,285,9],[758,302,18],[833,384,9],[965,688,19],[985,282,6],[392,36,5],[845,63,5],[627,34,4],[763,101,4],[530,553,6]]
root.Drawing={shape,flowers,stars}
})(typeof window==='undefined'?module.exports:window)

;
/* Shared, time-based rig and compositor. All lengths are in the source illustration's coordinates. */
(function(root){
'use strict'
const {shape:S,stars,flowers}=root.Drawing
const {sin,cos,exp,pow,abs,max,min,PI,sqrt,hypot,atan2}=Math
const clamp=(x,l=0,h=1)=>max(l,min(x,h)),mix=(a,b,f)=>a+(b-a)*f
const ramp=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
const pulse=(x,p,w)=>exp(-(((x-p)/w)**2))
const tau=2*PI,cycle=(t,p)=>t*tau/p,fract=x=>x-Math.floor(x)
const seed=i=>fract(6378.31*sin(i*12.4913+7.795))
const core='#fff4d1',light='#f6cb77',amber='#e9ab48',pollen='#ffe4a6',night='#795279',blue='#a9bce8',lilac='#c69abb'
const memo=new Map()
function path(d){
 if(typeof d!=='string')return d
 if(!memo.has(d))memo.set(d,new Path2D(S[d]||d))
 return memo.get(d)
}
function rotate(x,y,cx,cy,a){
 let dx=x-cx,dy=y-cy
 return [cx+cos(a)*dx-sin(a)*dy,cy+sin(a)*dx+cos(a)*dy]
}
function timing(t,n){
 const v=clamp(n-1,0,2)
 const dark=[1.43,1.38,1.33][v],release=[1.68,1.49,1.33][v],peak=[2.80,2.54,2.34][v]
 const down=ramp(.60,dark,t),up=ramp(release,peak,t)
 const contact=[1.17,1.14,1.10][v]
 const spark=[1.645,1.40,1.13][v]
 const depth=down-up,wrist=ramp(.56,1.42,t)-ramp(release-.12,peak-.035,t)
 const free=ramp(peak-.16,peak+.7,t),burst=pulse(t,peak+.16,.21)
 return {v,dark,release,peak,depth,wrist,down,up,contact,spark,free,burst}
}
function rig(t,n,pose,attract,reach){
 const q=timing(t,n)
 const {wrist,free,peak,depth,up}=q
 const arm=pose*(.060*wrist-.011*pulse(t,peak-.18,.24)+.005*free*sin(cycle(t-peak,4)))
 const hand=pose*(.074*wrist-.022*pulse(t,q.release+.27,.28)+free*.007*sin(cycle(t-peak,4)+1.7))
 const pinch=pose*(.034*ramp(.58,1.19,t)-.049*ramp(q.release-.16,q.release+.11,t)+.015*ramp(peak,peak+.4,t)+free*.012*sin(t*4.5)*pulse(fract(t/3.73),.43,.15))
 const [xx,yy]=rotate(746.5,405,683,400,pinch),[wx,wy]=rotate(xx,yy,629,507,hand)
 const [px,py]=rotate(wx,wy,492,821,arm)
 const weight=(.039*sin(cycle(t-peak,3.96)+.28)*exp(-max(0,t-peak)*.145)+.013*sin(cycle(t-peak,4.65)))*free
 const x=746.6+(px-746.5)*.47+pose*(clamp(weight,-.034,.034)*305+attract*(1-.75*depth))
 const y=710.5+pose*(324*depth-5*pulse(t,peak-.05,.16)+free*(py-405)*.75+reach*.7)
 const s=(1-.62*depth*pose)*(1-.025*pose*pulse(t,q.release+.3,.25))
 const bright=mix(1,1-.76*q.down+.76*up+q.burst*.34+free*(.14-.03*q.v)*sin(cycle(t-peak,3)),pose)
 const nod=pose*(.052*(ramp(.65,1.52,t)-ramp(q.release+.05,peak+.34,t))-.017*ramp(peak-.06,peak+.49,t)+.003*free*sin(cycle(t,4.5)))
 return {...q,arm,hand,pinch,px,py,x,y,s,bright,nod}
}
const gravity=1620
function init(props={}){
 return {n:1,t:0,pose:1,mx:-1e4,my:-1e4,ax:0,av:0,ay:0,face:0,book:0,wet:0,blossoms:flowers.map(()=>0),previous:-.01,lastWave:-1e5,fx:0,fy:0,effects:[],...props}
}
function advance(d,t,dt,active,scale){
 const r=rig(t,d.n,d.pose,d.ax,d.ay),near=(x,y,w,h=w)=>active?1-ramp(.18,1,hypot((d.mx-x)/w,(d.my-y)/h)):0
 const follow=1-exp(-dt*9.3)
 const zone=near(r.x,r.y,182)
 const pull=clamp((d.mx-r.x)*.017,-1,1)*zone*min(17,5.5/scale)
 const dv=clamp((d.my-r.y)*.017,-1,1)*zone*min(9,3.2/scale)
 for(let i=0;i<4;i++){
   const h=dt/4
   d.av+=((pull-d.ax)*178-d.av*14.2)*h;d.ax+=d.av*h
 }
 d.ay=mix(d.ay,dv,follow);d.face=mix(d.face,near(391,391,274,239),follow)
 d.book=mix(d.book,near(830,1081,224,96),follow);d.wet=mix(d.wet,near(702,995,310,85),follow)
 d.blossoms.forEach((v,i)=>{const [x,y,r]=flowers[i];d.blossoms[i]=mix(v,near(x,y,r*2.6+22),follow)})
 d.t=t
 if(active){
   const make=(x,y,s=1,at=t,first=false)=>d.effects.push({type:'wave',x,y,at,s,first})
   if(d.t-d.lastWave>.16&&hypot(d.mx-d.fx,d.my-d.fy)>17&&hypot((d.mx-701)/267,(d.my-993)/53)<1&&d.my<1056-.23*max(0,d.mx-703)){
    make(d.mx,d.my,.57);d.fx=d.mx;d.fy=d.my;d.lastWave=t
   }
   if(d.previous<r.contact&&t>=r.contact)make(758,983,1.14,r.contact)
   if(d.previous<r.release+.12&&t>=r.release+.12)make(758,980,.92,r.release+.12)
   const emit=(at,x,y,vx,vy,water,size)=>{
    const duration=(sqrt(vy*vy+2*gravity*(water-y))-vy)/gravity
    d.effects.push({type:'drop',x,y,at,vx,vy,duration,s:size})
    make(x+vx*duration,water,size,at+duration,at===0)
   }
   if(d.previous<0){
     for(let [y,x] of [[951,747],[897,747],[841,747]])emit(0,x,y,0,110+(y-840)*1.5,980,.92)
   }
   for(let i=0;i<4;i++){
    let at=mix(r.release,r.peak,[.432,.51,.605,.712][i])
    if(d.previous<at&&t>=at){
      const p=rig(at,d.n,1,d.ax,d.ay)
      emit(at,p.x+[-22,28,-3,6][i],p.y+[24,21,59,86][i]*p.s,[-84,93,22,-19][i],[-140,-186,-95,0][i],979+[-4,9,-2,6][i],[.68,.52,.76,.98][i])
    }
   }
   if(!d.dripAt)d.dripAt=r.peak+4.77
   if(t>=d.dripAt){
     const p=rig(d.dripAt,d.n,1,d.ax,d.ay)
     emit(d.dripAt,p.x,p.y+138,clamp(d.av*.8+7*cos(t*1.4),-23,23),-2,984,.97)
     d.dripAt+=4.38+1.43*seed(Math.round(t*3.33))
   }
   if(!d.petalAt)d.petalAt=7.48
   if(t>=d.petalAt){
     make(883,995,.38,d.petalAt);d.petalAt+=6.36
   }
 }
 d.previous=t
 d.effects=d.effects.filter(e=>t-e.at<(e.type==='wave'?2.28:e.duration+.03))
}
const sprite=new Map()
function soft(color){
 if(sprite.has(color))return sprite.get(color)
 const c=document.createElement('canvas');c.height=c.width=164
 const k=c.getContext('2d'),grad=k.createRadialGradient(82,82,0,82,82,82)
 for(const [pos,alpha] of [[0,'ff'],[.12,'df'],[.28,'94'],[.50,'42'],[.78,'10'],[1,'00']])grad.addColorStop(pos,color+alpha)
 k.fillStyle=grad;k.fillRect(0,0,164,164);sprite.set(color,c);return c
}
function prepare(img){
 const out={}
 const bounds={
  face:[149,210,410,366],forearm:[423,450,247,450],palm:[578,370,196,191],thumb:[685,368,89,90],index:[610,351,158,90],fingertip:[642,399,98,80],
  curl0:[12,261,319,288],curl1:[10,439,327,211],curl2:[10,566,254,295],curl3:[1,720,223,280],eye:[417,325,92,48],smile:[477,358,70,69],crown:[141,244,281,261],band:[172,537,281,240],hem:[58,1120,650,410],knee:[158,953,342,247],pages:[648,1047,150,116],
  cirrus:[515,90,475,289],middle:[561,304,290,200],wisp:[429,348,583,276],east:[810,490,205,200],low:[754,699,259,219],midcurl:[425,505,175,123]
 }
 // Keep only the original image and the cut lines. A detached 2D canvas can
 // lose its backing store while the tab is idle and still look valid to JS.
 function piece(name,b,source,paths){
   out[name]={im:source,box:b,clips:paths.map(path)}
 }
 piece('body',[0,219,830,1317],img.face,['hair','gown','upper','neck'])
 for(const [name,b] of Object.entries(bounds))piece(name,b,['cirrus','middle','wisp','east','low','midcurl'].includes(name)?img.ground:img.face,[name])
 return out
}
class Theatre{
 constructor(g,img,parts){this.g=g;this.image=img;this.parts=parts||prepare(img)}
 with(d,draw){const g=this.g;g.save();g.clip(path(d));draw();g.restore()}
 move(x,y,angle,draw,dx=0,dy=0,sx=1,sy=1){
   const g=this.g;g.save();g.translate(x+dx,y+dy);g.rotate(angle);if(sx!==1||sy!==1)g.scale(sx,sy)
   g.translate(-x,-y);draw();g.restore()
 }
 layer(id,x=0,y=0,ang=0,dx=0,dy=0,sx=1,sy=1){
   const {im,box,clips}=this.parts[id],g=this.g
   this.move(x,y,ang,()=>{
     g.beginPath();g.rect(...box);g.clip()
     for(const outline of clips){
       g.save();g.clip(outline);g.drawImage(im,0,0,1024,1536);g.restore()
     }
   },dx,dy,sx,sy)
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
   const t=d.t,e=d.pose,p=rig(t,d.n,e,d.ax,d.ay)
   this.t=t;this.e=e;this.d=d;this.r=p
   let g=this.g;g.save()
   g.setTransform(g.canvas.width/1024,0,0,g.canvas.height/1536,0,0)
   g.lineCap='round';g.lineJoin='round';g.drawImage(this.image.ground,0,0,1024,1536)
   g.save();g.beginPath();g.roundRect(10,10,1004,1516,33);g.clip()
   this.heavens();this.figure();this.surface();this.pendant();this.hand();this.accents()
   g.restore()
   this.border()
   if(e<.999){g.globalAlpha=1-ramp(0,d.leaving?.39:.93,e);g.drawImage(this.image.face,0,0,1024,1536)}
   g.restore()
 }

 heavens(){
  const {t,d,r,g,e}=this,f=cycle(t,7)
  g.save();g.beginPath();g.rect(435,80,572,806);g.clip()
  for(const [i,[id,cx,cy,h,v,rot]] of [['cirrus',793,221,3.5,2,.009],['middle',643,416,3,1,.009],['wisp',688,488,3.1,1.6,.008],['east',938,592,3,2,.014],['low',918,812,2.3,1.4,.013],['midcurl',510,563,3,1,.01]].entries()){
    const phase=f*(.77+.14*i)+i*1.37,amp=ramp(0,1.2,t)*e
    this.move(cx,cy,rot*amp*sin(phase),()=>{
       this.with('M438 79 H1006 V875 H438Z',()=>this.layer(id))
       this.with(id,()=>{
         const x=520+515*fract(t/8+.36*i),y=cy+34*sin(phase)
         this.glow(x,y,115,96,lilac,(.20+.12*sin(f+i))*amp)
         this.foil(x,y,49,130,.45*amp)
       })
    },amp*(h*sin(phase)+d.ax*.031),v*amp*cos(phase*.9),1+.012*amp*cos(phase),1+.01*amp*sin(phase+.4))
  }
  g.restore()
  const halo=.2*ramp(.04,.58,t)+r.burst*.23+.042*cos(cycle(t,5))
  this.glow(345,316,315,308,light,halo*e)
  this.oval(345,337,192,192,pollen,halo*1.3*e,5)
  for(let j=0;j<91;j++){
    const a=-1.61+(j-45)*.0607,x=cos(a),y=sin(a)
    const bright=e*(.59*pulse(t,.21+abs(j-45)*.011,.149)+.22*r.burst+.11*(1+sin(1.6*f+.31*j)))
    const p=new Path2D()
    p.moveTo(345+194*x,337+194*y);p.lineTo(345+281*x,337+281*y)
    this.mark(p,light,bright,1.7,'screen')
  }
  for(let j=0;j<stars.length;j++){
   const [x,y,w]=stars[j]
   const a=e*(.22+.17*sin(cycle(t,2.91+2.16*seed(j))+j*1.7)+.6*pulse(t,r.peak+.08+j*.048,.2))
   this.flash(x,y,w*.88,a,pollen)
  }
 }
 figure(){
   const {r,g,d,e,t}=this
   const breath=e*sin(cycle(t,4.5)),wind=e*(.9+.72*d.face),f=cycle(t,6.28)
   this.layer('body')
   this.layer('knee',460,1010,.0045*e*sin(f),0,1.52*e*sin(f+.4))
   this.layer('hem',345,1356,.005*e*sin(f-.71),1.8*e*sin(f+.31),1.9*e*sin(f-.12))
   this.layer('band',337,738,.003*breath,0,-1.1*breath,1,1+.006*breath)
   for(let [i,[cx,cy]] of [[262,400],[231,518],[197,648],[164,821]].entries()){
     const w=cycle(t,5.27+.79*i)-i*.92
     this.layer('curl'+i,cx,cy,(.012+.004*i)*sin(w)*wind,wind*1.44*cos(w),-breath*1.4,1+.004*cos(w)*wind,1)
   }
   this.move(374,444,r.nod,()=>{
      this.layer('face')
      this.layer('crown',308,380,.005*wind*sin(cycle(t,5.21)),0,-.74*breath)
      this.with('face',()=>{
        const shine=(.16*r.up+.29*r.burst+.19*d.face+.02*r.free*sin(cycle(t,3)))*e
        this.glow(479,386,99,88,light,shine)
        this.glow(396,431,96,55,amber,shine*.56)
      })
      const tremor=pulse(fract(t/5.35),.839,.011)+.69*pulse(fract(t/7.21),.972,.009)
      this.layer('eye',436,347,.025*e*tremor,0,.74*e*tremor)
   const hint=e*ramp(r.peak-.02,r.peak+.52,t)
      this.layer('smile',517,390,.044*hint,0,-.28*hint)
      for(let i=18;i<23;i++)this.flower(i)
   })
   const reveal=ramp(r.peak-.64,r.peak+.09,t)
   this.glow(360,666,113,144,light,e*(reveal*.12+.18*r.burst))
   for(let j=23;j<flowers.length;j++){
     const [x,y,b]=flowers[j],a=pulse(t,r.peak+.34+(y-600)*.00122,.23)
     this.glow(x,y,57,54,light,a*e*.47)
     this.foil(x,y,b*1.8,b*1.7,.45*a*e)
     if(d.blossoms[j]>.01)this.flower(j)
   }
   const sweep=(t-r.peak-.11)*827
   if(sweep>-162&&sweep<1012)this.with('gown',()=>this.foil(317,535+sweep,182,64,.30*e,-.32))
 }
 hand(){
   const {r,e,t,g}=this
   const warm=e*(r.up*.15+.36*r.burst+.035*r.free*cos(t*1.81))
   this.move(492,821,r.arm,()=>{
     this.layer('forearm')
     this.with('forearm',()=>this.glow(658,567,86,167,light,warm*.65))
     this.move(629,507,r.hand,()=>{
       this.layer('palm')
       this.layer('thumb',713,405,r.pinch*.7)
       this.layer('index',683,400,r.pinch)
       this.layer('fingertip',671,428,-.88*r.pinch)
       this.glow(728,421,78,69,light,warm)
     })
   })
 }
 border(){
   const {t,g,e}=this
   const f=cycle(t,6.81),wave=ramp(0,.63,t)
   for(const side of [-1,1]){
    const line=new Path2D('M512 8 H45 Q8 8 9 48 V1490 Q9 1526 46 1526 H512')
    g.save()
    if(side===1){g.translate(1024,0);g.scale(-1,1)}
    g.setLineDash([2472,2500]);g.lineDashOffset=2472*(1-wave)
    this.mark(line,pollen,e*(.24+.074*cos(f)),3.3,'screen')
    g.setLineDash([142,2472]);g.lineDashOffset=146-2550*fract(.16*t+side*.006)
    this.mark(line,core,e*.57,3.55,'screen')
    g.restore()
   }
   for(let i=0;i<18;i++)this.flower(i)
   this.glow(512,46,65,62,blue,e*(.27+.11*cos(1.65*f)))
   this.flash(512,46,12,e*(pulse(t,.25,.16)+.34+.14*cos(1.65*f)))
 }
 flower(i){
   const {t,e,r,g,d}=this,[x,y,radius]=flowers[i]
   const head=i>=18&&i<=22,outer=i<18
   const k=d.blossoms[i],wave=sin(cycle(t,5.04+.46*seed(i*31))+i*1.6)
   const bend=e*(outer?.033:.027)*wave
   const bloom=1+e*(.009*wave+.092*k)
   this.move(x,y+radius*.59,bend,()=>{
     let p=new Path2D();p.ellipse(x,y,radius*.99,radius*.95,0,0,tau)
     this.with(p,()=>g.drawImage(this.image.face,x-radius,y-radius,radius*2,radius*2,x-radius,y-radius,radius*2,radius*2))
   },0,0,bloom,bloom)
   const z=head?.83*pulse(t,r.peak+.14+.093*(i-18),.18):outer?.36*pulse(t,.24+.08*i,.24):0
   this.glow(x,y,radius*1.28,radius*1.23,blue,e*(.12*k+.28*z))
   this.glow(x,y,radius*.7,radius*.7,pollen,e*(.11+.066*wave+z+.67*k))
   if(outer||head||k>.015)for(let j=0;j<3;j++){
     const a=fract(t/(2.91+.2*j)+.32*j+seed(i))
     const opacity=e*sin(a*PI)*(.1*max(0,wave)+.74*k+.27*z)
     this.oval(x+radius*(.38*sin(5*a+j*7)+.3*(j-1)),y-radius*1.77*a,1.69,1.95,pollen,opacity)
   }
 }
 accents(){
   const {t,d,e,g}=this
   this.layer('pages',670,1083,d.book*e*.0031*sin(t*16),0,.37*d.book*e*sin(t*17.22))
   if(d.book>.003){
     this.with('book',()=>{
       const x=603+484*fract(.47*t+.9)
       this.glow(x,1080,80,126,amber,d.book*.32*e)
       this.foil(x,1082,43,132,d.book*.83*e,.42)
       const rim='M674 1064 L901 1019 L989 1047 L782 1106 L674 1064 M664 1098 L669 1071 L781 1111 Q787 1127 779 1144 L670 1106 M784 1146 L993 1077'
       this.mark(rim,light,.56*e*d.book,2,'screen')
     })
   }
   if(d.petalAt){
     const a=1-(d.petalAt-t)/5.77
     if(a>0&&a<1){
        const x=884+80*pow(1-a,.85)+sin(a*14)*46*sin(PI*a),y=113+883*a
        const size=(.7+.3*cos(7*a))*e,rot=sin(t*3.1)*1.17+3.1*a
        g.save();g.translate(x,y);g.rotate(rot);g.scale(size*(.18+.82*abs(cos(t*3.62))),size)
        const f='M0 12 C-13 2 -14 -11 -3 -11 Q-2 -14 0 -11 C14 -13 11 3 0 12Z'
        const alpha=e*ramp(0,.047,a)*ramp(1,.94,a)
        this.mark(f,'#7c91cc',alpha);this.mark(f,'#e9bd77',alpha,.96)
        this.mark('M0 12 Q-3 4 3 -6',blue,alpha,1.4)
        g.restore()
     }
   }
 }

 waterRing(x,y,r,alpha,width){
   if(alpha<.006||r<.5)return
   this.oval(x,y,r,r*.183,amber,alpha*.23,width*3.8)
   this.oval(x,y,r,r*.183,light,alpha,width)
   const p=new Path2D();p.ellipse(x,y,r,r*.183,0,.14,.99)
   this.mark(p,pollen,alpha,width*.87)
 }
 surface(){
   const {r,g,t,e,d}=this
   const {x,y,s}=r
   this.with('water',()=>{
     const deep=(r.down-r.up)*e
     const fromWell=ramp(r.spark,r.release+.24,t)*(1-ramp(r.release+.28,r.peak,t))
     this.glow(747,987,237,58,night,.26+.067*sin(t*1.4))
     this.glow(752,985,225,54,'#210f2e',.59*deep,'source-over')
     const src=clamp(.71*r.bright*(1-ramp(873,1003,y))+.14*fromWell)*e
     const reflected=746+(x-746)*1.47
     this.glow(reflected,1009,49,68,amber,src*.57)
     for(let j=0;j<36;j++){
       const p=fract(.077*t+j*.139),a=628+319*seed(j+66),b=945+106*p
       this.oval(a+11*sin(j+t),b,4+15*seed(j+41),.7,'#da9687',.23*e*sin(PI*p)*(.75+.25*cos(t*2+j)))
     }
     for(let i=0;i<23;i++){
       const u=i/23,px=reflected+2.7*sin(1.72*i+3.5*t)+6*sin(i+t)*u
       const py=975+u*76,w=3.4+pow(.52+.48*sin(i*4+t*2.64),2)*(8+u*23)
       this.glow(px,py,w*1.85,6,amber,src*.9)
       this.oval(px,py,w,1.05,core,src*(.76+.23*sin(t*2+i))*(1-.68*u))
     }
     this.glow(757,981,192,58,amber,fromWell*.94*e)
     this.glow(757,981,78,33,core,fromWell*.84*e)
     if(fromWell>.05)this.flash(757,980,17,fromWell*.86*e,core)
     for(let i=0;i<7;i++){
       const radius=[23,42,71,102,136,169,213][i]+t*(11+2*i)
       this.waterRing(747,981,radius,.85*(1-ramp(.06,.96,t)),2.45-i*.15)
     }
     for(const event of d.effects){
       if(event.type!=='wave')continue
       const age=t-event.at
       if(age<0)continue
       const a=event.s*e
       this.glow(event.x,event.y,32,12,pollen,a*exp(-age*9))
       this.flash(event.x,event.y,13,a*pulse(age,.075,.083))
       for(let i=0;i<(event.first?1:3);i++){
         const q=(age-i*.161)/(event.first?1.06:1.87)
         if(q<=0||q>=1)continue
         const rad=(1-(1-q)**1.64)*(229-i*17)*event.s
         this.waterRing(event.x,event.y,rad,(1-q**1.27)*min(1,.84+a*.25)*a*(1-.12*i)*(event.first?.55:.91),1.62+event.s*.61-i*.24)
       }
     }
     if(t>3.6)for(let i=0;i<3;i++){
       let q=fract(t*.171+.34*i)
       this.waterRing(747,981,43+q*182,e*.34*sin(PI*q)*ramp(3.6,4.6,t),1.44)
     }
   })
   for(let q of d.effects){
    if(q.type!=='drop')continue
    const a=t-q.at
    if(a<0||a>q.duration)continue
    const speed=q.vy+gravity*a
    this.drop(q.x+q.vx*a,q.y+q.vy*a+.5*gravity*a*a,q.s,e,clamp(.79+speed*.0014,.86,1.62),-.002*q.vx)
   }
 }
 drop(x,y,s,alpha,stretch=1,angle=0){
   const g=this.g;g.save();g.translate(x,y);g.rotate(angle);g.scale(s,s*stretch)
   const p='M0 -22 C-.6 -11 -8 -4 -7 4 Q-6 12 0 12 Q7 12 7 4 C7 -4 1 -14 0 -22Z'
   this.glow(0,0,17,25,light,.35*alpha)
   this.mark(p,'#6b3925',alpha,2.9);this.mark(p,amber,alpha);this.mark(p,pollen,.95*alpha,1.6)
   this.oval(-2.3,3,1.34,4,core,alpha);this.oval(1,8,2.4,.96,core,alpha)
   g.restore()
 }
 pendant(){
   const {r,g,e,d,t}=this,{px,py,x,y,s,bright,down,up}=r
   const horizon=980+1.45*sin(t*8.5)
   const inAir=1-ramp(931,1011,y)
   const slack=5.4*pulse(t,1.37,.153)*(1-ramp(r.release-.1,r.release,t))*e
   const wire=new Path2D()
   wire.moveTo(px,py);wire.quadraticCurveTo((px+x)*.5+slack,(py+y)*.5,x,y)
   g.save();g.beginPath();g.rect(0,0,1024,horizon);g.clip()
   const tension=.86+.14*up
   this.mark(wire,'#64332e',.8,6)
   this.mark(wire,amber,tension,3.6)
   this.mark(wire,pollen,tension*.92,1.62)
   const highlight=new Path2D()
   for(let k=0;k<=7;k++){
      const a=clamp(fract(.37*t)-.1+.017*k)
      highlight.lineTo(px+(x-px)*a+2*slack*a*(1-a),py+(y-py)*a)
   }
   this.mark(highlight,core,e*.82,2.3)
   g.save();g.translate(x,y);g.rotate(-atan2(x-px,y-py)*.6)
   g.scale(s,s)
   const edge=inAir*(.95-.05*down+.13*up)
   this.glow(0,0,190,199,amber,.34*edge*bright)
   this.glow(0,0,109,110,light,.13*edge*bright+.25*r.burst)
   g.save();g.globalCompositeOperation='screen';g.globalAlpha*=clamp(edge*bright)
   g.drawImage(this.image.rays,-203.6,-200.5)
   g.restore()
   for(let i=0;i<8;i++){
     const a=i*PI/4,ux=cos(a),uy=sin(a),long=i%2===0
     const adv=clamp((ux*d.ax+uy*d.ay)*.12)
     const breath=(.48+.36*cos(cycle(t,3)+i*PI))
     const size=(long?103:67)*(1+.22*r.burst+.22*adv+.055*breath)
     const w=long?12.2:8.1
     g.save();g.rotate(a)
     const ray=new Path2D();ray.moveTo(1,-w);ray.lineTo(size,0);ray.lineTo(1,w);ray.closePath()
     this.mark(ray,light,edge*(.22+.33*breath+.23*adv))
     const l=new Path2D();l.moveTo(1,0);l.lineTo(size,0)
     this.mark(l,core,edge*(.74+.23*breath),1.4)
     this.mark(ray,core,edge*.66,1.07)
     g.restore()
   }
   this.flash(0,0,29+22*r.burst,edge*clamp(bright*.84),core)
   this.flash(0,0,51+38*r.burst,edge*r.burst*.76,pollen,.785)
   this.glow(0,0,131,131,core,.12*r.burst)
   if(t>r.peak-.1){
    for(let i=0;i<9;i++){
      const f=fract((t+i*.65)/2.74),a=(.28+seed(i)*.46)*PI
      const px=cos(a)*(55+29*seed(i+8))+sin(7*f+i)*8,py=sin(a)*48+113*f*f
      this.flash(px,py,1.77+2.62*seed(i+39),e*r.free*sin(PI*f)*.66,pollen)
    }
   }
   g.restore()
   if(d.dripAt){
     const grow=ramp(d.dripAt-1.3,d.dripAt,t),z=ramp(d.dripAt-.43,d.dripAt,t)
     if(t<d.dripAt&&grow>0){
       const yp=y+92+grow*17+z*28
       const stem=new Path2D();stem.moveTo(x,y+66);stem.lineTo(x,yp)
       this.mark(stem,light,.87*grow*e,2.24-1.54*z)
       this.drop(x,yp,grow*.97,e,1+.24*z)
     }
   }
   g.restore()
 }
}
root.MemoryArt={init,advance,rig,timing,prepare,Theatre,ramp}
})(typeof window==='undefined'?module.exports:window)

;
(function(){
'use strict'
const {Theatre,init,advance,ramp,prepare}=window.MemoryArt
const script=document.currentScript
const standalone=!!document.getElementById('shiyi-single')
const root=standalone?null:new URL('./',script.src)
const art='闪卡/Day 01 测试效应/原画.png'
const selector=standalone?'#stage':'.tile[data-id="day-01-testing-effect"][data-action="read"]'
const matches=el=>el?.matches?.(selector)&&(standalone||el.querySelector('.picture')?.getAttribute('src')===art)
const media=matchMedia('(prefers-reduced-motion: reduce)')
const external=standalone&&window.parent!==window
const storageName='memory-card.quest.v1'
let channelCount=0,disabled=false,live=null,bundle
const stillOnly=new WeakSet()
const blocked=()=>document.hidden||media.matches||disabled||document.body.classList.contains('static')
if(!external){try{channelCount=Math.min(3,Number(sessionStorage.getItem(storageName))||0)}catch{}}
const remember=n=>{
 channelCount=Math.min(3,Math.max(channelCount,n))
 if(!external){try{sessionStorage.setItem(storageName,String(channelCount))}catch{}}
}
function receive(e){
 const what=e.data?.memoryArt
 if(!what)return
 if(external&&e.source===window.parent&&what==='state'){
   remember(e.data.rank);disabled=e.data.off===true
   if(disabled&&live)cancel(live)
 }else if(!standalone&&(what==='ready'||what==='hover')){
   const frame=document.querySelector('iframe.native-card[src$="测试效应.html"]')
   if(!frame||e.source!==frame.contentWindow)return
   if(what==='hover')remember(channelCount+1)
   e.source.postMessage({memoryArt:'state',rank:channelCount,off:blocked()},'*')
 }
}
window.addEventListener('message',receive)
if(external)window.parent.postMessage({memoryArt:'ready'},'*')
const load=src=>{const img=new Image();img.src=src;return img.decode().then(()=>img)}
async function collect(face){
 const files=standalone?JSON.parse(document.getElementById('cards').textContent)[0].images:
   {ground:new URL('配图/ground.webp',root).href,gilt:new URL('配图/gilt.webp',root).href,rays:new URL('配图/rays.webp',root).href}
 if(standalone&&!face.src)face.src=files.face
 // A shelf redraw can detach the thumbnail. Keep a separate decoded master
 // so the render source is still valid after filtering, navigation or resize.
 const [master,ground,gilt,rays]=await Promise.all([load(standalone?files.face:new URL('原画.png',root).href),load(files.ground),load(files.gilt),load(files.rays)])
 const im={face:master,ground,gilt,rays}
 return {im,parts:prepare(im)}
}
const ensure=img=>bundle||(bundle=collect(img).catch(e=>{bundle=null;throw e}))
function coords(e,el){
 let b=el.getBoundingClientRect()
 return e?[Math.max(0,Math.min(1024,1024*(e.clientX-b.left)/b.width)),Math.max(0,Math.min(1536,1536*(e.clientY-b.top)/b.height))]:[-1e4,-1e4]
}
function cancel(s){
 cancelAnimationFrame(s.id)
 s.canvas.remove()
 if(s!==live)return
 s.el.classList.remove('recalled','remembering')
 s.el.style.removeProperty('--memory-y');s.el.style.removeProperty('--memory-x')
 live=null
}
function restoreCover(s,err){
 if(live!==s)return
 if(s.on)stillOnly.add(s.el)
 bundle=null
 cancel(s)
 if(err)console.warn('拾忆者保留原画',err)
}
function leave(el){
 stillOnly.delete(el)
 const s=live
 if(s?.el!==el||!s.on)return
 if(!s.ready)return cancel(s)
 s.on=false;s.end=performance.now();s.was=s.d.pose
 el.classList.remove('recalled')
}
function frame(s,now){
 if(s!==live)return
 try{drawFrame(s,now)}catch(err){restoreCover(s,err)}
}
function drawFrame(s,now){
 if(!s.el.isConnected||blocked())return cancel(s)
 if(s.stage.g.isContextLost?.()||!s.stage.image.face.naturalWidth)return restoreCover(s)
 const d=s.d
 const dt=Math.min(.075,Math.max(.0001,(now-s.last)/1000))
 const age=(now-s.start)/1000
 if(!s.on&&now-s.end>699)return cancel(s)
 if(now-s.last<(age>4.3&&s.on?28:14)&&s.last!==s.start){s.id=requestAnimationFrame(v=>frame(s,v));return}
 s.last=now
 let pose=s.on?s.base+(1-s.base)*ramp(0,.31,(now-s.begin)/1000):s.was*(1-ramp(0,.68,(now-s.end)/1000))
 d.pose=pose;d.leaving=!s.on
 const a=1-Math.exp(-dt*10)
 const f=s.on&&d.mx>=0?1:0
 s.rx+=(f*(d.my/768-1)*-2.55-s.rx)*a
 s.ry+=(f*(d.mx/512-1)*2.78-s.ry)*a
 let tx=s.rx.toFixed(2),ty=s.ry.toFixed(2)
 if(tx!==s.tx||ty!==s.ty){
  s.el.style.setProperty('--memory-x',tx+'deg');s.el.style.setProperty('--memory-y',ty+'deg')
  s.tx=tx;s.ty=ty
 }
 if(s.updateSize){
   const w=Math.min(1024,Math.max(360,Math.round(s.el.clientWidth*Math.max(devicePixelRatio,s.el.clientWidth>450?1.32:1.62)/2)*2))
   s.canvas.width=w;s.canvas.height=w*1.5
   s.ratio=s.el.clientWidth/1024
   s.updateSize=false
 }
 const t=s.on?age:Math.min(age,(s.end-s.start)*.001+.69)
 advance(d,t,dt,s.on,s.ratio)
 s.stage.render(d)
 s.id=requestAnimationFrame(v=>frame(s,v))
}
function enter(el,ev){
 if(!matches(el)||blocked()||stillOnly.has(el))return
 const [mx,my]=coords(ev,el)
 if(live?.el===el){
   const s=live
   s.d.mx=mx;s.d.my=my
   if(!s.on){
     s.begin=performance.now();s.base=s.d.pose;s.on=true
     el.classList.add('recalled')
   }
   return
 }
 if(live)cancel(live)
 const face=el.querySelector('img.picture')
 const canvas=document.createElement('canvas');canvas.className='memory-frame';canvas.setAttribute('aria-hidden','true')
 const s=live={el,canvas,on:true,ready:false,d:init({mx,my,pose:0}),rx:0,ry:0,base:0,updateSize:true}
 el.classList.add('remembering','recalled')
 ensure(face).then(({im,parts})=>{
   if(live!==s||!el.isConnected||blocked())return cancel(s)
   s.ready=true
   canvas.addEventListener('contextlost',()=>restoreCover(s),{once:true})
   const g=canvas.getContext('2d',{alpha:true,willReadFrequently:true})
   if(!g)return restoreCover(s)
   s.stage=new Theatre(g,im,parts)
   remember(channelCount+1);s.d.n=channelCount
   if(external)window.parent.postMessage({memoryArt:'hover'},'*')
   s.begin=s.last=s.start=performance.now()
   frame(s,s.start)
   if(live===s)el.querySelector('.face').append(canvas)
 }).catch(err=>restoreCover(s,err))
}
function pointer(ev){
 if(ev.pointerType==='touch'||!ev.isPrimary)return
 const el=ev.target?.closest?.(selector)
 if(el)enter(el,ev)
}
document.addEventListener('pointerover',pointer,{passive:true})
document.addEventListener('pointermove',pointer,{passive:true})
document.addEventListener('pointerout',e=>{
 const el=e.target?.closest?.(selector)
 if(el&&!el.contains(e.relatedTarget))leave(el)
})
document.addEventListener('focusin',e=>{if(e.target.matches?.(selector+':focus-visible'))enter(e.target)})
document.addEventListener('focusout',e=>leave(e.target))
window.addEventListener('resize',()=>{if(live)live.updateSize=true})
for(const name of ['pagehide','visibilitychange'])window.addEventListener(name,()=>{if(live)cancel(live)})
media.addEventListener('change',()=>{if(live)cancel(live)})
if(standalone){
 const el=document.getElementById('stage')
 el.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'){el.setPointerCapture(e.pointerId);enter(el,e)}})
 el.addEventListener('pointermove',e=>{if(e.pointerType==='touch'&&e.buttons)enter(el,e)})
 for(const type of ['pointerup','pointercancel'])el.addEventListener(type,e=>{if(e.pointerType==='touch')leave(el)})
 ensure(el.querySelector('img')).then(()=>el.dataset.ready='true').catch(console.warn)
}
})()
