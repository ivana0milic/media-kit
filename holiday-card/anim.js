const D=10, NS='http://www.w3.org/2000/svg', G='#d9b45f';
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const R=rng(7);
const snow=document.getElementById('snow');
function mk(tag,attrs,parent){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);(parent||snow).appendChild(e);return e}
const items=[], spans=[2200,2400,2600];
const dotCols=['#fff','#fff','#c9d6e8',G];
for(let i=0;i<190;i++){
  const r=[2,3,3,4,5,6,8][Math.floor(R()*7)];
  const e=mk('circle',{r,fill:dotCols[Math.floor(R()*4)],opacity:(.4+R()*.5).toFixed(2)});
  items.push({e,x:30+R()*1940,y:R()*2200,span:spans[Math.floor(R()*3)],sw:8+R()*22,waves:1+Math.floor(R()*2),ph:R()*6.28,kind:'d'});
}
function flake(r,col,w){
  const g=document.createElementNS(NS,'g');
  g.setAttribute('stroke',col);g.setAttribute('stroke-width',w);g.setAttribute('stroke-linecap','round');g.setAttribute('fill','none');
  for(let k=0;k<6;k++){const a=Math.PI/3*k,px=r*Math.cos(a),py=r*Math.sin(a);
    mk('line',{x1:0,y1:0,x2:px,y2:py},g);
    for(const [t,l] of [[.55,.3],[.8,.2]])for(const d of [-1,1]){const b=a+d*Math.PI/4;
      mk('line',{x1:px*t,y1:py*t,x2:px*t+r*l*Math.cos(b),y2:py*t+r*l*Math.sin(b)},g)}}
  return g;
}
for(let i=0;i<13;i++){
  const r=[30,40,52,66][Math.floor(R()*4)];
  const g=flake(r,R()<.5?G:'#f3d98a',Math.max(2.5,r/15));
  g.setAttribute('opacity',(.8+R()*.2).toFixed(2));snow.appendChild(g);
  items.push({e:g,x:60+R()*1880,y:R()*2300,span:2300+Math.floor(R()*3)*150,sw:25+R()*45,waves:1,ph:R()*6.28,rot:R()*60,turns:R()<.5?-1:1,kind:'f'});
}
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const eo=p=>1-Math.pow(1-p,3), eio=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
const dg=[...document.querySelectorAll('.dg')];
const starts=[0.2,0.75,1.3,1.85], dur=1.5;
const digits=document.getElementById('digits');
const fade=[['.t .cap:not(.s)',2.6],['.t .hl',3.0],['.t .r',3.4],['.t .b p:nth-child(1)',3.7],['.t .b p:nth-child(2)',4.1],['.t .b p:nth-child(3)',4.5],['.t .s',5.0],['.logo',5.5]]
  .map(([s,t])=>({e:document.querySelector(s),t}));
window.setT=function(t){
  const u=(t%D)/D;
  for(const it of items){
    const y=(it.y+u*it.span)%it.span-80;
    const x=it.x+Math.sin(u*6.2832*it.waves+it.ph)*it.sw;
    let tr=`translate(${x.toFixed(1)} ${y.toFixed(1)})`;
    if(it.kind==='f')tr+=` rotate(${(it.rot+u*360*it.turns).toFixed(1)})`;
    it.e.setAttribute('transform',tr);
    const inT=x>260&&x<1740&&y>740&&y<1620;
    const base=it.o===undefined?(it.o=parseFloat(it.e.getAttribute('opacity'))):it.o;
    it.e.setAttribute('opacity',(inT?base*0.15:base).toFixed(2));
  }
  let total=0;
  dg.forEach((el,i)=>{const p=cl((t-starts[i])/dur);total+=p;
    el.style.strokeDasharray='1 1.01';el.style.strokeDashoffset=String(1-eio(p));el.style.opacity=p>0?1:0});
  const g=cl(total/4);
  const pulse=t>3.4?.5+.5*Math.sin((t-3.4)/D*6.2832*2):.5;
  const k=g*(.75+.45*pulse);
  digits.style.filter=`drop-shadow(0 0 ${6*k}px rgba(255,235,170,${.95*k})) drop-shadow(0 0 ${22*k}px rgba(240,200,110,${.7*k})) drop-shadow(0 0 ${60*k}px rgba(217,180,95,${.45*k}))`;
  const gl=document.getElementById('globe');
  if(gl){const R=parseFloat(gl.dataset.r),th=.5+u*Math.PI/2;
    gl.style.opacity=(.2*cl((t-1.4)/1.4)).toFixed(3);
    gl.querySelectorAll('.mer').forEach((e,i)=>e.setAttribute('rx',(R*Math.abs(Math.cos(th+i*Math.PI/4))).toFixed(1)));}
  for(const f of fade){const p=eo(cl((t-f.t)/.9));f.e.style.opacity=p;f.e.style.transform=`translateY(${(1-p)*28}px)`}
};
window.setT(0);
