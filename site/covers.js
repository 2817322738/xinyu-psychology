// Each cover is an original family of curves printed onto the card.
// Units are normalized so small shelf covers and the large reader share a drawing.
const covers = (() => {
  const palette = [
    ['#293e59','#111d30','#abd6ff'], ['#1c4844','#102625','#93edcf'],
    ['#63333b','#31171f','#ffb8ab'], ['#41365f','#211c36','#dac1ff'],
    ['#60442b','#312113','#ffda91'], ['#63354b','#341d2d','#ffbcd9'],
    ['#234859','#0e2332','#96def8'], ['#525334','#262913','#e1eaa3'],
    ['#27463e','#142c29','#b2edd8'], ['#42465b','#1b2032','#c7d3ff'],
    ['#2a436f','#0f1a32','#c6ddff']
  ];
  const {sin,cos,pow,abs,PI} = Math, TAU=PI*2;
  const rot=(x,y,t)=>[x*cos(t)-y*sin(t),x*sin(t)+y*cos(t)];
  const cache=[];
  function render(index){
    if(cache[index])return cache[index];
    let paths=[];
    function curve(count,fn,opacity=.8,weight=1){
      let points=[];
      for(let j=0;j<=count;j++)points.push(fn(j/count*TAU,j/count));
      paths.push({points,opacity,weight});
    }
    function loops(count,fn){for(let i=0;i<count;i++)fn(i/count*TAU, i/count, i)}
    if(index===0){
      // A ring whose elliptical cross-section turns through a half twist.
      loops(72,t=>{
        let r=.91+.1*sin(2*t);
        curve(90,a=>{
          let [u,v]=rot(.5*cos(a),.17*sin(a),t*1.5+.3);
          return rot((r+u)*cos(t),(r+u)*sin(t)*.75+v*.7+.18*cos(t*2),-.53);
        },.68+.18*cos(t),1);
      });
    }else if(index===1){
      for(let side of [-1,1])loops(23,(_,t)=>{
        curve(128,a=>rot(side*.46+cos(a)*(.57+.36*t),sin(a)*(.86-.18*t)+.07*sin(2*a),-.55),.8,.94)
      });
    }else if(index===2){
      loops(40,(_,t)=>{
        curve(140,(_,v)=>{
          let x=v*2-1;
          let amp=pow(sin(v*PI),1.15);
          return rot(x, (t-.5)*.52+amp*(.52*sin(5.9*x+4.7*t-.7)+.14*cos(x*4+t*3)), -.16)
        },.75,.92)
      });
    }else if(index===3){
      loops(46,t=>{
        curve(104,a=>rot(.33+.76*cos(a),.405*sin(a),t),.8,.95)
      });
    }else if(index===4){
      loops(73,(_,p)=>{
        let theta=-p*TAU*1.24+.7;
        let size=Math.exp((p-1)*2.25);
        curve(80,a=>rot(size*(.94+cos(a)*.58),size*sin(a)*.34,theta),.44+.48*p,1)
      });
    }else if(index===5){
      loops(32,(_,p)=>{
        curve(140,a=>{
          let x=sin(a)**3,y=-(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))/16+.1;
          return rot(x*(.41+.59*p),y*(.41+.59*p),.6*p-.29)
        },.85,.98)
      });
    }else if(index===6){
      loops(48,(_,p)=>{
        let t=p*TAU*1.19;
        curve(72,a=>rot(.44*cos(a+t)*cos(t)+.23*cos(t)+.14*cos(a),p*1.9-1+.15*sin(a+t),.59),.82,1)
      });
    }else if(index===7){
      loops(31,(_,p)=>{
        curve(4,a=>{
          let [x,y]=rot(cos(a),sin(a),p*1.01-.4);
          return [x,y*.45+p*1.04-.52];
        },.86,.93)
      });
    }else if(index===8){
      for (let k=-2;k<=2;k++)loops(10,(_,p)=>{
        curve(95,a=>rot((.18+.16*p)*sin(a)*(1+.28*cos(a)),(.5+.5*cos(a))*(1.46-.22*abs(k)),PI+.56*k+.09*p*k),.74,1)
      })
    }else if(index===9){
      for(let dir of [0,1])loops(20,(_,p)=>{
        let r=cos(p*PI);
        curve(95,a=>rot(r*cos(a),sin(a),-.43+dir*PI/2),.6,.9)
      });
      curve(180,a=>[cos(a),sin(a)],1,1.25)
    }else{
      loops(55,(_,p)=>{
        let t=p*TAU;
        curve(100,a=>rot(.74*cos(a)+.29,.55*sin(a)+.10*sin(a*3),t+.42*sin(3*t)),.8,1)
      });
    }
    let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
    paths.forEach(path=>path.points.forEach(([x,y])=>{
      left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
    }));
    let c=document.createElement('canvas'), sz=768;
    c.width=c.height=sz;
    let ctx=c.getContext('2d');
    ctx.scale(sz/180,sz/180);
    let scale=170/Math.max(right-left,bottom-top);
    ctx.strokeStyle=palette[index][2];ctx.lineJoin='round';ctx.lineCap='round';
    for(let path of paths){
      ctx.globalAlpha=path.opacity;
      ctx.lineWidth=path.weight*.85;
      ctx.beginPath();
      for(const [x,y] of path.points)ctx.lineTo(90+scale*(x-(left+right)/2),90+scale*(y-(top+bottom)/2));
      ctx.stroke();
    }
    return cache[index]=c.toDataURL();
  }
  function texture(){
    let c=document.createElement('canvas'),s=200;c.width=c.height=s;
    let ctx=c.getContext('2d'),data=ctx.createImageData(s,s);
    for(let i=0;i<data.data.length;i+=4){
      let tone=Math.random()*255;
      data.data[i]=data.data[i+1]=data.data[i+2]=tone;data.data[i+3]=255;
    }
    ctx.putImageData(data,0,0);
    document.documentElement.style.setProperty('--paper','url('+c.toDataURL()+')');
  }
  function colors(i){
    let [a,b,c]=palette[i];
    return `--top:${a};--base:${b};--ink:${c}`
  }
  return {render,colors,texture};
})();
