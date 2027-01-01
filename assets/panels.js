/* 구조 먼저 그리기 연구실 08 · 감정 세기 편 — 실험 패널 모음 (외부 라이브러리 없음) */
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
var C={teal:'#0f8f84',orange:'#e8731a',navy:'#1e2f6e',blue:'#2458d6',green:'#13733a',red:'#c9302c',purple:'#6b4fb0',grid:'#e3e8ee',muted:'#5b6874',ink:'#16212b'};
var KFONT='"IBM Plex Sans KR","Malgun Gothic","Noto Sans KR",sans-serif';
var RM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var P={};

/* ---------- 공용 도구 ---------- */
function el(tag,a,parent){var e=document.createElementNS(NS,tag);for(var k in a){if(a[k]!=null)e.setAttribute(k,a[k]);}if(parent)parent.appendChild(e);return e;}
function ktxt(p,x,y,s,a){a=a||{};var t=el('text',{x:x,y:y,'font-size':a.size||13,fill:a.fill||C.muted,'font-family':KFONT,'text-anchor':a.anchor||'start','font-weight':a.weight||'normal'},p);t.textContent=s;return t;}
function svgOf(h,W,H,label){h.innerHTML='';return el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'실험 그림: '+(label||noteOf(h))},h);}
function noteOf(h){var n=h.parentNode&&h.parentNode.querySelector('.ph small');return n?n.textContent:'';}
function canvasOf(h,W,H,mw){h.innerHTML='';var c=document.createElement('canvas');c.width=W;c.height=H;c.style.width='100%';c.style.maxWidth=(mw||W*1.2)+'px';c.style.margin='0 auto';c.style.height='auto';c.style.display='block';c.style.borderRadius='10px';c.setAttribute('role','img');c.setAttribute('aria-label','실험 그림: '+noteOf(h));h.appendChild(c);return c;}
function out(h){return h.parentNode.querySelector('.readout');}
function ctl(h){return h.parentNode.querySelector('.ctrl');}
function f2(v,d){d=d==null?2:d;if(d===0)return String(Math.round(v));var m=Math.pow(10,d);var s=(Math.round(v*m)/m).toFixed(d);s=s.replace(/\.?0+$/,'');if(s==='-0')s='0';return s;}
function num(v,d){return v<0?'−'+f2(-v,d):f2(v,d);}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function lerp(a,b,t){return a+(b-a)*t;}
function hex(c){c=c.replace('#','');return[parseInt(c.substr(0,2),16),parseInt(c.substr(2,2),16),parseInt(c.substr(4,2),16)];}
function rgb(a){return 'rgb('+a.map(function(v){return Math.round(clamp(v,0,255));}).join(',')+')';}
function mix(c1,c2,t){var a=hex(c1),b=hex(c2);return rgb([lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)]);}
function shade(c,k){var a=hex(c);return rgb([a[0]*k,a[1]*k,a[2]*k]);}
function rad(d){return d*Math.PI/180;}
function seg(h,sel,cb){var bs=ctl(h).querySelectorAll(sel);bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('on');});b.classList.add('on');cb(b);});});}
function rng(seed){var s=seed>>>0||1;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function onIn(inp,f){inp.addEventListener('input',f);}
function svgPt(s,e){var m=s.getScreenCTM().inverse();var q=s.createSVGPoint();q.x=e.clientX;q.y=e.clientY;return q.matrixTransform(m);}

function board(el_,items){el_.innerHTML=items.map(function(it){return '<div class="'+(it[2]?'good':'bad')+'"><span>'+it[0]+'</span><b>'+it[1]+'</b></div>';}).join('');}
function say(el_,lines){el_.innerHTML=lines.map(function(l){return '<div class="line"><img src="../assets/chars/'+l[0]+'_'+l[1]+'.webp" alt="" width="48" height="48"><div class="bub"><b>'+l[2]+'</b>'+l[3]+'</div></div>';}).join('');}
function missions(el_,state,touched){el_.querySelectorAll('li').forEach(function(li,i){if(touched&&state[i])li.classList.add('done');});}
var DONE={};
var PC={ink:'#3a3f47',soft:'#9aa5b1',guide:'#e0337f',paper:'#ffffff',hot:'#e8731a',fill:'#dfe6ee'};
function pth(s,d,a){a=a||{};return el('path',{d:d,fill:a.fill||'none',stroke:a.stroke||PC.ink,'stroke-width':a.w||2,'stroke-linecap':'round','stroke-linejoin':'round','stroke-dasharray':a.dash||null,opacity:a.op==null?null:a.op},s);}
function ln(s,x1,y1,x2,y2,a){a=a||{};return el('line',{x1:x1,y1:y1,x2:x2,y2:y2,stroke:a.stroke||PC.ink,'stroke-width':a.w||2,'stroke-linecap':'round','stroke-dasharray':a.dash||null,opacity:a.op==null?null:a.op},s);}
function P2(x,y){return x.toFixed(1)+','+y.toFixed(1);}
function wrapT(t,n){var out=[],cur='';t.split(' ').forEach(function(w){if((cur+' '+w).trim().length>n&&cur){out.push(cur);cur=w;}else cur=(cur?cur+' ':'')+w;});if(cur)out.push(cur);var o2=[];out.forEach(function(l){while(l.length>n+2){o2.push(l.slice(0,n));l=l.slice(n);}o2.push(l);});return o2;}
function wtxt(s,x,y,t,n,lh,a){wrapT(t,n).forEach(function(l,i){ktxt(s,x,y+i*lh,l,a);});}
function pick(h,sel){return ctl(h).querySelector(sel);}
function rv(h,name){var e=pick(h,'[name='+name+']');return e?(e.type==='checkbox'?e.checked:(e.tagName==='SELECT'?e.value:+e.value)):null;}
function allIn(h,f){ctl(h).querySelectorAll('input,select').forEach(function(i){i.addEventListener(i.tagName==='SELECT'||i.type==='checkbox'?'change':'input',f);});}
function bg(s,W,H){el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);}
function seg2(h,cb){var bs=ctl(h).querySelectorAll('button[data-v]');bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('on');});b.classList.add('on');cb(b.dataset.v);});});}
function verdict(ok,txt){return '<span style="color:'+(ok?C.green:C.red)+';font-weight:700">'+(ok?'✔ ':'⚠ ')+txt+'</span>';}
function frame(s,x,y,w,h,a){a=a||{};return el('rect',{x:x,y:y,width:w,height:h,fill:a.fill||PC.paper,stroke:a.stroke||PC.ink,'stroke-width':a.w||1.6,rx:a.rx||0},s);}
var CLIPN=0;
function clipTo(s,x,y,w,h){var id='cl'+(++CLIPN)+'_'+Math.floor(Math.random()*1e6);var d=el('defs',{},s);var c=el('clipPath',{id:id},d);el('rect',{x:x,y:y,width:w,height:h},c);return el('g',{'clip-path':'url(#'+id+')'},s);}
function arrow(s,x1,y1,x2,y2,a){a=a||{};var col=a.stroke||PC.ink,w=a.w||2.4,ang=Math.atan2(y2-y1,x2-x1),L=a.head||10;
  if(a.hollow){var nx=-Math.sin(ang)*w*1.6,ny=Math.cos(ang)*w*1.6;var bx=x2-Math.cos(ang)*L,by=y2-Math.sin(ang)*L;
    el('path',{d:'M'+P2(x1+nx,y1+ny)+' L'+P2(bx+nx,by+ny)+' L'+P2(bx+nx*2.6,by+ny*2.6)+' L'+P2(x2,y2)+' L'+P2(bx-nx*2.6,by-ny*2.6)+' L'+P2(bx-nx,by-ny)+' L'+P2(x1-nx,y1-ny)+'Z',fill:'#fff',stroke:col,'stroke-width':1.8,'stroke-linejoin':'round'},s);return;}
  ln(s,x1,y1,x2-Math.cos(ang)*L*0.6,y2-Math.sin(ang)*L*0.6,{stroke:col,w:w,dash:a.dash});
  el('path',{d:'M'+P2(x2,y2)+' L'+P2(x2-Math.cos(ang-0.45)*L,y2-Math.sin(ang-0.45)*L)+' L'+P2(x2-Math.cos(ang+0.45)*L,y2-Math.sin(ang+0.45)*L)+'Z',fill:col},s);}
/* ===================== 몸 엔진 (14 몸 부품 편) =====================
   마네킹(정면) · 손(손바닥 쪽) · 발(정면) 을 값으로 그린다. 모든 실험 패널이 이 엔진을 쓴다. 값은 설명용 예시값. */
var BC={ink:'#2f3540',skin:'#fff3ea',skin2:'#f6dccb',line:'#3a3f47',guide:'#e0337f',blue:'#2f6fd6',box:'#e9eef5',boxd:'#c9d3df',sil:'#2b3038'};
function lab(s,x,y,t,o){o=o||{};ktxt(s,x,y,t,{size:o.size||13,anchor:o.anchor||'middle',fill:o.fill||C.ink,weight:o.weight||'bold'});}
function rot(x,y,a){var c=Math.cos(rad(a)),n=Math.sin(rad(a));return [x*c-y*n,x*n+y*c];}
function lerp2(a,b,t){return [lerp(a[0],b[0],t),lerp(a[1],b[1],t)];}
function addp(p,q){return [p[0]+q[0],p[1]+q[1]];}
function polar(p,len,ang){/* ang: 0 = 아래, 양수 = 보는 사람 오른쪽으로 돈다 */return [p[0]+Math.sin(rad(ang))*len,p[1]+Math.cos(rad(ang))*len];}
function capsule(s,pts,w,fill,stroke,sw){var d='M'+pts.map(function(p){return P2(p[0],p[1]);}).join(' L');
  el('path',{d:d,fill:'none',stroke:stroke||BC.line,'stroke-width':w+(sw||2.2)*2,'stroke-linecap':'round','stroke-linejoin':'round'},s);
  el('path',{d:d,fill:'none',stroke:fill||BC.skin,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'},s);}
function ring(s,a,b,w,t,col){/* 선분 a-b 위 t 지점에 둥근 고리 보조선 */var x=lerp(a[0],b[0],t),y=lerp(a[1],b[1],t);var ang=Math.atan2(b[1]-a[1],b[0]-a[0]);var nx=-Math.sin(ang)*w/2,ny=Math.cos(ang)*w/2,dx=Math.cos(ang)*w*0.18,dy=Math.sin(ang)*w*0.18;
  pth(s,'M'+P2(x+nx,y+ny)+' Q'+P2(x+dx,y+dy)+' '+P2(x-nx,y-ny),{stroke:col||BC.guide,w:1.4});}
function quad(s,pts,fill,stroke,w){return el('path',{d:'M'+pts.map(function(p){return P2(p[0],p[1]);}).join(' L')+'Z',fill:fill||BC.box,stroke:stroke||BC.line,'stroke-width':w||1.8,'stroke-linejoin':'round'},s);}
function boxLimb(s,a,b,w0,w1,fill){var ang=Math.atan2(b[1]-a[1],b[0]-a[0]);var nx=-Math.sin(ang),ny=Math.cos(ang);
  quad(s,[[a[0]+nx*w0/2,a[1]+ny*w0/2],[b[0]+nx*w1/2,b[1]+ny*w1/2],[b[0]-nx*w1/2,b[1]-ny*w1/2],[a[0]-nx*w0/2,a[1]-ny*w0/2]],fill||BC.box);
  el('ellipse',{cx:b[0],cy:b[1],rx:w1/2,ry:w1/5,transform:'rotate('+(ang*180/Math.PI-90)+' '+b[0]+' '+b[1]+')',fill:BC.boxd,stroke:BC.line,'stroke-width':1.2},s);}
function jointDot(s,p,r,col){el('circle',{cx:p[0],cy:p[1],r:r,fill:'#fff',stroke:col||BC.line,'stroke-width':1.8},s);}
function headShape(s,c,w,h,tilt,o){o=o||{};var g=el('g',{transform:'rotate('+(tilt||0)+' '+c[0]+' '+c[1]+')'},s);
  var col=o.sil?BC.sil:BC.skin;el('ellipse',{cx:c[0],cy:c[1],rx:w/2,ry:h/2,fill:col,stroke:o.sil?BC.sil:BC.line,'stroke-width':2},g);
  if(!o.sil&&o.cross!==false){ln(g,c[0],c[1]-h/2,c[0],c[1]+h/2,{stroke:BC.guide,w:1.2,op:0.8});ln(g,c[0]-w/2,c[1]+h*(o.eye||0.08),c[0]+w/2,c[1]+h*(o.eye||0.08),{stroke:BC.guide,w:1.2,op:0.8});}
  if(o.mark)hairMark(g,c,w,h,o.mark);return g;}
function hairMark(g,c,w,h,m){/* 캐릭터 고정값을 아주 작게: 하루 번 둘, 모아 리본(왼쪽 귀 = 보는 사람 오른쪽), 박사 안경 */
  if(m==='haru'){el('circle',{cx:c[0]-w*0.22,cy:c[1]-h*0.5,r:w*0.13,fill:'#f2a7c3',stroke:BC.line,'stroke-width':1.2},g);el('circle',{cx:c[0]+w*0.22,cy:c[1]-h*0.5,r:w*0.13,fill:'#f2a7c3',stroke:BC.line,'stroke-width':1.2},g);ln(g,c[0],c[1]-h*0.45,c[0],c[1]-h*0.2,{stroke:'#26306b',w:2.4});}
  if(m==='moa'){el('path',{d:'M'+P2(c[0]+w*0.45,c[1]-h*0.18)+' l8,-6 l0,12 z M'+P2(c[0]+w*0.45,c[1]-h*0.18)+' l-8,-6 l0,12 z',fill:'#fff',stroke:BC.line,'stroke-width':1.2},g);}
  if(m==='doctor'){el('rect',{x:c[0]-w*0.38,y:c[1]-h*0.02,width:w*0.32,height:h*0.14,fill:'none',stroke:C.teal,'stroke-width':1.8,rx:2},g);el('rect',{x:c[0]+w*0.06,y:c[1]-h*0.02,width:w*0.32,height:h*0.14,fill:'none',stroke:C.teal,'stroke-width':1.8,rx:2},g);}
  if(m==='sia'){el('path',{d:'M'+P2(c[0]-w*0.5,c[1])+' Q'+P2(c[0],c[1]-h*0.75)+' '+P2(c[0]+w*0.5,c[1]),fill:'none',stroke:'#20232b','stroke-width':3},g);}}

/* ---------- 마네킹: o = {x, top, T(키 px), heads(등신), sh(어깨너비, 머리 몇 개), hip(골반너비, 머리 몇 개), type, pose, mark, sil}
   pose = {tilt 어깨선 기울기, ptilt 골반선 기울기, shift S자 정도(−1~1), aL·eL 왼팔(보는 사람 왼쪽) 어깨·팔꿈치, aR·eR, lL·kL 왼다리, lR·kR, head 고개 기울기, lean 몸통 앞뒤(정면에선 무시)} */
function figPts(o){var T=o.T,hd=o.heads,Hh=T/hd,top=o.top,x=o.x,po=o.pose||{};var chibi=hd<4.5;
  var headH=Hh,headW=Hh*(chibi?1.02:0.78);
  var shY=top+Hh*(chibi?1.04:1.32),crY=chibi?top+Hh+(T-Hh)*(o.crot||0.5):top+T*(o.crot||0.5),gY=top+T;
  var shift=(po.shift||0)*Hh*0.32;
  var chestC=[x+shift,shY+(crY-shY)*0.22],pelvC=[x-shift*0.8,crY-(crY-shY)*0.12];
  var sw=(o.sh||1.4)*Hh,hw=(o.hip||1.35)*Hh*0.56,hwo=(o.hip||1.35)*Hh;
  var shL=addp(chestC,rot(-sw/2,-(chestC[1]-shY),po.tilt||0)),shR=addp(chestC,rot(sw/2,-(chestC[1]-shY),po.tilt||0));
  var hL=addp(pelvC,rot(-hw/2,(crY-pelvC[1])*0.2,po.ptilt||0)),hR=addp(pelvC,rot(hw/2,(crY-pelvC[1])*0.2,po.ptilt||0));
  var neck=[lerp(shL[0],shR[0],0.5),Math.min(shL[1],shR[1])-Hh*0.12];
  var headC=[neck[0]+(po.headX||0)*Hh,top+headH/2+(neck[1]-Hh*0.12-(top+headH))];headC[1]=Math.min(headC[1],neck[1]-headH*0.42);
  var ua=(crY-shY)*(chibi?0.5:0.52)*(o.arm||1),fa=ua,hand=Hh*(chibi?0.32:0.62);
  var aL=po.aL||8,aR=po.aR||8;var elL=polar(shL,ua,-aL),elR=polar(shR,ua,aR);var wrL=polar(elL,fa,-(aL+(po.eL||0))),wrR=polar(elR,fa,aR+(po.eR||0));
  var haL=polar(wrL,hand,-(aL+(po.eL||0))),haR=polar(wrR,hand,aR+(po.eR||0));
  var leg=gY-Hh*(chibi?0.12:0.2)-hL[1],th=leg*0.5,sh2=leg*0.5;
  var kL=polar(hL,th,-(po.lL||3)),kR=polar(hR,th,po.lR||3);var anL=polar(kL,sh2,-((po.lL||3)+(po.kL||0))),anR=polar(kR,sh2,(po.lR||3)+(po.kR||0));
  var wa=(o.waist||0.72);var wL=addp(lerp2(chestC,pelvC,0.62),rot(-hwo*wa/2,0,((po.tilt||0)+(po.ptilt||0))/2)),wR=addp(lerp2(chestC,pelvC,0.62),rot(hwo*wa/2,0,((po.tilt||0)+(po.ptilt||0))/2));
  var oL=addp(pelvC,rot(-hwo/2,(crY-pelvC[1])*0.05,po.ptilt||0)),oR=addp(pelvC,rot(hwo/2,(crY-pelvC[1])*0.05,po.ptilt||0));
  return {wL:wL,wR:wR,oL:oL,oR:oR,Hh:Hh,headC:headC,headW:headW,headH:headH,neck:neck,shL:shL,shR:shR,chestC:chestC,pelvC:pelvC,hL:hL,hR:hR,elL:elL,elR:elR,wrL:wrL,wrR:wrR,haL:haL,haR:haR,kL:kL,kR:kR,anL:anL,anR:anR,crY:crY,gY:gY,shY:shY,chibi:chibi,tilt:po.head||0,tipL:po.tipL,tipR:po.tipR};}
function foot(s,an,Hh,side,o){o=o||{};var L=Hh*0.36,dir=side<0?-1:1;var lift=o.tip?-Hh*0.1:0;
  var d='M'+P2(an[0]-L*0.32,an[1]-3)+' Q'+P2(an[0]+L*0.6*dir,an[1]+Hh*0.02+lift)+' '+P2(an[0]+L*0.55*dir,an[1]+Hh*0.15+lift)+' L'+P2(an[0]-L*0.35*dir,an[1]+Hh*0.15+lift*0.4)+' Q'+P2(an[0]-L*0.45*dir,an[1]+Hh*0.05)+' '+P2(an[0]-L*0.32,an[1]-3)+'Z';
  el('path',{d:d,fill:o.sil?BC.sil:(o.box?BC.box:BC.skin),stroke:o.sil?BC.sil:BC.line,'stroke-width':1.8,'stroke-linejoin':'round'},s);}
function figure(s,o){var p=figPts(o),t=o.type||'plain',Hh=p.Hh,sil=t==='sil';var lw=p.chibi?(o.T-Hh)*0.12:Hh*0.26,fill=sil?BC.sil:BC.skin,stk=sil?BC.sil:BC.line;
  var torso=[p.shL,p.shR,p.wR,p.oR,[p.hR[0],p.crY-Hh*0.02],[p.pelvC[0],p.crY+Hh*0.06],[p.hL[0],p.crY-Hh*0.02],p.oL,p.wL];
  function L4(i){return [[p.shL,p.elL,p.wrL],[p.shR,p.elR,p.wrR],[p.hL,p.kL,p.anL],[p.hR,p.kR,p.anR]][i];}
  function limb(i){var L=L4(i);
      if(t==='box'){boxLimb(s,L[0],L[1],lw*1.1,lw*0.9);boxLimb(s,L[1],L[2],lw*0.9,lw*0.7);jointDot(s,L[1],lw*0.42);}
      else if(t==='bone'){ln(s,L[0][0],L[0][1],L[1][0],L[1][1],{w:2.2});ln(s,L[1][0],L[1][1],L[2][0],L[2][1],{w:2.2});jointDot(s,L[0],lw*0.34);jointDot(s,L[1],lw*0.34);jointDot(s,L[2],lw*0.26);}
      else{capsule(s,[L[0],L[1],L[2]],i<2?lw*0.82:lw*1.05,fill,stk,sil?0:2);
        if(t==='balance'){[0.35,0.7].forEach(function(tt){ring(s,L[0],L[1],i<2?lw*0.82:lw*1.05,tt);ring(s,L[1],L[2],i<2?lw*0.8:lw,tt);});jointDot(s,L[1],lw*0.36);}}
      if(i<2){var H=i?[p.wrR,p.haR]:[p.wrL,p.haL];if(t==='bone')el('ellipse',{cx:lerp(H[0][0],H[1][0],0.5),cy:lerp(H[0][1],H[1][1],0.5),rx:lw*0.32,ry:Hh*0.2,fill:'#fff',stroke:BC.line,'stroke-width':1.6},s);else capsule(s,[H[0],H[1]],lw*0.7,fill,stk,sil?0:1.8);}
      else foot(s,i===2?p.anL:p.anR,Hh,i===2?-1:1,{sil:sil,box:t==='box',tip:i===2?p.tipL:p.tipR});}
  function legs(){limb(2);limb(3);}function arms(){limb(0);limb(1);}function limbs(){legs();arms();}
  if(t==='bone'){ln(s,p.neck[0],p.neck[1],p.pelvC[0],p.pelvC[1],{w:2.2});ln(s,p.shL[0],p.shL[1],p.shR[0],p.shR[1],{w:2.2});ln(s,p.hL[0],p.hL[1],p.hR[0],p.hR[1],{w:2.2});
    heart(s,p.chestC[0],p.chestC[1]+Hh*0.12,Hh*0.62,false);heart(s,p.pelvC[0],p.pelvC[1]-Hh*0.04,Hh*0.52,true);limbs();}
  else if(t==='box'){legs();var mid=[lerp(p.shL[0],p.hL[0],0.6),lerp(p.shL[1],p.hL[1],0.6)],mid2=[lerp(p.shR[0],p.hR[0],0.6),lerp(p.shR[1],p.hR[1],0.6)];
    quad(s,[p.shL,p.shR,mid2,mid]);quad(s,[[mid[0]+2,mid[1]+Hh*0.06],[mid2[0]-2,mid2[1]+Hh*0.06],p.hR,[p.pelvC[0],p.crY+Hh*0.04],p.hL]);
    quad(s,[p.shR,[p.shR[0]+lw*0.35,p.shR[1]+Hh*0.12],[mid2[0]+lw*0.3,mid2[1]],mid2],BC.boxd);
    ln(s,lerp(p.shL[0],p.shR[0],0.5),p.shL[1],lerp(mid[0],mid2[0],0.5),mid[1],{stroke:BC.guide,w:1.2});ln(s,lerp(p.shL[0],mid[0],0.5),lerp(p.shL[1],mid[1],0.5),lerp(p.shR[0],mid2[0],0.5),lerp(p.shR[1],mid2[1],0.5),{stroke:BC.guide,w:1.2});arms();}
  else{legs();el('path',{d:'M'+torso.map(function(q){return P2(q[0],q[1]);}).join(' L')+'Z',fill:fill,stroke:stk,'stroke-width':2.2,'stroke-linejoin':'round'},s);
    if(t==='balance'){var a=[lerp(p.shL[0],p.hL[0],0.42),lerp(p.shL[1],p.hL[1],0.42)],b=[lerp(p.shR[0],p.hR[0],0.42),lerp(p.shR[1],p.hR[1],0.42)],c2=[lerp(p.shL[0],p.hL[0],0.7),lerp(p.shL[1],p.hL[1],0.7)],d2=[lerp(p.shR[0],p.hR[0],0.7),lerp(p.shR[1],p.hR[1],0.7)];
      pth(s,'M'+P2(a[0],a[1])+' Q'+P2((a[0]+b[0])/2,(a[1]+b[1])/2+Hh*0.12)+' '+P2(b[0],b[1]),{stroke:BC.guide,w:1.4});pth(s,'M'+P2(c2[0],c2[1])+' Q'+P2((c2[0]+d2[0])/2,(c2[1]+d2[1])/2+Hh*0.1)+' '+P2(d2[0],d2[1]),{stroke:BC.guide,w:1.4});
      ln(s,p.neck[0],p.neck[1]+Hh*0.12,p.pelvC[0],p.crY,{stroke:BC.guide,w:1.2,op:0.8});}
    arms();}
  capsule(s,[[p.neck[0],p.neck[1]-Hh*0.08],[p.neck[0],p.neck[1]+Hh*0.12]],lw*0.62,fill,stk,sil?0:2);
  headShape(s,p.headC,p.headW,p.headH,p.tilt,{sil:sil,mark:o.mark,cross:t!=='sil'});
  return p;}
function heart(s,x,y,w,inv){var h=w*0.8,k=inv?-1:1;var d='M'+P2(x,y-k*h*0.25)+' C'+P2(x-w*0.15,y-k*h*0.62)+' '+P2(x-w*0.55,y-k*h*0.45)+' '+P2(x-w*0.45,y)+' C'+P2(x-w*0.35,y+k*h*0.3)+' '+P2(x-w*0.1,y+k*h*0.42)+' '+P2(x,y+k*h*0.55)+' C'+P2(x+w*0.1,y+k*h*0.42)+' '+P2(x+w*0.35,y+k*h*0.3)+' '+P2(x+w*0.45,y)+' C'+P2(x+w*0.55,y-k*h*0.45)+' '+P2(x+w*0.15,y-k*h*0.62)+' '+P2(x,y-k*h*0.25)+'Z';
  el('path',{d:d,fill:'#d7dde5',stroke:BC.line,'stroke-width':1.8},s);}
function axisLine(s,p,col){var a=[p.headC[0],p.headC[1]],b=p.chestC,c=[p.pelvC[0],p.pelvC[1]],d=[(p.anL[0]+p.anR[0])/2,(p.anL[1]+p.anR[1])/2];
  pth(s,'M'+P2(a[0],a[1])+' C'+P2(b[0],b[1])+' '+P2(c[0],c[1])+' '+P2(d[0],d[1]),{stroke:col||C.blue,w:3.2,op:0.85});}
function headStack(s,x,top,Hh,n,col){for(var i=0;i<Math.ceil(n);i++){var hh=Math.min(1,n-i);el('ellipse',{cx:x,cy:top+Hh*i+Hh*hh/2,rx:Hh*0.36,ry:Hh*hh/2-1,fill:'none',stroke:col||C.green,'stroke-width':1.6},s);ktxt(s,x,top+Hh*i+Hh*hh/2+4,String(i+1),{size:11,anchor:'middle',fill:col||C.green});}}

/* ---------- 손 (손바닥 쪽, 엄지가 보는 사람 왼쪽): o = {w 손바닥 가로/세로, fl 가운뎃손가락/손바닥, seg 손가락 마디 비, tr 엄지 마디 비(뿌리→끝), spread 벌림, male, mitten, grid, round} */
var FINF=[0.9,1,0.94,0.74],ARCH=[0.06,0,0.04,0.13];
function handPts(cx,wy,Lp,o){var pw=Lp*(o.w||0.86),top=wy-Lp,left=cx-pw/2,Lm=Lp*(o.fl||0.95);var seg=o.seg||[1,1,1],ss=seg[0]+seg[1]+seg[2];var F=[];
  for(var i=0;i<4;i++){var bx=left+(i+0.5)*pw/4,by=top+ARCH[i]*Lp*(o.arch==null?1:o.arch)+(o.fdrop||0)*Lp;var L=Lm*FINF[i]*(i===3&&o.pinky?o.pinky:1)*(i===1&&o.mid?o.mid:1);var ang=180-(i-1.4)*(o.spread==null?4:o.spread);
    var j1=polar([bx,by],L*seg[0]/ss,ang),j2=polar(j1,L*seg[1]/ss,ang),tip=polar(j2,L*seg[2]/ss,ang);F.push({b:[bx,by],j1:j1,j2:j2,tip:tip,w:pw/4*(o.male?0.86:0.8)});}
  var tr=o.tr||[2,1,1],ts=tr[0]+tr[1]+tr[2],TL=Lp*(o.tl||1.05),ta=180+(o.thumbAng==null?28:o.thumbAng);var tb=[left+pw*0.16,wy-Lp*0.2];
  var t1=polar(tb,TL*tr[0]/ts,ta),t2=polar(t1,TL*tr[1]/ts,ta-8),tt=polar(t2,TL*tr[2]/ts,ta-14);
  return {pw:pw,top:top,left:left,F:F,T:{b:tb,j1:t1,j2:t2,tip:tt,w:pw*0.28}};}
function hand(s,cx,wy,Lp,o){o=o||{};var h=handPts(cx,wy,Lp,o),r=(o.round==null?0.5:o.round)*h.pw*0.32;
  /* 손목 */capsule(s,[[cx,wy+Lp*0.3],[cx,wy-2]],h.pw*(o.male?0.62:0.52),BC.skin,BC.line,2);
  /* 엄지 */capsule(s,[h.T.b,h.T.j1,h.T.j2,h.T.tip],h.T.w,BC.skin,BC.line,2);
  if(o.mitten){var a=h.F[0],d=h.F[3];var tipY=Math.min.apply(null,h.F.map(function(f){return f.tip[1];}));
    el('path',{d:'M'+P2(a.b[0]-a.w/2,a.b[1]+4)+' L'+P2(a.tip[0]-a.w/2,a.tip[1]+a.w*0.3)+' Q'+P2(cx,tipY-Lp*0.25)+' '+P2(d.tip[0]+d.w/2,d.tip[1]+d.w*0.3)+' L'+P2(d.b[0]+d.w/2,d.b[1]+4)+'Z',fill:BC.skin,stroke:BC.line,'stroke-width':2.2},s);
    h.F.forEach(function(f,i){if(i)ln(s,(h.F[i-1].b[0]+f.b[0])/2,(h.F[i-1].b[1]+f.b[1])/2,(h.F[i-1].tip[0]+f.tip[0])/2,(h.F[i-1].tip[1]+f.tip[1])/2+6,{stroke:BC.guide,w:1.3,op:0.9});});}
  else h.F.forEach(function(f){capsule(s,[f.b,f.j1,f.j2,f.tip],f.w,BC.skin,BC.line,2);});
  el('rect',{x:h.left,y:h.top,width:h.pw,height:Lp,rx:r,ry:r,fill:BC.skin,stroke:BC.line,'stroke-width':2.2},s);
  if(o.grid){[1,2].forEach(function(k){ln(s,h.left+3,h.top+Lp*k/3,h.left+h.pw-3,h.top+Lp*k/3,{stroke:C.blue,w:1.5});});[1,2].forEach(function(k){ln(s,h.left+h.pw*k/3,h.top+Lp/3,h.left+h.pw*k/3,h.top+Lp-3,{stroke:C.blue,w:1.5});});}
  if(o.joints&&!o.mitten){var rows=[['b',BC.blue],['j1',C.purple],['j2',BC.guide]];rows.forEach(function(rw){var pts=h.F.map(function(f){return f[rw[0]];});pth(s,'M'+pts.map(function(q){return P2(q[0],q[1]);}).join(' L'),{stroke:rw[1],w:2.4,op:0.9});pts.forEach(function(q){el('circle',{cx:q[0],cy:q[1],r:3.2,fill:rw[1]},s);});});}
  return h;}
/* ===================== 실험 패널 1~4부 (14 몸 부품 편) ===================== */
function V(h){var v={};ctl(h).querySelectorAll('input,select').forEach(function(i){v[i.name]=i.type==='checkbox'?i.checked:(i.tagName==='SELECT'?i.value:+i.value);});return v;}
function okRow(s,x,y,t,ok){ktxt(s,x,y,(ok?'✔ ':'✘ ')+t,{size:12.5,fill:ok?C.green:C.red,weight:'bold'});}
function bar(s,x,y,w,lab_,v,mn,mx,good,txt){ktxt(s,x,y-6,lab_,{size:12,fill:C.muted,weight:'bold'});el('rect',{x:x,y:y,width:w,height:12,rx:6,fill:'#e9edf2'},s);
  if(good)el('rect',{x:x+w*(good[0]-mn)/(mx-mn),y:y,width:w*(good[1]-good[0])/(mx-mn),height:12,rx:4,fill:'#d6f0dd'},s);
  var t=clamp((v-mn)/(mx-mn),0,1);el('rect',{x:x,y:y,width:w*t,height:12,rx:6,fill:C.teal,opacity:0.8},s);ktxt(s,x+w+6,y+11,txt,{size:12,fill:C.ink,weight:'bold'});}
function panelOf(h,W,H,draw){function go(){var s=svgOf(h,W,H);bg(s,W,H);var t=draw(s,V(h));out(h).innerHTML=t||'';}allIn(h,go);go();}

/* ---------- 1부 손 ---------- */
P.p1_mitten=function(h){panelOf(h,560,330,function(s,v){var m=v.sex==='m';var tr=String(v.tr).split('').map(Number);
  hand(s,170,250,118*(m?1.04:1),{w:m?0.92:0.84,round:m?0.18:0.62,fl:v.fl,male:m,mitten:v.mitten,grid:v.grid,tr:tr,spread:v.mitten?0:4});
  lab(s,170,318,v.mitten?'미톤 덩어리로 본 손':'손가락을 나눈 손');
  var r=v.fl;bar(s,330,48,150,'손가락 ÷ 손바닥',r,0.6,1.3,[0.85,1.05],f2(r,2));
  var tsum=tr[0]+tr[1]+tr[2];ktxt(s,330,100,'엄지 마디(뿌리→끝)',{size:12,fill:C.muted,weight:'bold'});
  tr.forEach(function(k,i){el('rect',{x:330+[0,tr[0],tr[0]+tr[1]].map(function(q){return q*150/tsum;})[i],y:108,width:k*150/tsum-2,height:14,rx:4,fill:[C.blue,C.purple,BC.guide][i],opacity:0.75},s);});
  ktxt(s,486,120,tr.join(' : '),{size:12,fill:C.ink,weight:'bold'});
  var okF=r>=0.85&&r<=1.05,okT=v.tr==211;okRow(s,330,160,'손가락 길이가 손바닥과 비슷',okF);okRow(s,330,184,'엄지 = 2 : 1 : 1 (뿌리가 가장 김)',okT);okRow(s,330,208,'손바닥 3등분 선으로 자리 잡기',v.grid);
  ktxt(s,330,248,m?'남성: 세로로 길고 네모나게':'여성·중성: 둥글고 곡선으로',{size:12.5,fill:C.navy,weight:'bold'});
  var L=8;return '<b>엄지</b>: 길이 '+L+' cm라면 뿌리 '+f2(L*tr[0]/tsum,1)+' · 가운데 '+f2(L*tr[1]/tsum,1)+' · 끝 '+f2(L*tr[2]/tsum,1)+' cm ('+tr.join(':')+'). <b>손가락 ÷ 손바닥</b> = '+f2(r,2)+(okF?' — 자연스러운 범위(0.85~1.05).':' — '+(r<0.85?'손가락이 짧아 뭉툭해 보입니다.':'손가락이 길어 가늘고 늘어져 보입니다.'))+(v.mitten?' 네 손가락을 한 덩어리(미톤)로 보면 실루엣이 먼저 잡힙니다.':'');});};

P.p1_joint=function(h){panelOf(h,560,330,function(s,v){
  var hp=hand(s,140,268,104,{mid:v.mid,pinky:v.pinky,arch:v.arch?1:0,joints:true,spread:5});lab(s,140,318,'관절 세 줄: 끝(빨강)·가운데(보라)·뿌리(파랑)');
  var tips=hp.F.map(function(f){return f.j2[1];}),midTop=tips[1]<=Math.min(tips[0],tips[2],tips[3])+0.5;var mpArch=v.arch;
  /* 옆에서 본 손가락: 세 마디 1:1:1 */
  var base=[330,190],L=[54,40,30],angs=[90+0,0,0],b=[v.b1,v.b2,v.b3],pts=[base],a=90;
  for(var i=0;i<3;i++){a=a-b[i];pts.push(polar(pts[i],L[i],a));}
  capsule(s,[[270,190],base],34,BC.skin,BC.line,2);capsule(s,pts,22,BC.skin,BC.line,2);
  /* 관절의 주름선 = 두 마디가 만나는 각의 이등분선 */
  var lines=[];for(var j=0;j<3;j++){var p=pts[j],dirIn=j===0?90:90-[0,b[0],b[0]+b[1]][j]+0,dIn=j===0?90:(90-(b[0]+(j>1?b[1]:0)));
    var aPrev=j===0?90:90-[0,b[0],b[0]+b[1]][j]; }
  var segA=[90-b[0],90-b[0]-b[1],90-b[0]-b[1]-b[2]],prevA=[90,90-b[0],90-b[0]-b[1]];
  for(var k=0;k<3;k++){var mid=(segA[k]+prevA[k])/2+90,p0=pts[k];var d=[Math.sin(rad(mid)),Math.cos(rad(mid))];lines.push([p0,d]);
    ln(s,p0[0]-d[0]*120,p0[1]-d[1]*120,p0[0]+d[0]*120,p0[1]+d[1]*120,{stroke:[C.blue,C.purple,BC.guide][k],w:1.6,op:0.85,dash:'5 4'});}
  function inter(A,B){var x1=A[0][0],y1=A[0][1],dx1=A[1][0],dy1=A[1][1],x2=B[0][0],y2=B[0][1],dx2=B[1][0],dy2=B[1][1];var den=dx1*dy2-dy1*dx2;if(Math.abs(den)<1e-6)return null;var t=((x2-x1)*dy2-(y2-y1)*dx2)/den;return [x1+dx1*t,y1+dy1*t];}
  var i1=inter(lines[0],lines[1]),i2=inter(lines[1],lines[2]);var spread=(i1&&i2)?Math.hypot(i1[0]-i2[0],i1[1]-i2[1]):999;var same=b.every(function(x){return x>=0;})&&b.some(function(x){return x>5;});
  [i1,i2].forEach(function(q){if(q&&q[0]>200&&q[0]<560&&q[1]>0&&q[1]<330)el('circle',{cx:q[0],cy:q[1],r:4.5,fill:C.orange},s);});
  lab(s,420,318,'옆에서 본 손가락 · 주름선(점선)이 모이나');
  var conv=same&&spread<40;
  return '<b>앞에서 본 손</b>: 끝·가운데 관절 줄이 '+(midTop?'산 모양(가운뎃손가락이 꼭대기)':'산 모양이 아님 — 가운뎃손가락을 늘려 보세요')+', 뿌리 관절은 '+(mpArch?'아치를 그립니다.':'일자 — 뿌리를 아치로 켜 보세요.')+'<br><b>옆에서 본 손가락</b>: 주름선이 만나는 두 점 사이 '+(spread>500?'(평행 — 만나지 않음)':f2(spread,0)+'px')+' → '+(conv?'한곳으로 모입니다(부채꼴로 굽음).':same?'아직 넓게 흩어집니다 — 세 관절을 비슷하게 굽혀 보세요.':'흩어집니다 — 반대로 꺾인 관절이 있어 어색합니다.');});};

P.p1_fist=function(h){panelOf(h,560,330,function(s,v){var cx=170,top=110,w=150,hh=120;
  capsule(s,[[cx,top+hh+48],[cx,top+hh+6]],62,BC.skin,BC.line,2);
  el('rect',{x:cx-w/2,y:top,width:w,height:hh,rx:26,fill:BC.skin,stroke:BC.line,'stroke-width':2.2},s);
  var drop=[0,0,0.2,0.55].map(function(k){return k*v.stag*26+(k>0.5?v.grip*10:0);});
  for(var i=0;i<4;i++){var x=cx-w/2+8+i*(w-16)/4,ww=(w-16)/4-3;var y=top+18+drop[i];
    el('rect',{x:x,y:y,width:ww,height:hh-30,rx:12,fill:BC.skin,stroke:BC.line,'stroke-width':1.8},s);
    el('ellipse',{cx:x+ww/2,cy:y+2,rx:ww/2-2,ry:8,fill:'#f6dccb',stroke:BC.line,'stroke-width':1.6},s);
    ln(s,x+3,y+(hh-30)*0.55,x+ww-3,y+(hh-30)*0.55,{w:1.2,op:0.7});}
  pth(s,'M'+[0,1,2,3].map(function(i){return P2(cx-w/2+8+i*(w-16)/4+(w-16)/8,top+20+drop[i]);}).join(' L'),{stroke:C.blue,w:2.6});
  if(v.thumb==='in'){capsule(s,[[cx-w/2-6,top+hh-10],[cx-w/2+30,top+hh*0.62],[cx+8,top+hh*0.55]],30,BC.skin,BC.line,2);}
  else{capsule(s,[[cx-w/2-6,top+hh-10],[cx-w/2-34,top+hh*0.4],[cx-w/2-46,top+hh*0.15]],30,BC.skin,BC.line,2);}
  if(v.pinkytip){el('ellipse',{cx:cx+w/2-18,cy:top+hh+4,rx:13,ry:8,fill:'#f6dccb',stroke:BC.line,'stroke-width':1.6},s);}
  lab(s,cx,318,'주먹 (손등 쪽)');
  var okS=v.stag>=0.3&&v.stag<=0.9,okT=v.thumb==='in',okP=!v.pinkytip;var n=[okS,okT,okP].filter(Boolean).length;
  okRow(s,340,70,'뿌리 관절 줄이 살짝 엇갈림',okS);okRow(s,340,96,'엄지가 안쪽으로(검지 위)',okT);okRow(s,340,122,'새끼손가락 끝이 안으로 숨음',okP);
  bar(s,340,170,150,'꽉 쥔 주먹으로 읽힘',n/3,0,1,[0.99,1],n+' / 3');
  ktxt(s,340,222,'새끼 뿌리 관절이 내려간 양',{size:12,fill:C.muted,weight:'bold'});ktxt(s,340,242,f2(0.55*v.stag*26+v.grip*10,1)+' px (쥐는 힘 '+f2(v.grip,1)+')',{size:12.5,fill:C.ink,weight:'bold'});
  return n===3?'<b>꽉 쥔 주먹</b> — 뿌리 관절 줄이 살짝 엇갈리고, 엄지는 안쪽, 새끼손가락 끝은 숨었습니다. 힘을 줄수록 새끼 쪽 뿌리 관절이 내려갑니다.':'<b>"이마이치(아쉬운)" 주먹</b> — '+(!okS?(v.stag<0.3?'뿌리 관절 줄이 일자라 판처럼 보입니다. ':'엇갈림이 너무 커 손이 비틀려 보입니다. '):'')+(!okT?'엄지가 바깥을 향해 힘이 빠져 보입니다. ':'')+(!okP?'새끼손가락 끝이 보여 덜 쥔 것처럼 보입니다.':'');});};

P.p1_hold=function(h){panelOf(h,560,330,function(s,v){var two=v.way==='two';var mx=250,my=110;
  el('rect',{x:mx,y:my,width:120,height:130,rx:10,fill:'#fff',stroke:BC.line,'stroke-width':2.2},s);el('ellipse',{cx:mx+60,cy:my,rx:60,ry:10,fill:'#f2f4f7',stroke:BC.line,'stroke-width':2},s);
  pth(s,'M'+P2(mx,my+32)+' C'+P2(mx-56,my+30)+' '+P2(mx-56,my+104)+' '+P2(mx,my+100),{w:9,stroke:BC.line});pth(s,'M'+P2(mx,my+32)+' C'+P2(mx-56,my+30)+' '+P2(mx-56,my+104)+' '+P2(mx,my+100),{w:5,stroke:'#fff'});
  var fw=v.long?11:15,fl=v.long?1.25:1;
  if(two){[-1,1].forEach(function(sd){var bx=sd<0?mx-6:mx+126;for(var i=0;i<4;i++){var y=my+30+i*24;capsule(s,[[bx-sd*34,y+10],[bx+sd*6,y],[bx+sd*(-40*fl)+sd*6,y-4]].map(function(q){return [q[0]+(sd>0?-0:0),q[1]];}),fw,BC.skin,BC.line,1.8);}});
    capsule(s,[[mx-44,my+150],[mx+10,my+128]],22,BC.skin,BC.line,2);capsule(s,[[mx+164,my+150],[mx+110,my+128]],22,BC.skin,BC.line,2);}
  else{var n=v.n;for(var i=0;i<4;i++){var y=my+40+i*(fw+5);var inside=i<n;var x0=mx-40;
      if(i===3&&v.pinky&&n<4){capsule(s,[[x0-20,my+112],[mx-30,my+108]],fw,BC.skin,BC.line,1.8);continue;}
      capsule(s,inside?[[x0-26,y],[mx+6,y],[mx+6,y+fw*0.6]]:[[x0-26,y+16],[x0+4,y+22],[x0+8*fl,y+30]],fw,BC.skin,BC.line,1.8);}
    capsule(s,[[mx-70,my+36],[mx-36,my+18],[mx-8,my+22]],fw+3,BC.skin,BC.line,1.8);
    capsule(s,[[mx-140,my+150],[mx-70,my+80]],34,BC.skin,BC.line,2);}
  lab(s,mx+30,318,two?'두 손으로 감싸 쥐기':'한 손으로 손잡이 쥐기');
  var imp,ok;if(two){imp='귀여움 — 감싸 쥐면 몸이 작아 보이고 아담해집니다';ok=true;}else if(v.n>=4){imp='긴장·서투름(△) — 손가락이 가지런히 다 들어가 뻣뻣해 보입니다';ok=false;}else if(v.n<=2&&v.pinky){imp='여유·세련 — 받치는 손가락이 적고 새끼손가락이 받쳐 줍니다';ok=true;}else{imp='보통 — 받치는 손가락을 줄이고 새끼손가락으로 받쳐 보세요';ok=false;}
  if(v.long&&!two)imp+=' + 가늘고 긴 손가락으로 섬세한 인상';
  okRow(s,410,80,'목적에 맞는 인상',ok);ktxt(s,410,112,'받치는 손가락',{size:12,fill:C.muted,weight:'bold'});ktxt(s,410,132,two?'두 손 여덟':v.n+(v.pinky&&v.n<4?' + 새끼 받침':''),{size:13,fill:C.ink,weight:'bold'});
  return '<b>인상</b>: '+imp+'. 쥘 때는 관절의 위치와 손가락 방향을 함께 봅니다 — 꽉 쥐면 둘째 관절까지 보이고, 첫째 관절만 보이면 어색합니다.';});};

/* ---------- 2부 발과 신발 ---------- */
P.p2_foot=function(h){panelOf(h,560,330,function(s,v){var cx=180,ay=150;
  pth(s,'M'+P2(cx-30,30)+' L'+P2(cx-34,ay-4)+(v.arch?' Q'+P2(cx-30,ay+8)+' '+P2(cx-18,ay+10)+' Q'+P2(cx,ay-12)+' '+P2(cx+18,ay+10)+' Q'+P2(cx+32,ay+8)+' '+P2(cx+34,ay-4):' L'+P2(cx+34,ay-4))+' L'+P2(cx+30,30),{w:2.4});
  var ih=v.instep*46,ty=ay+30+ih*0.2;
  pth(s,'M'+P2(cx-36,ay-4)+' Q'+P2(cx-62,ty+40)+' '+P2(cx-56,ty+70)+' L'+P2(cx+64,ty+72)+' Q'+P2(cx+66,ty+40)+' '+P2(cx+36,ay-4),{w:2.4,fill:BC.skin});
  pth(s,'M'+P2(cx-46,ty+30-ih*0.4)+' Q'+P2(cx,ty+6-ih)+' '+P2(cx+48,ty+30-ih*0.4),{stroke:C.blue,w:2.2});
  if(v.block){var bt=[cx-56,ty+62,36,30];quad(s,[[bt[0],bt[1]],[bt[0]+bt[2],bt[1]],[bt[0]+bt[2],bt[1]+bt[3]],[bt[0],bt[1]+bt[3]]],'#fde3ea',BC.guide,1.8);
    for(var i=0;i<4;i++){var x=cx-16+i*20,dy=v.slant*0.55*(i+1)*0.5;quad(s,[[x,ty+62+dy*0.4],[x+18,ty+62+dy*0.4],[x+18,ty+84+dy],[x,ty+82+dy]],'#dbe6fb',C.blue,1.6);}}
  else{for(var j=0;j<5;j++){el('ellipse',{cx:cx-46+j*26,cy:ty+80,rx:j?9:13,ry:10,fill:BC.skin,stroke:BC.line,'stroke-width':1.6},s);}}
  lab(s,cx,318,'정면에서 본 발');
  var c=[v.arch,v.instep>=0.5,v.block,v.slant>=10&&v.slant<=30];var n=c.filter(Boolean).length;
  okRow(s,350,70,'발목은 아치(복사뼈의 부풀기)',c[0]);okRow(s,350,96,'발등이 꽤 높다',c[1]);okRow(s,350,122,'발가락을 블록으로(엄지 / 나머지)',c[2]);okRow(s,350,148,'엄지 외 발가락은 비스듬히 아래로',c[3]);
  bar(s,350,196,140,'입체감',n/4,0,1,[0.74,1],n+' / 4');
  return n>=3?'<b>입체 발</b> — 발목의 아치와 발등의 높이, 두 선이 입체를 만듭니다. 엄지는 땅과 나란하고 나머지 발가락은 비스듬히 내려갑니다.':'<b>평면 발</b> — '+(!c[0]?'발목을 아치로 그려 복사뼈의 부풀기를 넣으세요. ':'')+(!c[1]?'발등을 높여 보세요(꽤 높습니다). ':'')+(!c[2]?'발가락을 엄지와 나머지 블록으로 나누면 방향이 잡힙니다. ':'')+(!c[3]?'엄지 외 발가락을 10~30° 비스듬히 기울여 보세요.':'');});};

P.p2_ankle=function(h){panelOf(h,560,330,function(s,v){var cx=200,ay=170,R=v.side==='R';var inX=R?cx-28:cx+28,outX=R?cx+28:cx-28;
  pth(s,'M'+P2(cx-30,20)+' L'+P2(cx-32,ay+10)+' M'+P2(cx+30,20)+' L'+P2(cx+32,ay+10),{w:2.4});
  pth(s,'M'+P2(cx-40,ay+10)+' Q'+P2(cx-60,ay+60)+' '+P2(cx-50,ay+96)+' L'+P2(cx+56,ay+98)+' Q'+P2(cx+62,ay+60)+' '+P2(cx+40,ay+10),{w:2.4,fill:BC.skin});
  var yi=ay+40-v.inH*60,yo=ay+40-v.outH*60;el('circle',{cx:inX,cy:yi,r:11,fill:'#fde3ea',stroke:BC.guide,'stroke-width':2},s);el('circle',{cx:outX,cy:yo,r:11,fill:'#dbe6fb',stroke:C.blue,'stroke-width':2},s);
  ln(s,inX,yi,outX,yo,{stroke:BC.guide,w:2.6});ktxt(s,inX,yi-16,'안쪽',{size:12,anchor:'middle',fill:BC.guide,weight:'bold'});ktxt(s,outX,yo-16,'바깥쪽',{size:12,anchor:'middle',fill:C.blue,weight:'bold'});
  var big=R?cx-40:cx+40;el('ellipse',{cx:big,cy:ay+92,rx:15,ry:9,fill:'#f6dccb',stroke:BC.line,'stroke-width':1.6},s);ktxt(s,big,ay+120,'엄지',{size:11.5,anchor:'middle',fill:C.muted});
  lab(s,cx,318,R?'오른발 정면':'왼발 정면');
  var dh=(v.inH-v.outH)*60,ang=Math.atan2(dh,56)*180/Math.PI,ok=dh>4;
  okRow(s,370,80,'안쪽(엄지 쪽)이 더 높다',ok);ktxt(s,370,120,'높이 차 '+f2(dh,0)+' px',{size:13,fill:C.ink,weight:'bold'});ktxt(s,370,144,'기울기 '+f2(ang,1)+'°',{size:13,fill:C.ink,weight:'bold'});
  return '<b>복사뼈</b>: 높이 차 '+f2(dh,0)+'px, 발목 폭 56px → 기울기 = atan('+f2(dh,0)+' ÷ 56) = <b>'+f2(ang,1)+'°</b>. '+(ok?'안쪽이 높고 바깥이 낮아 자연스럽습니다. 각도를 바꿔 볼 때도 이 기울기를 지킵니다.':(dh<-4?'바깥이 더 높아 발이 뒤집혀 보입니다. 안쪽(엄지 쪽)을 올리세요.':'두 높이가 같아 발목이 평평하고 인형 같습니다.'));});};

P.p2_shoe=function(h){panelOf(h,560,330,function(s,v){var gx=60,gy=250,L=300;var T=v.type,sole=T==='hi'?14+v.sole*22:T==='low'?6+v.sole*8:8,spring=v.spring*26,heel=T==='heel'?70:0;
  ln(s,30,gy,530,gy,{stroke:BC.guide,w:2});
  var toe=[gx+L,gy-spring],back=[gx,gy-heel];
  if(T==='heel'){pth(s,'M'+P2(gx+8,gy-heel)+' L'+P2(gx+22,gy)+' L'+P2(gx+36,gy)+' L'+P2(gx+40,gy-heel+6)+'Z',{fill:'#e3e7ee',w:2});}
  var top=gy-heel-sole-70;var d='M'+P2(gx,gy-heel-sole)+' L'+P2(gx+6,top)+' L'+P2(gx+70,top+6)+' L'+P2(gx+92,top+30)+' L'+P2(gx+L*0.62,gy-sole-40-(T==='heel'?heel*0.45:0))+' Q'+P2(gx+L*0.94,gy-sole-34-spring*0.5)+' '+P2(toe[0],toe[1]-sole*0.6)+' Q'+P2(gx+L*0.9,gy-spring*0.2)+' '+P2(gx+L*0.7,gy-(T==='heel'?heel*0.1:0))+' L'+P2(gx+50,gy-(T==='heel'?heel:0))+'Z';
  el('path',{d:d,fill:T==='heel'?'#f3e8ff':'#eef3fb',stroke:BC.line,'stroke-width':2.4,'stroke-linejoin':'round'},s);
  if(T!=='heel')pth(s,'M'+P2(gx+4,gy-sole)+' L'+P2(gx+L*0.72,gy-sole)+' Q'+P2(gx+L*0.95,gy-sole-spring*0.6)+' '+P2(toe[0]-4,toe[1]-sole*0.4),{w:1.8,stroke:C.blue});
  el('path',{d:d,fill:'none',stroke:BC.guide,'stroke-width':2.6,transform:'translate(0,0)','stroke-dasharray':'2 0',opacity:0.0},s);
  if(v.foot){pth(s,'M'+P2(gx+30,top-10)+' L'+P2(gx+20,gy-heel-sole-6)+' L'+P2(gx+L*0.6,gy-sole-12-(T==='heel'?heel*0.35:0))+' Q'+P2(gx+L*0.88,gy-sole-18-spring*0.4)+' '+P2(gx+L*0.9,gy-sole-28-spring*0.4),{stroke:C.purple,w:1.6,dash:'5 4'});}
  pth(s,'M'+P2(gx+70,top+6)+' L'+P2(gx+92,top+30),{w:1.4});
  lab(s,280,300,{hi:'하이테크 스니커 — 위가 좁은 상자',low:'로우테크 스니커 — 납작한 상자',heel:'힐 — 발끝으로 선 상자'}[T]);
  var imp={hi:sole>=24?'두툼한 밑창과 들린 앞코 — 지금 유행하는 하이테크 느낌':'밑창이 얇아 하이테크로 읽히지 않습니다 — 밑창을 두껍게',low:sole<=12?'얇고 납작한 밑창 — 오래 사랑받은 로우테크 스니커':'밑창이 두꺼워 로우테크로 보이지 않습니다',heel:'뒤꿈치가 높아 발끝으로 선 모양 — 뒤꿈치 뒤가 부풀어 보입니다'}[T];
  return '<b>밑그림</b>: 신발은 먼저 상자(위가 좁은 상자)로 잡고, 그 안에 발이 들어가는지 확인합니다. 밑창 '+f2(sole,0)+'px · 앞코 들림 '+f2(spring,0)+'px. <b>인상</b>: '+imp+'.';});};

P.p2_ground=function(h){panelOf(h,560,330,function(s,v){var gy=150,L=240,x0=120;var a=v.heel,toeUp=v.toe;
  var ratio=clamp(1-0.04*a-0.2*toeUp,0,1);
  ln(s,40,gy,520,gy,{stroke:BC.guide,w:2.2});
  var pivot=[x0+L*0.78,gy];var g=el('g',{transform:'rotate('+(a)+' '+pivot[0]+' '+pivot[1]+')'},s);
  var d='M'+P2(x0,gy)+' L'+P2(x0,gy-56)+' L'+P2(x0+70,gy-62)+' L'+P2(x0+L*0.6,gy-36)+' Q'+P2(x0+L*0.96,gy-30)+' '+P2(x0+L,gy-14-toeUp*22)+' Q'+P2(x0+L*0.92,gy-toeUp*6)+' '+P2(x0+L*0.78,gy)+'Z';
  el('path',{d:d,fill:'#eef3fb',stroke:BC.line,'stroke-width':2.4},g);
  /* 투시 격자 위 접지면 */
  if(v.grid){var gy2=260;for(var i=0;i<6;i++){ln(s,60+i*80,gy2-30,20+i*95,gy2+40,{stroke:'#f2a7c3',w:1});}ln(s,40,gy2-20,520,gy2-30,{stroke:'#f2a7c3',w:1});ln(s,30,gy2+10,530,gy2+6,{stroke:'#f2a7c3',w:1});ln(s,20,gy2+40,540,gy2+38,{stroke:'#f2a7c3',w:1});}
  var cw=300*ratio;el('ellipse',{cx:260+(300-cw)/2*0.6,cy:262,rx:Math.max(6,cw/2),ry:Math.max(4,22*ratio+4),fill:C.blue,opacity:0.75},s);
  ktxt(s,40,232,'땅에 닿는 면(위에서 본 모양)',{size:12,fill:C.muted,weight:'bold'});
  bar(s,370,40,110,'접지율',ratio,0,1,[0.6,1],f2(ratio,2));
  return '<b>접지율</b> = 1 − 0.04 × 뒤꿈치 들림('+a+'°) − 0.2 × 앞코 들림('+f2(toeUp,1)+') = <b>'+f2(ratio,2)+'</b>. '+(ratio>=0.6?'밑창이 땅을 단단히 밟아 안정적입니다. 앞코는 살짝 들려야 신발답습니다.':'뒤꿈치가 떠서 서 있지 못하고 불안해 보입니다. 땅의 투시선을 그어 닿는 면을 확인하세요.');});};

/* ---------- 3부 팔과 다리 ---------- */
P.p3_ratio=function(h){panelOf(h,560,330,function(s,v){var U=70;
  var sh=[90,60],el1=[90,60+U*v.ua],wr=[90,60+U*v.ua+U*v.fa];capsule(s,[sh,el1,wr],26,BC.skin,BC.line,2);capsule(s,[wr,[90,wr[1]+40]],20,BC.skin,BC.line,2);
  jointDot(s,el1,8);[[sh,el1],[el1,wr]].forEach(function(q,i){ln(s,140,q[0][1]+3,140,q[1][1]-3,{stroke:C.blue,w:2});ln(s,134,q[0][1]+3,146,q[0][1]+3,{stroke:C.blue,w:2});ktxt(s,152,(q[0][1]+q[1][1])/2+4,i?'팔꿈치→손목':'어깨→팔꿈치',{size:12,fill:C.blue,weight:'bold'});});
  var hp=[340,40],kn=[340,40+U*1.05*v.th],an=[340,40+U*1.05*v.th+U*1.05*v.sh];capsule(s,[hp,kn,an],34,BC.skin,BC.line,2);jointDot(s,kn,10);foot(s,an,70,1,{});
  [[hp,kn],[kn,an]].forEach(function(q,i){ln(s,396,q[0][1]+3,396,q[1][1]-3,{stroke:BC.guide,w:2});ln(s,390,q[0][1]+3,402,q[0][1]+3,{stroke:BC.guide,w:2});ktxt(s,408,(q[0][1]+q[1][1])/2+4,i?'무릎→발목':'가랑이→무릎',{size:12,fill:BC.guide,weight:'bold'});});
  var ra=v.ua/v.fa,rl=v.th/v.sh,okA=Math.abs(ra-1)<=0.1,okL=Math.abs(rl-1)<=0.1;okRow(s,190,300,'팔: 위 = 아래',okA);okRow(s,370,300,'다리: 위 = 아래',okL);
  return '<b>팔</b>: 어깨→팔꿈치 ÷ 팔꿈치→손목 = '+f2(ra,2)+' · <b>다리</b>: 가랑이→무릎 ÷ 무릎→발목 = '+f2(rl,2)+'. 남녀 모두 1에 가까울 때 자연스럽습니다(0.9~1.1). '+(okA&&okL?'두 쌍 모두 같은 길이입니다.':'한쪽이 길면 '+((!okA)?'팔이':'다리가')+' 꺾이는 자리가 어긋나 보입니다.');});};

P.p3_bone=function(h){panelOf(h,560,330,function(s,v){var t=v.pro;
  /* 팔: 요골(엄지 쪽, 분홍)과 척골(새끼 쪽, 파랑) */
  pth(s,'M'+P2(70,40)+' L'+P2(60,250)+' M'+P2(150,40)+' L'+P2(158,250),{w:2,op:0.5});
  el('rect',{x:92,y:30,width:34,height:120,rx:16,fill:'#fbe7a6',stroke:BC.line,'stroke-width':1.8},s);ktxt(s,110,22,'위팔뼈',{size:11.5,anchor:'middle',fill:C.muted,weight:'bold'});
  var top=160,bot=272;var rTop=86,rBot=lerp(86,134,t),uTop=134,uBot=lerp(134,86,0);
  pth(s,'M'+P2(uTop,top)+' L'+P2(uBot+0,bot),{stroke:C.blue,w:13,op:0.8});pth(s,'M'+P2(rTop,top)+' L'+P2(rBot,bot),{stroke:'#f28c9b',w:13,op:0.9});
  ktxt(s,rBot,bot+20,'요골',{size:12,anchor:'middle',fill:BC.guide,weight:'bold'});ktxt(s,uBot,bot+20,'척골',{size:12,anchor:'middle',fill:C.blue,weight:'bold'});
  ktxt(s,110,312,t<0.5?'손바닥이 앞: 두 뼈가 나란히':'손등이 앞: 요골이 척골을 넘어 교차',{size:12,anchor:'middle',fill:C.ink,weight:'bold'});
  /* 다리: 대퇴골의 곡선 */
  var f=v.sex==='f',cv=f?34:14;var hx=f?270:286;
  el('path',{d:'M'+P2(hx,46)+' Q'+P2(hx+cv*2,90)+' '+P2(hx+40,210),fill:'none',stroke:'#fbe7a6','stroke-width':16,'stroke-linecap':'round'},s);el('path',{d:'M'+P2(hx,46)+' Q'+P2(hx+cv*2,90)+' '+P2(hx+40,210),fill:'none',stroke:BC.line,'stroke-width':1.4},s);
  el('circle',{cx:hx-4,cy:44,r:12,fill:'#fbe7a6',stroke:BC.line,'stroke-width':1.6},s);el('circle',{cx:hx+40,cy:214,r:9,fill:'#cfe8d4',stroke:BC.line,'stroke-width':1.6},s);
  pth(s,'M'+P2(hx+36,226)+' L'+P2(hx+34,300),{stroke:C.blue,w:12,op:0.8});pth(s,'M'+P2(hx+50,226)+' L'+P2(hx+48,296),{stroke:C.blue,w:6,op:0.6});
  pth(s,'M'+P2(hx-26,40)+' Q'+P2(hx+cv*2-14,100)+' '+P2(hx+20,210)+' L'+P2(hx+18,300),{stroke:BC.line,w:1.4,dash:'4 4'});
  wtxt(s,392,70,f?'여성: 휘어짐이 커서 허리 아래가 둥글게 부푼다':'남성: 휘어짐이 완만해 곧게 떨어진다',16,18,{size:12.5,fill:C.ink,weight:'bold'});wtxt(s,392,130,'다리 뿌리의 튀어나옴은 골반이 아니라 대퇴골',16,18,{size:12,fill:C.muted});
  wtxt(s,392,190,'복사뼈: 안쪽이 높고 바깥이 낮다',16,18,{size:12,fill:C.muted});
  return '<b>팔</b>: 엄지 쪽 뼈가 요골, 새끼 쪽이 척골입니다. 손을 뒤집으면(돌리기 '+f2(t,2)+') 요골이 척골을 넘어 '+(t>0.5?'X자로 교차합니다.':'교차하기 시작합니다.')+' <b>다리</b>: '+(f?'대퇴골의 휘어짐이 커서 허리 아래 실루엣이 부드럽게 부풉니다.':'대퇴골이 완만하게 휘어 실루엣이 곧게 떨어집니다.')+' 이름은 몰라도 모양만 잡으면 됩니다.';});};

P.p3_muscle=function(h){panelOf(h,560,330,function(s,v){var m=v.m,k=1+0.8*m,kj=v.keep?1+0.1*m:k;
  var A=[[60,60],[110,150],[170,222]];capsule(s,A,22*kj,BC.skin,BC.line,2);
  [[A[0],28,'#7fc79a'],[[82,108],20,'#f28c9b'],[[140,186],16,'#7aa6e8']].forEach(function(q){el('ellipse',{cx:q[0][0],cy:q[0][1],rx:q[1]*k,ry:q[1]*k*1.25,fill:q[2],opacity:0.55,stroke:BC.line,'stroke-width':1.2},s);});
  capsule(s,[A[2],[190,250]],16*kj,BC.skin,BC.line,2);ktxt(s,110,300,'팔: 어깨 · 위팔 · 아래팔',{size:12,anchor:'middle',fill:C.ink,weight:'bold'});
  var L=[[300,40],[316,160],[318,282]];capsule(s,L,30*kj,BC.skin,BC.line,2);
  el('ellipse',{cx:300,cy:60,rx:24*k,ry:26*k,fill:'#f28c9b',opacity:0.5,stroke:BC.line,'stroke-width':1.2},s);el('path',{d:'M'+P2(288,52)+' Q'+P2(330,96)+' '+P2(318,150),fill:'none',stroke:'#7aa6e8','stroke-width':10*k,opacity:0.6,'stroke-linecap':'round'},s);
  el('ellipse',{cx:332,cy:206,rx:14*k,ry:34*k,fill:'#7fc79a',opacity:0.55,stroke:BC.line,'stroke-width':1.2},s);foot(s,L[2],70,1,{});ktxt(s,316,312,'다리: 넓적다리 · 무릎 위 · 종아리',{size:12,anchor:'middle',fill:C.ink,weight:'bold'});
  var lbl=m<0.33?'가늘다':m<0.66?'마초':'엄청 마초';var ratio=k/kj;
  bar(s,400,60,110,'근육 덩어리 크기(배)',k,1,1.8,null,f2(k,2));bar(s,400,110,110,'관절 두께(배)',kj,1,1.8,null,f2(kj,2));bar(s,400,160,110,'덩어리 ÷ 관절',ratio,1,1.8,[1.2,1.8],f2(ratio,2));
  ktxt(s,400,210,lbl,{size:15,fill:C.navy,weight:'bold'});
  return '<b>덩어리 폭</b> = 기본 × (1 + 0.8 × 근육량 '+f2(m,2)+') = 기본 × '+f2(k,2)+'. 근육의 자리와 개수는 그대로이고 크기만 바뀝니다. '+(v.keep?'손목·팔꿈치·무릎·발목은 거의 그대로(× '+f2(kj,2)+') — 관절에는 근육과 지방이 잘 붙지 않아 마디가 살아 있습니다.':'관절까지 함께 굵어져 통나무처럼 보입니다 — "관절은 그대로"를 켜 보세요.');});};

P.p3_torso=function(h){panelOf(h,560,330,function(s,v){var cx=200,t=v.thick;var sw=v.delt?150:118;
  pth(s,'M'+P2(cx-30,30)+' L'+P2(cx-sw,74)+' Q'+P2(cx-sw-10,170)+' '+P2(cx-72,230)+' L'+P2(cx-62,300)+' L'+P2(cx+62,300)+' L'+P2(cx+72,230)+' Q'+P2(cx+sw+10,170)+' '+P2(cx+sw,74)+' L'+P2(cx+30,30),{fill:BC.skin,w:2.2});
  if(v.delt){[-1,1].forEach(function(k){el('ellipse',{cx:cx+k*(sw-14),cy:92,rx:26+10*t,ry:32+8*t,fill:'#7fc79a',opacity:0.4,stroke:BC.line,'stroke-width':1.2},s);});}
  var py=78,pw=58+12*t,ph=46+12*t,dash=v.open?'14 6':null;
  [-1,1].forEach(function(k){var x=cx+k*(pw/2+2);var hx=[[x-pw/2,py+10],[x-pw/4,py],[x+pw/4,py],[x+pw/2,py+10],[x+pw/2-4,py+ph],[x-pw/2+4,py+ph]];
    if(v.hex)quad(s,hx,'rgba(36,88,214,0.06)',C.blue,1.6);pth(s,'M'+P2(x-k*pw/2,py+ph-4)+' Q'+P2(x,py+ph+14*t)+' '+P2(x+k*pw/2,py+ph-10),{w:2,dash:dash});});
  for(var r=0;r<3;r++)[-1,1].forEach(function(k){var x=cx+k*24,y=py+ph+22+r*34;var w=40,hh=28+6*t;if(v.hex)quad(s,[[x-w/2,y],[x+w/2,y],[x+w/2-3,y+hh],[x-w/2+3,y+hh]],'rgba(36,88,214,0.05)',C.blue,1.3);
    el('rect',{x:x-w/2+3,y:y+3,width:w-6,height:hh-6,rx:10,fill:'none',stroke:BC.line,'stroke-width':1.6+t,'stroke-dasharray':dash},s);});
  ln(s,cx,py,cx,300,{w:1.4,op:0.6});
  var c=[v.delt,t>=0.4,v.open];var n=c.filter(Boolean).length;okRow(s,380,70,'어깨 근육이 충분히 크다',c[0]);okRow(s,380,96,'근육에 두께(부풀기)',c[1]);okRow(s,380,122,'선을 군데군데 열어 둠',c[2]);
  ktxt(s,380,170,n===3?'○ 두께가 보이는 몸':'△ 가는 몸에 선만 그은 몸',{size:15,fill:n===3?C.green:C.purple,weight:'bold'});
  return n===3?'<b>○</b> — 큰가슴근에서 배곧은근까지 육각 밑그림으로 자리를 잡고, 어깨 근육을 키우고, 선을 군데군데 열었습니다. 윤곽선만 닫아 존재감을 줍니다.':'<b>△</b> — '+(!c[0]?'어깨 근육이 작아 몸이 좁아 보입니다. ':'')+(!c[1]?'근육에 부풀기가 없어 입체감이 없습니다. ':'')+(!c[2]?'안쪽 선을 모두 닫으면 근육이 스티커처럼 보입니다.':'');});};

/* ---------- 4부 비율과 꼬마 캐릭터 ---------- */
P.p4_heads=function(h){panelOf(h,560,330,function(s,v){var T=300,top=16;var Hh=T/v.heads;
  figure(s,{x:170,top:top,T:T,heads:v.heads,sh:v.sh,hip:v.sex==='m'?1.2:1.35,waist:v.sex==='m'?0.86:0.7,type:'balance',mark:v.sex==='m'?'doctor':'sia'});
  headStack(s,300,top,Hh,v.heads);ln(s,60,top+T/2,330,top+T/2,{stroke:C.orange,w:1.8,dash:'6 4'});ktxt(s,64,top+T/2-6,'몸의 가운데 = 가랑이',{size:12,fill:C.orange,weight:'bold'});
  ln(s,170-v.sh*Hh/2,top+Hh*1.32-10,170+v.sh*Hh/2,top+Hh*1.32-10,{stroke:C.green,w:2});
  var mid=v.heads/2;ktxt(s,360,60,'키',{size:12,fill:C.muted,weight:'bold'});ktxt(s,360,80,v.heads+' 머리',{size:15,fill:C.ink,weight:'bold'});
  ktxt(s,360,116,'상반신 = 하반신',{size:12,fill:C.muted,weight:'bold'});ktxt(s,360,136,f2(mid,2)+' 머리씩',{size:15,fill:C.ink,weight:'bold'});
  ktxt(s,360,172,'어깨너비',{size:12,fill:C.muted,weight:'bold'});ktxt(s,360,192,f2(v.sh,1)+' 머리 ('+f2(v.sh*Hh,0)+'px)',{size:15,fill:C.ink,weight:'bold'});
  var ref=v.sex==='m'?'남성 예시 6.5등신 · 어깨 2머리':'여성 예시 6등신 · 어깨 1.3머리';ktxt(s,360,230,ref,{size:12,fill:C.navy,weight:'bold'});ktxt(s,360,250,'이 시리즈 연구원은 약 7등신',{size:12,fill:C.navy});
  return '<b>'+v.heads+'등신</b> = 키가 머리 '+v.heads+'개. 몸의 가운데는 가랑이라서 위아래가 '+f2(mid,2)+'머리씩입니다. 머리 개수로 세면 3.25처럼 어중간한 수가 나오므로 "가랑이 = 가운데"로 외웁니다. 어깨너비 '+f2(v.sh,1)+'머리 — '+(v.sh>=1.8?'어깨가 넓은 듬직한 인상':v.sh<=1.4?'어깨가 좁은 부드러운 인상':'중간 인상')+'.';});};

P.p4_sex=function(h){panelOf(h,560,330,function(s,v){var r=v.sh/v.hip;
  figure(s,{x:150,top:24,T:290,heads:6.5,sh:v.sh,hip:v.hip,waist:r>1.3?0.86:0.7,type:'plain',mark:r>1.3?'doctor':'moa'});
  [['어깨',v.sh,24+290/6.5*1.32-8,C.green],['골반',v.hip,24+290/2-12,BC.guide]].forEach(function(q){var w=q[1]*290/6.5;ln(s,150-w/2,q[2],150+w/2,q[2],{stroke:q[3],w:2.4});ktxt(s,150+w/2+6,q[2]+4,q[0],{size:12,fill:q[3],weight:'bold'});});
  var lb=r<1.1?'여성적':r<=1.4?'중간':'남성적';bar(s,330,60,150,'어깨 ÷ 골반',r,0.6,2,null,f2(r,2));ktxt(s,330,120,lb,{size:18,fill:C.navy,weight:'bold'});
  ktxt(s,330,160,'여성 예시: 1.3 ÷ 1.35 ≈ 0.96',{size:12,fill:C.muted});ktxt(s,330,180,'남성 예시: 2.0 ÷ 1.2 ≈ 1.67',{size:12,fill:C.muted});
  return '<b>어깨 ÷ 골반</b> = '+f2(v.sh,1)+' ÷ '+f2(v.hip,2)+' = <b>'+f2(r,2)+'</b> → '+lb+'(1.1보다 작으면 여성적, 1.4보다 크면 남성적 — 예시 경계). 팔·다리의 비율은 남녀가 같고, 어깨·골반·허리의 너비가 인상을 가릅니다.';});};

var CHIBI_SPLIT={orth:0.5,shortT:0.36,shortL:0.66};
P.p4_chibi=function(h){panelOf(h,560,330,function(s,v){var T=270,top=34,hd=v.heads;
  figure(s,{x:150,top:top,T:T,heads:hd,sh:0.62,hip:0.62,waist:0.86,type:'plain',crot:CHIBI_SPLIT[v.split],mark:'haru',pose:{aL:22,aR:22}});
  headStack(s,268,top,T/hd,hd);
  var free=clamp((hd-1)/3,0,1),use=hd<2.25?'굿즈의 마스코트처럼 서 있기만 해도 귀여움':hd<=3?'게임에서 자주 보는 크기 — 무기 대신 도구를 들고 액션':'손발이 길어 큰 동작도 잘 어울림(4등신은 꼬마와 보통 사이)';
  bar(s,330,60,150,'포즈를 주기 쉬움',free,0,1,null,f2(free,2));ktxt(s,330,110,{orth:'보통형: 몸 가운데에 허리',shortT:'몸통이 짧음: 다리를 보여 줄 때',shortL:'다리가 짧음: 몸통을 보여 줄 때'}[v.split],{size:12.5,fill:C.ink,weight:'bold'});
  wtxt(s,330,140,use,22,18,{size:12,fill:C.muted});ktxt(s,330,240,'꼬마 = 성인 캐릭터를 줄인 디자인',{size:12,fill:C.navy,weight:'bold'});ktxt(s,330,258,'설정 나이는 그대로 둡니다',{size:12,fill:C.navy});
  return '<b>'+hd+'등신 꼬마</b> — 포즈를 주기 쉬움 = (등신 − 1) ÷ 3 = '+f2(free,2)+'. '+use+'. 3등신 이하는 찌그러진 동그라미 같은 머리, 4등신부터는 머리 모양을 사람에 가깝게 그립니다.';});};

P.p4_chibiface=function(h){panelOf(h,560,330,function(s,v){var cx=160,cy=150,R=110;
  if(v.sil){el('ellipse',{cx:cx,cy:cy,rx:R,ry:R*0.86,fill:'rgba(47,111,214,0.10)',stroke:C.blue,'stroke-width':3},s);quad(s,[[cx,cy+R*0.78],[cx+56,cy+R*1.18],[cx,cy+R*1.62],[cx-56,cy+R*1.18]],'rgba(224,51,127,0.10)',BC.guide,3);}
  el('path',{d:'M'+P2(cx-R*0.95,cy+R*0.2)+' Q'+P2(cx-R,cy-R*0.95)+' '+P2(cx,cy-R*0.9)+' Q'+P2(cx+R,cy-R*0.95)+' '+P2(cx+R*0.95,cy+R*0.2)+' Q'+P2(cx+R*0.7,cy+R*0.78)+' '+P2(cx,cy+R*0.8)+' Q'+P2(cx-R*0.7,cy+R*0.78)+' '+P2(cx-R*0.95,cy+R*0.2)+'Z',fill:BC.skin,stroke:BC.line,'stroke-width':2.4},s);
  var top=cy-R*0.9,bot=cy+R*0.8,ey=top+(bot-top)*v.pos,er=13*v.eye;
  [-1,1].forEach(function(k){el('ellipse',{cx:cx+k*R*0.38,cy:ey,rx:er,ry:er*1.25,fill:'#2b3550'},s);el('circle',{cx:cx+k*R*0.38+er*0.3,cy:ey-er*0.4,r:er*0.32,fill:'#fff'},s);});
  var my=ey+v.gap*(bot-top);pth(s,'M'+P2(cx-8,my)+' Q'+P2(cx,my+6)+' '+P2(cx+8,my),{w:2.2});
  ln(s,cx-R,top+(bot-top)/2,cx+R,top+(bot-top)/2,{stroke:C.orange,w:1.4,dash:'5 4'});
  var type=v.eye<0.75?'심플 타입: 눈이 작아 산뜻 — 옷·머리로 개성':v.pos>=0.64?'서브컬처에서 자주 보는 타입: 부품이 머리 1/3 아래':v.pos>=0.5?'보통(오소독스) 타입: 부품이 머리 절반 아래':'부품이 위에 있어 꼬마다움이 약함';
  var okG=v.gap<=0.2;okRow(s,320,70,'부품이 머리 절반보다 아래',v.pos>=0.5);okRow(s,320,96,'입과 눈이 너무 떨어지지 않음',okG);okRow(s,320,122,'실루엣 = 동그라미 + 마름모',v.sil);okRow(s,320,148,'손발을 작게',v.small);
  wtxt(s,320,196,type,22,18,{size:12.5,fill:C.navy,weight:'bold'});
  return '<b>'+type+'</b>. 부품 높이 '+f2(v.pos,2)+'(머리 위 0 → 아래 1). '+(okG?'':'입과 눈의 거리가 멀어 얼굴이 길어 보입니다. ')+'꼬마의 몸은 "동그라미 + 조금 둥근 마름모"로 생각하면 말랑한 인상이 납니다. 손발을 작게 하면 귀여움이 늘어납니다.';});};
/* ===================== 실험 패널 5~10부 · 목차 (14 몸 부품 편) ===================== */
/* ---------- 5부 밑그림 네 가지와 관절 범위 ---------- */
var ATYPE={balance:['밸런스형',[2,4,3,4],'입체·비율·원근을 모두 갖춤. 형태와 선이 들어갈 자리를 의식하며 연습'],box:['박스형',[2.5,3.5,3,3],'입체를 강하게 의식. 올려보기·내려보기, 원근이 센 한 장'],free:['자유형',[5,1.5,2,2],'속도가 먼저. 크로키·제스처 드로잉, 흐름의 아름다움'],bone:['뼈대형',[3.5,2,5,1],'처음 균형을 잡을 때. 뼈대 위에 밸런스형을 얹어도 좋다']};
var AKEY=['balance','box','free','bone'];
function radar(s,cx,cy,R,vals,col){var ax=['속도','정확성','어려움','범용성'];[1,2,3,4,5].forEach(function(k){var r=R*k/5;quad(s,[[cx,cy-r],[cx+r,cy],[cx,cy+r],[cx-r,cy]],'none','#d5dbe2',1);});
  [[0,-1],[1,0],[0,1],[-1,0]].forEach(function(d,i){ln(s,cx,cy,cx+d[0]*R,cy+d[1]*R,{stroke:'#d5dbe2',w:1});ktxt(s,cx+d[0]*(R+14),cy+d[1]*(R+14)+4,ax[i],{size:11.5,anchor:'middle',fill:C.muted});});
  var v=[vals[0],vals[1],vals[3],vals[2]];quad(s,[[cx,cy-R*v[0]/5],[cx+R*v[1]/5,cy],[cx,cy+R*v[2]/5],[cx-R*v[3]/5,cy]],'rgba(224,51,127,0.35)',BC.guide,2);}
P.p5_chart=function(h){panelOf(h,560,330,function(s,v){var sc={balance:0,box:0,free:0,bone:0};
  if(v.q1==='one'){sc.balance++;sc.box++;}else{sc.free++;sc.bone++;}
  if(v.q2==='theory'){sc.balance++;sc.box++;}else{sc.free++;sc.bone+=0.5;}
  sc[{stiff:'balance',depth:'box',start:'bone',flow:'free'}[v.q3]]+=2;
  var best=AKEY.slice().sort(function(a,b){return sc[b]-sc[a];})[0];var A=ATYPE[best];
  radar(s,130,160,100,A[1]);lab(s,130,316,A[0]+'의 성격(예시)');
  AKEY.forEach(function(k,i){var y=50+i*40;ktxt(s,300,y,ATYPE[k][0],{size:13,fill:k===best?C.navy:C.muted,weight:'bold'});el('rect',{x:370,y:y-12,width:120,height:12,rx:6,fill:'#e9edf2'},s);el('rect',{x:370,y:y-12,width:sc[k]/4*120,height:12,rx:6,fill:k===best?C.orange:C.teal,opacity:0.8},s);ktxt(s,498,y,f2(sc[k],1),{size:12,fill:C.ink,weight:'bold'});});
  wtxt(s,300,230,'추천: '+A[0]+' — '+A[2],22,18,{size:12.5,fill:C.ink,weight:'bold'});
  return '<b>추천 점수</b>(예시): 오늘의 목적·성향에 각 1점(감각파의 뼈대형은 0.5점), 고민에 2점을 더합니다 → <b>'+A[0]+'</b>. 그리는 사람 수만큼 밑그림이 있습니다. 하나에 묶이지 말고 오늘의 목적에 맞춰 고르세요.';});};

P.p5_types=function(h){panelOf(h,560,330,function(s,v){var t=v.type,f=v.fore;var pose={aL:30,eL:-100,aR:70+f*0,eR:-20,lL:6,lR:10,kR:-6,tilt:-4,ptilt:5,shift:0.3};
  var fig=figure(s,{x:150,top:20,T:290,heads:6.5,sh:1.4,hip:1.3,type:t,pose:pose});
  if(f>0){var c=fig.wrR,r=10+f*26;if(t==='box'){quad(s,[[c[0]-r,c[1]-r],[c[0]+r,c[1]-r*0.8],[c[0]+r,c[1]+r],[c[0]-r,c[1]+r*0.9]],'#dbe6fb',C.blue,2);quad(s,[[c[0]-r,c[1]-r],[c[0]-r*0.5,c[1]-r*1.4],[c[0]+r*1.3,c[1]-r*1.2],[c[0]+r,c[1]-r*0.8]],'#eef3fb',C.blue,1.6);}
    else if(t==='balance'){el('ellipse',{cx:c[0],cy:c[1],rx:r,ry:r*0.9,fill:'rgba(36,88,214,0.12)',stroke:C.blue,'stroke-width':2},s);[0.4,0.75].forEach(function(k){el('ellipse',{cx:c[0]-r*0.2,cy:c[1],rx:r*k,ry:r*0.9*k,fill:'none',stroke:BC.guide,'stroke-width':1.4},s);});}
    else{el('circle',{cx:c[0],cy:c[1],r:r,fill:'rgba(36,88,214,0.10)',stroke:C.blue,'stroke-width':2},s);}}
  if(t==='free')axisLine(s,fig,BC.guide);
  lab(s,150,318,ATYPE[t][0]);radar(s,420,130,80,ATYPE[t][1]);
  var depth={box:1,balance:0.75,bone:0.35,free:0.3}[t]*f;wtxt(s,330,250,ATYPE[t][2],24,18,{size:12,fill:C.ink});
  return '<b>'+ATYPE[t][0]+'</b> — '+ATYPE[t][2]+'. 팔을 카메라 쪽으로 '+f2(f,1)+'만큼 내밀면, '+(t==='box'?'상자의 앞면이 커지고 옆면이 줄어 앞뒤가 바로 읽힙니다.':t==='balance'?'고리 보조선이 원으로 바뀌어 앞뒤가 읽힙니다.':'둥근 덩어리만 커져서 앞뒤가 약하게 읽힙니다.')+' 앞뒤가 읽히는 정도(예시) '+f2(depth,2)+'.';});};

P.p5_arm=function(h){panelOf(h,560,330,function(s,v){var a=v.a,lift=Math.max(0,a-90)/90*0.25;var Hh=48,T=Hh*6.5;
  var fig=figure(s,{x:200,top:40,T:T,heads:6.5,sh:1.5,hip:1.3,type:'plain',pose:{aR:a,eR:0,aL:10}});
  var p0=figPts({x:200,top:40,T:T,heads:6.5,sh:1.5,hip:1.3,pose:{aR:0}});var c=p0.shR,R=Math.hypot(fig.haR[0]-fig.shR[0],fig.haR[1]-fig.shR[1]);
  el('circle',{cx:c[0],cy:c[1],r:R,fill:'none',stroke:C.blue,'stroke-width':1.6,'stroke-dasharray':'6 5'},s);
  /* 어깨 들림을 반영해 다시 그린다 */
  var sh=[c[0],c[1]-lift*Hh];var hand=polar(sh,R,a);if(lift>0){el('circle',{cx:sh[0],cy:sh[1],r:7,fill:C.orange},s);capsule(s,[sh,hand],Hh*0.22,'rgba(232,115,26,0.35)',C.orange,1.2);}
  el('circle',{cx:hand[0],cy:hand[1],r:6,fill:C.orange},s);var outside=Math.hypot(hand[0]-c[0],hand[1]-c[1])-R;
  bar(s,380,60,120,'팔 올림',a/180,0,1,null,a+'°');bar(s,380,110,120,'어깨 들림(머리)',lift,0,0.3,null,f2(lift,3));ktxt(s,380,160,'원 밖으로 나간 양',{size:12,fill:C.muted,weight:'bold'});ktxt(s,380,180,f2(Math.max(0,outside),1)+' px',{size:14,fill:C.ink,weight:'bold'});
  return '<b>어깨 들림</b> = (각 − 90) ÷ 90 × 0.25머리 = <b>'+f2(lift,3)+'머리</b>(예시). 90°까지는 손이 어깨를 중심으로 한 원 위를 지나고, 그보다 높이 들면 어깨가 따라 올라가 손이 원 밖으로 '+f2(Math.max(0,outside),0)+'px 나갑니다. 팔이 움직이면 어깨·쇄골·가슴이 함께 움직입니다.';});};

P.p5_leg=function(h){panelOf(h,560,330,function(s,v){var ab=v.ab,fl=v.fl;var knee=Math.max(0,fl-70)*1.2,lean=Math.max(0,fl-100)*0.6;
  figure(s,{x:140,top:30,T:270,heads:6.5,sh:1.4,hip:1.35,type:'plain',pose:{lL:ab,lR:ab,aL:12,aR:12,tipL:false}});lab(s,140,318,'정면: 양쪽 '+ab+'°씩 벌림');
  /* 옆모습: 엉덩관절에서 앞으로 들기 */
  var hp=[475,180],thigh=62,shin=60;var tor=polar(hp,92,180-lean);el('circle',{cx:tor[0]+Math.sin(rad(lean))*-6,cy:tor[1]-22,r:20,fill:BC.skin,stroke:BC.line,'stroke-width':2},s);
  capsule(s,[hp,tor],30,BC.skin,BC.line,2);capsule(s,[hp,polar(hp,thigh,0),polar(polar(hp,thigh,0),shin,0)],20,'#e9eef5',BC.line,1.6);
  var kn=polar(hp,thigh,-fl),an=polar(kn,shin,-fl+knee);capsule(s,[hp,kn,an],22,BC.skin,BC.line,2);jointDot(s,kn,6);
  ln(s,380,300,550,300,{stroke:BC.guide,w:1.6});lab(s,470,318,'옆: 앞으로 '+fl+'°');
  var tot=2*ab;okRow(s,215,40,'개각(양쪽 합) '+tot+'° — 보통 90° 안팎',tot<=100);okRow(s,215,64,knee>0?'무릎을 굽혀야 더 올라감':'무릎을 편 채로 가능',knee===0);okRow(s,215,88,lean>0?'상체가 앞으로 기울어야 함':'상체는 그대로',lean===0);
  return '<b>개각</b> = 양쪽 합 '+tot+'°(보통 90° 안팎, 유연한 운동선수는 180°까지). <b>앞으로 들기</b> '+fl+'° — 70°를 넘으면 무릎이 굽고('+f2(knee,0)+'°), 100°를 넘으면 상체가 앞으로 숙여집니다('+f2(lean,0)+'°). 다리를 들면 발끝은 자연스럽게 바깥을 향합니다.';});};

/* ---------- 6부 포즈 ---------- */
P.p6_s=function(h){panelOf(h,560,330,function(s,v){var k=v.s;var pose={shift:k*0.9,tilt:-9*k,ptilt:11*k,head:6*k,aL:12,aR:14+10*k,eR:k*30,lL:2,lR:6+8*k,kR:-14*k,tipR:k>0.5};
  var fig=figure(s,{x:170,top:20,T:290,heads:6.5,sh:1.35,hip:1.35,type:v.sil?'sil':'plain',pose:pose,mark:v.sil?null:'sia'});
  if(v.axis)axisLine(s,fig,C.blue);
  var lb=k<0.25?'긴장 — 차렷':k<0.65?'편안 — 적당히 풀린':'움직임 — 흐르는 S자';bar(s,360,60,140,'S자 정도',k,0,1,[0.3,0.8],f2(k,1));ktxt(s,360,110,lb,{size:15,fill:C.navy,weight:'bold'});
  wtxt(s,360,150,'포즈에 움직임이 없을 때는 옷이나 액세서리를 함부로 움직이지 않는 편이 오히려 낫습니다.',22,18,{size:12,fill:C.muted});
  return '<b>몸의 축</b>이 '+(k<0.25?'곧은 선이라 긴장한 차렷 자세로 보입니다.':'S자로 휘어 '+(k<0.65?'적당히 긴장이 풀린 자세로 보입니다.':'움직임과 리듬이 생깁니다. 옷이 나부끼거나 흐트러진 모양도 그림이 됩니다.'))+' S자 정도 '+f2(k,1)+'.';});};

P.p6_contra=function(h){panelOf(h,560,330,function(s,v){var wR=v.w==='R';var t=v.tilt,pt=v.ptilt;
  var pose={tilt:t,ptilt:pt,shift:(pt>0?1:-1)*0.4*Math.min(1,Math.abs(pt)/10),aL:14,aR:14,lL:wR?8:2,lR:wR?2:8,kL:wR?-14:0,kR:wR?0:-14,tipL:wR,tipR:!wR};
  var fig=figure(s,{x:170,top:20,T:290,heads:6.5,sh:1.35,hip:1.35,type:'balance',pose:pose,mark:'moa'});
  [[fig.shL,fig.shR],[fig.oL,fig.oR]].forEach(function(q,i){ln(s,q[0][0]-20,q[0][1]-(q[1][1]-q[0][1])*20/(q[1][0]-q[0][0]),q[1][0]+20,q[1][1]+(q[1][1]-q[0][1])*20/(q[1][0]-q[0][0]),{stroke:i?BC.guide:C.blue,w:2.6});});
  var opp=t*pt<0&&Math.abs(t)>=3&&Math.abs(pt)>=3;var hipUpRight=pt<0;/* ptilt 음수 = 보는 사람 오른쪽(모델의 왼쪽)이 올라감 */
  var weightOK=(wR&&pt<0)||(!wR&&pt>0);
  okRow(s,350,60,'어깨선과 골반선이 반대로 기움(八자)',opp);okRow(s,350,86,'무게 실은 다리 쪽 골반이 올라감',weightOK);okRow(s,350,112,'쉬는 다리는 발끝으로',true);
  ktxt(s,350,160,opp&&weightOK?'콘트라포스토':'직립에 가까움',{size:17,fill:C.navy,weight:'bold'});
  return '<b>어깨선</b> '+t+'° · <b>골반선</b> '+pt+'°. '+(opp?'두 선이 반대로 기울어 八자를 이룹니다. ':'두 선이 같은 쪽이거나 거의 평행해 몸이 뻣뻣합니다. ')+(weightOK?'무게를 실은 다리 쪽 골반이 올라가고, 반대쪽 다리는 살짝 굽혀 발끝으로 섭니다.':'무게를 실은 다리 쪽 골반을 올려 보세요(골반 기울기의 부호를 바꿉니다).')+' 허리에 손을 댈 때는 골반이 올라간 쪽에 두면 자연스럽습니다.';});};

P.p6_inout=function(h){panelOf(h,560,330,function(s,v){var o=v.open,e=v.en;
  var pose={aL:o>0?35+10*o:12-4*o,eL:o>0.3?-110*o:(o<-0.3?60*(-o):0),aR:o>0?35+10*o:12-4*o,eR:o>0.3?-110*o:(o<-0.3?60*(-o):0),lL:3+9*o,lR:3+9*o,kL:o<0?-12*o:0,kR:o<0?12*o:0,head:e<0.35?8:0,headX:0,shift:0};
  var fig=figure(s,{x:170,top:20+(1-e)*18,T:290-(1-e)*18,heads:6.5,sh:1.3+0.15*e,hip:1.35,type:'plain',pose:pose,mark:'sia'});
  [[fig.haL,-1],[fig.haR,1],[fig.anL,-1],[fig.anR,1]].forEach(function(q){var dir=o>=0?q[1]:-q[1];arrow(s,q[0][0]-dir*10,q[0][1],q[0][0]+dir*26,q[0][1],{stroke:o>=0?BC.guide:C.blue,w:2.2,head:9});});
  var lb=o>=0.2&&e>=0.5?'원기·당당':o<=-0.2&&e>=0.5?'얌전·조심':e<0.5&&o<0.2?'무기력(다운너)':'여유·건들';
  ktxt(s,360,60,'바깥(+) / 안쪽(−)',{size:12,fill:C.muted,weight:'bold'});ktxt(s,360,80,f2(o,1),{size:15,fill:C.ink,weight:'bold'});ktxt(s,360,112,'힘',{size:12,fill:C.muted,weight:'bold'});ktxt(s,360,132,f2(e,1),{size:15,fill:C.ink,weight:'bold'});
  ktxt(s,360,180,lb,{size:20,fill:C.navy,weight:'bold'});
  return '<b>'+lb+'</b> — 팔다리가 '+(o>=0?'바깥':'안쪽')+'을 향하고 힘이 '+(e>=0.5?'들어가 있습니다':'빠져 있습니다')+'. 긍정적인 성격은 바깥으로, 부정적인 성격은 안쪽으로 가는 경우가 많습니다. 실루엣만 보아도 방향이 읽힙니다.';});};

var SIT={simple:['단순하게 앉기','rect',{head:[0,-3.1],sh:[[-1,-2.2],[1,-2.2]],el:[[-1.15,-1],[1.15,-1]],ha:[[-0.6,0.35],[0.6,0.35]],kn:[[-0.6,0.5],[0.6,0.5]],ft:[[-0.6,2.6],[0.6,2.6]]},'성격이 잘 드러나지 않음. 면접처럼 긴장한 장면에는 좋다'],
 cool:['쿨하게','inv',{head:[0,-3.2],sh:[[-1.2,-2.3],[1.2,-2.3]],el:[[-2.3,-2.5],[2.3,-2.5]],ha:[[-2.7,-1.4],[2.7,-1.4]],kn:[[-0.2,0.45],[0.6,0.05]],ft:[[-0.3,2.6],[-0.7,0.9]]},'팔은 열고 다리는 꼬아 여유와 긴장이 함께'],
 relax:['여유 있게(다리 꼬기)','inv',{head:[0.25,-3.2],sh:[[-1,-2.2],[1.1,-2.35]],el:[[-1.35,-1.2],[1.6,-1.6]],ha:[[-0.4,-0.3],[1.2,-2.7]],kn:[[0.3,0.25],[0.7,0.55]],ft:[[-0.4,2.5],[1.1,2.3]]},'가슴을 펴고 다리를 꼬아 자신감'],
 cute:['아담하게(무릎 안기)','tri',{head:[0,-2.6],sh:[[-0.9,-1.85],[0.9,-1.85]],el:[[-1.15,-1.15],[1.15,-1.15]],ha:[[-0.35,-0.9],[0.35,-0.9]],kn:[[-0.4,-1.3],[0.4,-1.3]],ft:[[-0.4,0.35],[0.4,0.35]]},'몸 전체를 작게 보여 연약함'],
 wild:['거칠게','tri',{head:[0.25,-3],sh:[[-1.2,-2.1],[1.2,-2.2]],el:[[-1.9,-1.1],[1.9,-2.8]],ha:[[-1.6,-0.1],[1.2,-3.6]],kn:[[-1.7,0.4],[1.6,0.4]],ft:[[-2.2,2.6],[2.1,2.6]]},'체중을 단단히 실어 여유와 박력']};
P.p6_sit=function(h){panelOf(h,560,330,function(s,v){var S=SIT[v.pose],q=S[2],u=34,ox=180,oy=200;function P_(a){return [ox+a[0]*u,oy+a[1]*u];}
  el('rect',{x:ox-70,y:oy-10,width:140,height:18,fill:'#e7e2d6',stroke:BC.line,'stroke-width':1.6},s);ln(s,ox-62,oy+8,ox-62,oy+96,{w:3});ln(s,ox+62,oy+8,ox+62,oy+96,{w:3});
  var hip=[[-0.65,0],[0.65,0]].map(P_);for(var i=0;i<2;i++){capsule(s,[hip[i],P_(q.kn[i]),P_(q.ft[i])],u*0.36,BC.skin,BC.line,2);}
  var sh=q.sh.map(P_);el('path',{d:'M'+P2(sh[0][0],sh[0][1])+' L'+P2(sh[1][0],sh[1][1])+' L'+P2(hip[1][0]+6,hip[1][1])+' L'+P2(hip[0][0]-6,hip[0][1])+'Z',fill:BC.skin,stroke:BC.line,'stroke-width':2.2},s);
  for(var j=0;j<2;j++)capsule(s,[sh[j],P_(q.el[j]),P_(q.ha[j])],u*0.27,BC.skin,BC.line,2);
  var hd=P_(q.head);el('ellipse',{cx:hd[0],cy:hd[1],rx:u*0.42,ry:u*0.52,fill:BC.skin,stroke:BC.line,'stroke-width':2},s);
  var all=[hd].concat(sh,q.ha.map(P_),q.kn.map(P_),q.ft.map(P_));var xs=all.map(function(p){return p[0];}),ys=all.map(function(p){return p[1];});var x0=Math.min.apply(null,xs)-10,x1=Math.max.apply(null,xs)+10,y0=Math.min.apply(null,ys)-u*0.6,y1=Math.max.apply(null,ys)+8;
  var tp=S[1];if(v.tri){if(tp==='inv')quad(s,[[x0,y0],[x1,y0],[(x0+x1)/2+(q.ft[0][0]+q.ft[1][0])*u/4,y1]],'rgba(224,51,127,0.08)',BC.guide,3);else if(tp==='tri')quad(s,[[(x0+x1)/2,y0],[x1,y1],[x0,y1]],'rgba(224,51,127,0.08)',BC.guide,3);else quad(s,[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],'rgba(36,88,214,0.06)',C.blue,2.4);}
  var tl={inv:'역삼각형 — 크게 보이는 실루엣',tri:'삼각형 — 아담하거나 단단한 실루엣',rect:'직사각형 — 성격이 드러나지 않음'}[tp];
  ktxt(s,370,60,S[0],{size:17,fill:C.navy,weight:'bold'});wtxt(s,370,96,tl,18,18,{size:12.5,fill:C.ink,weight:'bold'});wtxt(s,370,150,S[3],18,18,{size:12,fill:C.muted});
  return '<b>'+S[0]+'</b> — '+tl+'. '+S[3]+'. 자신이 있을수록 몸이 열려 무방비해지고, 자신이 없으면 몸을 지키듯 둥글게 말립니다.';});};

/* ---------- 7부 화면: 렌즈와 구도 ---------- */
function lensRatio(f,reach){var head=0.23,d=f/35*1.2;var r=d/Math.max(0.05,d-reach*head);return {d:d,r:r};}
P.p7_lens=function(h){panelOf(h,560,330,function(s,v){var L=lensRatio(v.f,v.reach),fov=2*Math.atan(18/v.f)*180/Math.PI;
  /* 위에서 본 그림 */var cx=40,cy=90,sc=Math.min(60,300/Math.max(L.d,1));el('rect',{x:cx-14,y:cy-10,width:22,height:20,rx:3,fill:C.navy},s);
  var far=cx+L.d*sc;var hw=Math.tan(rad(fov/2))*(far-cx);quad(s,[[cx+8,cy],[far,cy-hw],[far,cy+hw]],'rgba(36,88,214,0.10)','#9bb6ea',1.2);
  el('circle',{cx:Math.min(far,520),cy:cy,r:12,fill:BC.skin,stroke:BC.line,'stroke-width':2},s);var hx=Math.min(far,520)-v.reach*0.23*sc;el('circle',{cx:hx,cy:cy-4,r:6,fill:C.orange},s);
  ktxt(s,cx,cy+36,'카메라',{size:11.5,fill:C.muted});ktxt(s,Math.min(far,520),cy+36,'얼굴까지 '+f2(L.d,2)+' m',{size:11.5,anchor:'middle',fill:C.muted});
  /* 앞에서 본 결과: 얼굴 크기는 같게, 손 크기만 바뀐다 */var fx=180,fy=240;el('rect',{x:30,y:160,width:300,height:160,fill:'#fff',stroke:'#d5dbe2'},s);
  el('ellipse',{cx:fx,cy:fy,rx:30,ry:38,fill:BC.skin,stroke:BC.line,'stroke-width':2},s);capsule(s,[[fx-60,fy+80],[fx-40,fy+48]],26,BC.skin,BC.line,2);
  var hr=16*L.r;el('ellipse',{cx:fx+60,cy:fy+10,rx:hr,ry:hr*1.15,fill:'rgba(232,115,26,0.25)',stroke:C.orange,'stroke-width':2.4},s);
  bar(s,370,200,110,'손 ÷ 얼굴(겉보기 배율)',L.r,1,3,null,f2(L.r,2)+'배');ktxt(s,370,250,'화각 '+f2(fov,1)+'°',{size:13,fill:C.ink,weight:'bold'});ktxt(s,370,272,v.f<=35?'광각: 가까운 것은 크게, 먼 것은 작게':v.f>=85?'망원: 앞뒤 차이가 거의 없음':'표준',{size:12,fill:C.navy,weight:'bold'});
  return '얼굴 크기를 같게 맞추면 카메라는 '+f2(L.d,2)+'m 떨어집니다. 손이 얼굴보다 '+v.reach+'머리('+f2(v.reach*0.23,2)+'m) 앞에 있으니 <b>손의 겉보기 배율</b> = '+f2(L.d,2)+' ÷ ('+f2(L.d,2)+' − '+f2(v.reach*0.23,2)+') = <b>'+f2(L.r,2)+'배</b>. '+(L.r>=1.6?'광각처럼 손이 확 커져 박력이 납니다.':'망원처럼 손과 얼굴의 차이가 거의 없어 평평하고 차분합니다.');});};

P.p7_fov=function(h){panelOf(h,560,330,function(s,v){var fov=2*Math.atan(18/v.f)*180/Math.PI,wall=2*5*Math.tan(rad(fov/2));
  var cx=60,cy=170;el('rect',{x:cx-18,y:cy-12,width:26,height:24,rx:3,fill:C.navy},s);var R=300;var a=rad(fov/2);
  quad(s,[[cx+8,cy],[cx+8+R*Math.cos(a),cy-R*Math.sin(a)],[cx+8+R*Math.cos(a),cy+R*Math.sin(a)]],'rgba(36,88,214,0.10)','#9bb6ea',1.4);
  ln(s,cx+8+R*Math.cos(a)+10,30,cx+8+R*Math.cos(a)+10,310,{stroke:'#c9d3df',w:6});ktxt(s,cx+8+R*Math.cos(a),24,'5 m 뒤의 벽',{size:11.5,anchor:'middle',fill:C.muted});
  el('circle',{cx:cx+140,cy:cy,r:14,fill:BC.skin,stroke:BC.line,'stroke-width':2},s);
  bar(s,410,80,100,'화각',fov,0,120,null,f2(fov,1)+'°');ktxt(s,410,140,'벽이 보이는 폭',{size:12,fill:C.muted,weight:'bold'});ktxt(s,410,160,f2(wall,1)+' m',{size:15,fill:C.ink,weight:'bold'});
  return '<b>화각</b> = 2 × atan(18 ÷ '+v.f+'mm) = <b>'+f2(fov,1)+'°</b>(35mm 필름 가로 기준). 5m 뒤의 벽은 '+f2(wall,1)+'m 폭이 들어옵니다. '+(fov>60?'넓은 화각 — 배경이 많이 들어오고 네 귀퉁이가 휩니다. 과장해서 역동적인 포즈에 씁니다.':fov<30?'좁은 화각 — 배경이 적고 일그러짐이 적어 차분하고 배경을 살릴 때 좋습니다.':'표준 화각 — 눈으로 보는 것과 비슷합니다.');});};

P.p7_thirds=function(h){panelOf(h,560,330,function(s,v){var wide=v.ratio==='w';var W=wide?400:200,H=wide?225:300,x0=(380-W)/2+10,y0=(330-H)/2;
  frame(s,x0,y0,W,H,{w:2.4});[1,2].forEach(function(k){ln(s,x0+W*k/3,y0,x0+W*k/3,y0+H,{stroke:'#f2a7c3',w:1.4});ln(s,x0,y0+H*k/3,x0+W,y0+H*k/3,{stroke:'#f2a7c3',w:1.4});});
  var ex=x0+W*v.x,ey=y0+H*v.y;var g=clipTo(s,x0,y0,W,H);el('ellipse',{cx:ex,cy:ey+8,rx:34,ry:42,fill:BC.skin,stroke:BC.line,'stroke-width':2},g);el('path',{d:'M'+P2(ex-70,ey+140)+' Q'+P2(ex,ey+40)+' '+P2(ex+70,ey+140)+'Z',fill:BC.skin,stroke:BC.line,'stroke-width':2},g);
  el('circle',{cx:ex-10,cy:ey,r:5,fill:'#2b3550'},s);el('circle',{cx:ex+12,cy:ey,r:5,fill:C.orange},s);
  var best=9,bi=null;[1,2].forEach(function(i){[1,2].forEach(function(j){var d=Math.hypot(v.x-i/3,v.y-j/3);if(d<best){best=d;bi=[i,j];}el('circle',{cx:x0+W*i/3,cy:y0+H*j/3,r:4,fill:BC.guide},s);});});
  var on=best<=0.06;ktxt(s,410,80,'가장 가까운 교점까지',{size:12,fill:C.muted,weight:'bold'});ktxt(s,410,100,f2(best,3),{size:15,fill:C.ink,weight:'bold'});okRow(s,410,140,'보여 줄 곳(눈)이 교점 위',on);
  return '<b>삼분할</b>: 가로·세로를 셋으로 나눈 네 교점에 보여 주고 싶은 것을 둡니다. 눈(주황 점)에서 가장 가까운 교점까지 '+f2(best,3)+'(화면 = 1) — '+(on?'교점 위에 있어 정리된 그림입니다.':'교점에서 벗어나 미묘한 느낌입니다. 0.06 안으로 옮겨 보세요.')+' 여러 인물을 둘 때도 교점을 쓰면 정하기 쉽습니다.';});};

P.p7_tri=function(h){panelOf(h,560,330,function(s,v){var x0=40,y0=30,W=300,H=270,c=v.comp;frame(s,x0,y0,W,H,{w:2.4});var g=clipTo(s,x0,y0,W,H);
  if(c==='tri'){quad(g,[[x0+W/2,y0+40],[x0+W-30,y0+H-10],[x0+30,y0+H-10]],'rgba(224,51,127,0.18)',BC.guide,2);figure(g,{x:x0+W/2,top:y0+50,T:210,heads:6.5,sh:1.4,type:'plain',pose:{lL:16,lR:16,aL:30,eL:-100,aR:30,eR:-100}});}
  if(c==='inv'){quad(g,[[x0+30,y0+20],[x0+W-30,y0+20],[x0+W/2,y0+H-20]],'rgba(224,51,127,0.18)',BC.guide,2);figure(g,{x:x0+W/2,top:y0+50,T:200,heads:6.5,sh:1.4,type:'plain',pose:{aL:140,aR:140,lL:2,lR:2,kR:-30,tipR:true}});}
  if(c==='gold'){var r=W,yy=y0;var px=x0,py=y0,w=W,hh=H;var col=BC.guide;for(var i=0;i<6;i++){var a=w>hh?hh:w;var d='';
      if(i%4===0){d='M'+P2(px,py+hh)+' A'+a+' '+a+' 0 0 1 '+P2(px+a,py+hh-a);px+=a;w-=a;}
      else if(i%4===1){d='M'+P2(px,py)+' A'+a+' '+a+' 0 0 1 '+P2(px+a,py+a);hh-=a;py+=a;}
      else if(i%4===2){d='M'+P2(px+w,py)+' A'+a+' '+a+' 0 0 1 '+P2(px+w-a,py+a);w-=a;}
      else{d='M'+P2(px+w,py+hh)+' A'+a+' '+a+' 0 0 1 '+P2(px+w-a,py+hh-a);hh-=a;}
      pth(g,d,{stroke:col,w:2});}
    figure(g,{x:x0+W*0.62,top:y0+30,T:230,heads:6.5,sh:1.4,type:'plain',pose:{aL:120,eL:30,tilt:-6,ptilt:6,shift:0.4}});}
  if(c==='sym'){ln(g,x0+W/2,y0,x0+W/2,y0+H,{stroke:BC.guide,w:2,dash:'6 5'});figure(g,{x:x0+W/2-60,top:y0+40,T:220,heads:6.5,sh:1.35,type:'plain',pose:{aR:60,eR:-70},mark:'haru'});figure(g,{x:x0+W/2+60,top:y0+40,T:220,heads:6.5,sh:1.35,type:'plain',pose:{aL:60,eL:-70},mark:'moa'});}
  var D={tri:['삼각 구도','안정감·무게. 여러 사람을 세울 때도 좋다. 움직임이 큰 그림에는 조금 심심'],inv:['역삼각 구도','불안·약동감. 꼭짓점에 시선을 모으고 손을 앞으로 내미는 박력 있는 그림에'],gold:['황금비 나선','1 : 1.618. 나선을 따라 그리면 흐름이 생겨 아름답다'],sym:['대칭 구도','거울처럼 맞대어 두 사람의 관계를 보인다']}[c];
  ktxt(s,370,60,D[0],{size:17,fill:C.navy,weight:'bold'});wtxt(s,370,96,D[1],16,18,{size:12.5,fill:C.ink});ktxt(s,370,220,'황금비: 1000 → '+f2(1000/1.618,0),{size:12,fill:C.muted});
  return '<b>'+D[0]+'</b> — '+D[1]+'. 황금비는 1 : 1.618이라서 가로 1000px의 화면을 나누면 '+f2(1000/1.618,0)+'px 자리가 됩니다. 구도는 감각보다 패턴입니다. 무엇을 전하고 싶은지 먼저 정하세요.';});};

/* ---------- 8부 옷 주름과 소품 ---------- */
P.p8_fold=function(h){panelOf(h,560,330,function(s,v){var D=v.D,L=v.L,sl=L-D;var x0=280-D/2,x1=280+D/2,y=70;
  el('circle',{cx:x0,cy:y,r:7,fill:C.orange},s);el('circle',{cx:x1,cy:y,r:7,fill:C.orange},s);
  if(sl<=0){quad(s,[[x0,y],[x1,y],[x1,y+90],[x0,y+90]],'#eef3fb',BC.line,2);for(var i=0;i<5;i++){ln(s,x0+4,y+4,x0+D*0.2+i*D*0.15,y+86,{stroke:C.blue,w:1.4,op:0.8});ln(s,x1-4,y+4,x1-D*0.2-i*D*0.15,y+86,{stroke:C.blue,w:1.4,op:0.8});}}
  else{var sag=Math.sqrt(3*D*sl/8);var d='M'+P2(x0,y)+' Q'+P2(280,y+sag*2)+' '+P2(x1,y)+' L'+P2(x1+sl*0.12,y+90+sag)+' Q'+P2(280,y+90+sag*1.6)+' '+P2(x0-sl*0.12,y+90+sag)+'Z';el('path',{d:d,fill:'#fde9ef',stroke:BC.line,'stroke-width':2},s);
    var n=Math.max(1,Math.round(sl/18));for(var k=0;k<n;k++){var xx=x0+D*(k+0.5)/n;pth(s,'M'+P2(xx,y+sag*0.6)+' Q'+P2(xx+6,y+sag+50)+' '+P2(xx,y+80+sag*1.2),{stroke:BC.guide,w:1.6});}
    ln(s,x1+60,y,x1+60,y+sag,{stroke:C.green,w:2});ktxt(s,x1+66,y+sag/2+4,'처짐 '+f2(sag,0),{size:12,fill:C.green,weight:'bold'});}
  ktxt(s,30,280,'천 길이 '+L+' · 기점 거리 '+D+' · 여유 '+sl,{size:13,fill:C.ink,weight:'bold'});
  return sl<=0?'<b>당김</b> — 여유가 '+sl+'이라 천이 두 기점에서 서로 당깁니다. 주름은 기점에서 뻗는 곧은 선이 됩니다(몸에 딱 붙는 옷, 팔을 든 옷).':'<b>늘어짐</b> — 여유 '+sl+' → 처짐 = √(3 × 거리 × 여유 ÷ 8) = √(3 × '+D+' × '+sl+' ÷ 8) = <b>'+f2(Math.sqrt(3*D*sl/8),1)+'</b>. 천이 닿은 곳을 기점으로 중력을 따라 U자 주름이 늘어집니다(헐렁한 옷, 넓은 소매).';});};

P.p8_skirt=function(h){panelOf(h,560,330,function(s,v){var w=v.wind,soft=v.cloth==='soft';var cx=200,wy=70,hy=230,rx=120,ry=28;
  el('rect',{x:cx-50,y:wy-22,width:100,height:24,rx:4,fill:'#f5e6ee',stroke:BC.line,'stroke-width':2},s);
  if(v.cone){quad(s,[[cx,wy-70],[cx+rx+10,hy],[cx-rx-10,hy]],'none',BC.guide,1.4);el('ellipse',{cx:cx,cy:hy,rx:rx+10,ry:ry,fill:'none',stroke:BC.guide,'stroke-width':1.4,'stroke-dasharray':'5 4'},s);}
  var pts=[];var N=72;for(var i=0;i<=N;i++){var t=i/N*2*Math.PI;var x=rx*Math.cos(t)*(1+0.35*w*Math.cos(t))+ (v.eight?0:0),y=ry*Math.sin(t)+(v.eight?w*ry*1.6*Math.sin(2*t):w*8*Math.sin(t));
    if(soft)y+=Math.sin(t*9)*4*(0.4+w);pts.push([cx+x+w*30,hy+y-w*30*Math.max(0,Math.cos(t))]);}
  var front=pts.filter(function(p,i){var t=i/N*2*Math.PI;return Math.sin(t)>=0;});
  el('path',{d:'M'+pts.map(function(p){return P2(p[0],p[1]);}).join(' L')+'Z',fill:'rgba(107,79,176,0.10)',stroke:BC.line,'stroke-width':2.2},s);
  for(var k=0;k<14;k++){var t2=Math.PI*(k+0.5)/14;var idx=Math.round(t2/(2*Math.PI)*N);var p=pts[idx];ln(s,cx-40+80*(1-(k+0.5)/14),wy+2,p[0],p[1],{w:1.3,op:0.7});}
  var score=clamp((v.eight?0.5:0.1)+w*0.4+(soft?0.1:0),0,1);bar(s,360,60,130,'약동감',score,0,1,[0.6,1],f2(score,2));
  wtxt(s,360,100,soft?'부드러운 천: 잔물결이 많고 몸선이 드러남':'뻣뻣한 천: 주름이 크게 펼쳐질 뿐',15,17,{size:12,fill:C.ink,weight:'bold'});wtxt(s,360,150,v.eight?'밑단을 8자로: 뒤쪽도 펼쳐진다는 것을 보여 준다':'밑단이 둥근 원: 바람이 불어도 평면적',16,18,{size:12,fill:C.muted});
  return '<b>스커트</b>는 원뿔(삼각형 아님)로 잡고, 움직일 때는 밑단을 8자로 그립니다. 바람 '+f2(w,2)+' · 약동감(예시) '+f2(score,2)+'. 나부끼는 쪽을 크게 하면 강약이 생깁니다. 허리띠를 잊지 마세요.';});};

P.p8_frill=function(h){panelOf(h,560,330,function(s,v){var n=v.n,a=v.amp,circ=v.kind==='circle';var x0=40,x1=520,y=150;var r=rng(7);var top='',bot='';var W=(x1-x0)/n;
  for(var i=0;i<n;i++){var xa=x0+i*W,xm=xa+W/2,xb=xa+W;var hh=(circ?60:24)*a*(0.7+r()*0.6);var lift=circ?-hh:hh*0.4;
    top+=(i?' ':'M'+P2(xa,y))+' Q'+P2(xm,y+lift-hh*0.2)+' '+P2(xb,y);
    bot+=(i?' ':'M'+P2(xa,y+70))+(v.round?' Q'+P2(xm,y+70+hh*(circ?0.9:0.5))+' '+P2(xb,y+70):' L'+P2(xm,y+70+hh*(circ?0.9:0.5))+' L'+P2(xb,y+70));
    ln(s,xm,y+6,xm,y+64,{w:1.2,op:0.5});el('path',{d:'M'+P2(xa+W*0.25,y+12)+' Q'+P2(xm,y+30)+' '+P2(xb-W*0.25,y+12),fill:'rgba(107,79,176,0.18)',stroke:'none'},s);}
  pth(s,top,{w:2.2});pth(s,bot,{w:2.2,stroke:v.round?BC.line:C.red});ln(s,x0,y,x0,y+70,{w:2});ln(s,x1,y,x1,y+70,{w:2});
  ln(s,x0,y-50,x1,y-50,{stroke:'#c9d3df',w:8});ktxt(s,x0,y-62,circ?'원 프릴: 원형으로 자른 천, 개더 없음 → 위로 부풀어 푹신':'개더 프릴: 곧게 자른 천에 주름을 모음 → 찌그러져 잘다',{size:12,fill:C.ink,weight:'bold'});
  var soft=clamp((v.round?0.5:0)+(circ?0.3:0.15)+a*0.2,0,1);bar(s,40,280,180,'부드러워 보임',soft,0,1,[0.6,1],f2(soft,2));
  return '<b>'+(circ?'원 프릴':'개더 프릴')+'</b> · 주름 '+n+'개. '+(v.round?'아랫선도 윗선처럼 둥글게(U) 그려 푹신합니다.':'아랫선이 뾰족(∧)해서 딱딱해 보입니다 — 아랫선도 둥글게 그려 보세요.')+' 주름의 모임점(접힌 곳의 꼭짓점)을 가지런히 하면 깔끔합니다.';});};

P.p8_props=function(h){panelOf(h,560,330,function(s,v){var p=v.prop,t=v.turn,ok=v.rule;var cx=180,cy=160;
  el('ellipse',{cx:cx,cy:cy,rx:92,ry:110,fill:'#dbe6fb',stroke:BC.line,'stroke-width':2},s);var mid=cx+Math.sin(rad(t))*70;ln(s,mid,cy-110,mid,cy+108,{stroke:'#fff',w:2});
  var txt='';
  if(p==='glasses'){var w=46,wn=ok?w*Math.cos(rad(Math.max(0,t-15))):w,wf=ok?w*Math.cos(rad(t+15)):w;var ey=cy-6;
    el('rect',{x:mid-6-wn,y:ey-16,width:wn,height:30,rx:5,fill:'rgba(255,255,255,0.4)',stroke:'#1a1a1a','stroke-width':4},s);el('rect',{x:mid+6,y:ey-16,width:wf,height:30,rx:5,fill:'rgba(255,255,255,0.4)',stroke:'#1a1a1a','stroke-width':4},s);ln(s,mid-6,ey-8,mid+6,ey-8,{w:3,stroke:'#1a1a1a'});
    if(ok){el('circle',{cx:mid-4,cy:ey+10,r:3,fill:'#1a1a1a'},s);el('circle',{cx:mid+4,cy:ey+10,r:3,fill:'#1a1a1a'},s);}
    ln(s,mid+6+wf,ey-8,cx+90,ey-2,{w:3.5,stroke:'#1a1a1a'});
    txt='<b>안경</b>: 보이는 렌즈 폭 = 폭 × cos(돌린 각 ∓ 15°). 돌림 '+t+'° → 가까운 쪽 '+f2(ok?Math.cos(rad(Math.max(0,t-15))):1,2)+', 먼 쪽 '+f2(ok?Math.cos(rad(t+15)):1,2)+'. '+(ok?'얼굴의 깊이에 맞춰 안경에도 원근이 붙고, 코받침과 다리(템플)가 보입니다.':'좌우가 똑같아 얼굴은 깊이가 있는데 안경만 평면입니다.');}
  if(p==='cap'){var crown='M'+P2(cx-95,cy-30)+' Q'+P2(cx,cy-150)+' '+P2(cx+95,cy-30)+'Z';el('path',{d:crown,fill:'#7aa6e8',stroke:BC.line,'stroke-width':2},s);var vy=cy-30,va=ok?16:0;
    el('path',{d:'M'+P2(mid-40,vy)+' Q'+P2(mid-90,vy+10+va)+' '+P2(mid-120,vy+24+va*1.5)+' L'+P2(mid+10,vy+18+va)+' Q'+P2(mid,vy+6)+' '+P2(mid-40,vy)+'Z',fill:'#5b88d4',stroke:BC.line,'stroke-width':2},s);
    txt='<b>캡</b>: 크라운(머리를 덮는 부분)과 챙(바이저)의 각 '+(ok?'16°':'0°')+'. '+(ok?'챙이 휘어 있으면 크라운과 각을 이루는 경우가 대부분입니다. 챙 끝은 산 모양으로 휩니다.':'크라운과 챙이 거의 평행해 납작하게 붙은 판처럼 보입니다.');}
  if(p==='bag'){el('rect',{x:cx-80,y:cy-90,width:160,height:190,rx:40,fill:'#eef3fb',stroke:BC.line,'stroke-width':2.2},s);el('rect',{x:cx-60,y:cy+20,width:120,height:70,rx:16,fill:'#dbe6fb',stroke:BC.line,'stroke-width':1.8},s);
    var gap=ok?22:70;[-1,1].forEach(function(k){pth(s,'M'+P2(cx+k*gap/2,cy-86)+' C'+P2(cx+k*(gap/2+40),cy-150)+' '+P2(cx+k*120,cy-40)+' '+P2(cx+k*100,cy+80),{w:10,stroke:'#f2a7c3'});pth(s,'M'+P2(cx+k*gap/2,cy-86)+' C'+P2(cx+k*(gap/2+40),cy-150)+' '+P2(cx+k*120,cy-40)+' '+P2(cx+k*100,cy+80),{w:1.4});
      el('rect',{x:cx+k*112-(ok?(k>0?0:12):(k>0?12:0)),y:cy+10,width:12,height:16,fill:'#bbb',stroke:BC.line,'stroke-width':1.4},s);});
    txt='<b>배낭</b>: 멜빵 뿌리 간격 '+gap+'px, 쇠붙이는 '+(ok?'바깥쪽':'안쪽')+'. '+(ok?'멜빵의 뿌리가 가깝고 쇠붙이가 바깥을 향해 실물답습니다.':'멜빵 뿌리가 멀리 떨어지고 쇠붙이가 안쪽을 향해 어색합니다.');}
  ktxt(s,330,60,{glasses:'안경',cap:'캡',bag:'배낭'}[p],{size:17,fill:C.navy,weight:'bold'});okRow(s,330,90,'원리 적용',ok);ktxt(s,330,120,'고개 돌림 '+t+'°',{size:12.5,fill:C.ink});
  return txt;});};

/* ---------- 9부 AI 문장 ---------- */
var SLOT=[['ratio','비율','Body: adult, about 7 heads tall, crotch at half height, shoulders 1.4 heads wide.'],['pose','포즈','Pose: weight on her left leg, shoulders and hips tilted opposite (contrapposto), S-curved axis.'],['hand','손','Hands: right hand on her hip, left hand holding a mug by the handle with two fingers, little finger supporting.'],['foot','발·신발','Feet: low-top sneakers firmly on the ground, toes slightly lifted.'],['lens','렌즈·구도','Camera: 50mm eye level, full body, eyes on the upper-right third intersection.'],['cloth','옷·소품','Clothes: lab coat hanging with soft vertical folds from the shoulders, knee-length skirt with a cone silhouette.']];
P.p9_order=function(h){panelOf(h,560,330,function(s,v){var on=SLOT.filter(function(q){return v[q[0]];});
  SLOT.forEach(function(q,i){var x=24+i*88;el('rect',{x:x,y:30,width:80,height:46,rx:8,fill:v[q[0]]?'#e8f6ec':'#f2f4f7',stroke:v[q[0]]?C.green:'#d5dbe2','stroke-width':1.6},s);ktxt(s,x+40,58,(i+1)+' '+q[1],{size:12.5,anchor:'middle',fill:C.ink,weight:'bold'});});
  var lines=['Full-body illustration of Moa (adult, twenties).'].concat(on.map(function(q){return q[2];}));var y=104;lines.forEach(function(l){wtxt(s,24,y,l,70,16,{size:11.5,fill:C.ink});y+=16*Math.ceil(l.length/70)+4;});
  var miss=SLOT.filter(function(q){return !v[q[0]];}).map(function(q){return q[1];});
  return '<b>'+on.length+' / 6 조각</b>. '+(miss.length?'빠진 조각: '+miss.join(' · ')+' — AI가 빈자리를 평균값(차렷, 정면, 손은 숨김)으로 채웁니다.':'비율 → 포즈 → 손 → 발 → 렌즈·구도 → 옷·소품 순서가 1~8부와 같습니다. 고칠 때도 이 순서로 점검합니다.');});};

P.p9_hand=function(h){panelOf(h,560,330,function(s,v){var base={none:0,count:0.05,pose:0.25}[v.how];var p=clamp(0.35+0.012*v.size+base-0.2*(v.overlap?1:0)+0.05*(v.prop?1:0),0.02,0.98);
  for(var i=0;i<10;i++){var x=40+(i%5)*62,y=40+Math.floor(i/5)*80;var good=i<Math.round(p*10);hand(s,x+26,y+60,30,{spread:good?4:14,mitten:false,fl:good?0.95:1.2,thumbAng:good?28:60});if(!good){el('circle',{cx:x+26,cy:y+22,r:24,fill:'none',stroke:C.red,'stroke-width':2},s);}}
  bar(s,360,60,130,'한 장이 맞을 확률',p,0,1,[0.7,1],f2(p,2));ktxt(s,360,110,'열 장 중 약 '+Math.round(p*10)+'장',{size:15,fill:C.ink,weight:'bold'});
  return '<b>맞을 확률</b>(예시) = 0.35 + 0.012 × 손 크기('+v.size+'%) + 손 문장('+f2(base,2)+') − 0.2 × 겹침 + 0.05 × 쥔 물건 = <b>'+f2(p,2)+'</b>. "손가락 다섯"처럼 개수만 적기보다, 미톤 모양과 쥐는 법(어느 손가락이 어디에)을 적는 편이 훨씬 잘 맞습니다. 깍지처럼 손이 겹치면 실패가 늘어납니다.';});};

P.p9_lens=function(h){panelOf(h,560,330,function(s,v){var F={none:50,tele:135,normal:50,wide:24,fish:14}[v.lens];var L=lensRatio(F,v.fore?2:0.5);
  var fig=figure(s,{x:170,top:40,T:270,heads:6.5,sh:1.4,type:'plain',pose:{aR:80,eR:-10,aL:12},mark:'moa'});var r=12*L.r;el('ellipse',{cx:fig.haR[0],cy:fig.haR[1],rx:r,ry:r*1.15,fill:'rgba(232,115,26,0.3)',stroke:C.orange,'stroke-width':2.4},s);
  var phrase={none:'(렌즈를 적지 않음 — 표준에 가까운 평평한 그림)',tele:'telephoto 135mm, flat perspective, calm',normal:'50mm standard lens, eye level',wide:'wide-angle 24mm lens, strong perspective, hand foreshortened toward the camera',fish:'fisheye 14mm, extreme distortion'}[v.lens];
  wtxt(s,330,60,phrase,26,18,{size:12.5,fill:C.ink,weight:'bold'});bar(s,330,170,130,'손의 겉보기 배율',L.r,1,3.2,null,f2(L.r,2)+'배');
  return '<b>렌즈 낱말</b>: '+phrase+'. 초점거리 '+F+'mm로 보면 손의 겉보기 배율은 '+f2(L.r,2)+'배입니다(7부 식). 박력 있는 손을 원하면 렌즈와 "손을 카메라 쪽으로"를 함께 적습니다. 어안은 일그러짐이 커서 캐릭터가 무너지기 쉽습니다.';});};

P.p9_sheet=function(h){panelOf(h,560,330,function(s,v){var p=v.p,n=v.n,all=Math.pow(p,n),tries=n/p;
  for(var i=0;i<n;i++){var x=24+(i%8)*40,y=40+Math.floor(i/8)*80;figure(s,{x:x+16,top:y,T:66,heads:6.5,sh:1.4,type:'plain',pose:{aL:10+i*7%40,aR:10+i*11%50}});}
  bar(s,370,60,120,'모두 한 번에 맞을 확률',all,0,1,null,f2(all,2));if(v.fix==='partial'){ktxt(s,370,120,'한 장씩 고칠 때 기대 횟수',{size:12,fill:C.muted,weight:'bold'});ktxt(s,370,140,f2(tries,1)+' 번',{size:15,fill:C.ink,weight:'bold'});}
  return '<b>'+n+'포즈 시트</b>를 한 번에 맞힐 확률 = '+f2(p,2)+'^'+n+' = <b>'+f2(all,2)+'</b>. '+(v.fix==='partial'?'기준 그림을 정하고 틀린 포즈만 부분 수정으로 다시 그리면, 평균 '+f2(tries,1)+'번이면 모두 맞습니다(n ÷ p).':'한 번에 모두 맞히려 하면 대부분 어딘가 틀립니다. "한 장씩 고치기"를 골라 보세요.');});};

/* ---------- 10부: 앳된 체형 쏠림 ---------- */
P.p10_drift=function(h){panelOf(h,560,330,function(s,v){var eff=v.heads/v.head*(0.5+0.5*v.leg);var a=clamp((eff-4.5)/2.5-(v.cheek?0.15:0),0,1);
  figure(s,{x:150,top:24,T:290,heads:v.heads/v.head,sh:1.35,hip:1.3,crot:0.5/v.leg>0.6?0.6:0.5*(1/(0.5+0.5*v.leg)),type:'plain',mark:'haru'});
  bar(s,330,60,150,'성인으로 읽힘',a,0,1,[0.8,1],f2(a,2));var lb=a>=0.8?'성인 체형':a>=0.5?'애매함 — 문장에 성인 비율을 적기':'어려 보임 — 다시 그리기';ktxt(s,330,110,lb,{size:14,fill:a>=0.8?C.green:C.red,weight:'bold'});
  wtxt(s,330,150,'캐릭터의 나이는 겉모습이 아니라 설정으로 정합니다. 그래도 그림이 설정보다 어려 보이면 비율 문장을 고칩니다.',22,18,{size:12,fill:C.muted});
  return '<b>실제 등신</b> = '+v.heads+' ÷ 머리 크기 '+f2(v.head,2)+' × (0.5 + 0.5 × 다리 '+f2(v.leg,2)+') = '+f2(eff,2)+' → 성인으로 읽힘 '+f2(a,2)+'(예시). 큰 머리, 짧은 다리, 둥근 볼과 큰 눈이 겹치면 성인 캐릭터도 어려 보입니다. 문장에 "adult, about 7 heads tall, long legs"를 적고, 꼬마 디자인은 "chibi deformation of an adult character"로 적습니다.';});};

/* ---------- 목차: 몸 부품 지도 ---------- */
var MAPP=[['손','01_hand',['haR',0,-1]],['발·신발','02_foot',['anR',1,0]],['팔과 다리','03_limb',['elL',-1,0]],['비율·꼬마','04_ratio',['headC',-1,0]],['밑그림·관절 범위','05_atari',['shL',-1,-1]],['포즈','06_pose',['pelvC',1,0]],['렌즈·구도','07_camera',['headC',1,-1]],['옷 주름·소품','08_cloth',['kL',-1,1]]];
P.p0_map=function(h){var cur=null;function draw(){var s=svgOf(h,600,360,'몸 부품 지도');bg(s,600,360);var fig=figure(s,{x:300,top:24,T:310,heads:7,sh:1.4,hip:1.35,type:'balance',pose:{aR:30,eR:-20},mark:'haru'});
    MAPP.forEach(function(m,i){var pt=fig[m[2][0]];var lx=i<4?40:440,ly=50+(i%4)*76;
      var g=el('g',{style:'cursor:pointer'},s);ln(g,pt[0],pt[1],lx+(lx<300?120:0),ly+10,{stroke:cur===i?C.orange:'#9aa5b1',w:1.4,dash:'4 3'});el('circle',{cx:pt[0],cy:pt[1],r:6,fill:cur===i?C.orange:BC.guide},g);
      el('rect',{x:lx,y:ly-8,width:120,height:30,rx:8,fill:cur===i?'#fff7ec':'#fff',stroke:cur===i?C.orange:'#d5dbe2','stroke-width':1.4},g);ktxt(g,lx+60,ly+12,(i+1)+'부 '+m[0],{size:12.5,anchor:'middle',fill:C.ink,weight:'bold'});
      g.addEventListener('click',function(){cur=i;draw();});});
    out(h).innerHTML=cur==null?'부품을 눌러 보세요. 배우는 부로 가는 길이 나옵니다.':'<b>'+MAPP[cur][0]+'</b> — 자세히 배우는 곳: <a href="'+MAPP[cur][1]+'.html">'+(cur+1)+'부</a>';}
  draw();};

/* ---------- 10부: 실패 그림과 진단 순서 ---------- */
var FCHK=['① 비율 — 등신·가운데·너비','② 관절·부품 — 손·발·관절 범위','③ 포즈·무게 — 축·어깨선과 골반선','④ 렌즈·구도 — 원근·교점·도형','⑤ 옷·소품·고정값 — 기점·소품 원근·고정값'];
var FCASE=[['다리가 짧아진 모아',1],['손가락이 엉킨 하루',2],['땅에서 뜬 시아',2],['어깨와 골반이 같이 기운 시아',3],['박력 없는 내민 손',4],['평면 안경의 박사',5],['리본이 반대쪽인 모아',5],['어려 보이는 하루',1]];
function failFig(s,x,top,T,i,mark){var hit=null,f;var ring_=function(p,r){if(mark!==false)el('circle',{cx:p[0],cy:p[1],r:r,fill:'none',stroke:C.red,'stroke-width':2.6,'stroke-dasharray':'6 4'},s);};
  if(i===0){f=figure(s,{x:x,top:top+T*0.12,T:T*0.88,heads:5.2,sh:1.3,hip:1.3,crot:0.6,type:'plain',mark:'moa'});ring_([x,f.crY],30);}
  if(i===1){f=figure(s,{x:x,top:top,T:T,heads:7,sh:1.35,hip:1.35,type:'plain',pose:{aL:40,eL:-110},mark:'haru'});var h=f.haL;for(var k=0;k<6;k++)ln(s,h[0]-8+k*3,h[1]-4,h[0]-12+k*5,h[1]-18-((k*7)%5),{w:2});ring_(h,22);}
  if(i===2){f=figure(s,{x:x,top:top-14,T:T,heads:7,sh:1.35,hip:1.35,type:'plain',pose:{lR:4,lL:4,tipL:true,tipR:true},mark:'sia'});ln(s,x-120,top+T+6,x+120,top+T+6,{stroke:'#9aa5b1',w:2});ring_([x,top+T-8],34);}
  if(i===3){f=figure(s,{x:x,top:top,T:T,heads:7,sh:1.35,hip:1.35,type:'plain',pose:{tilt:9,ptilt:-9,shift:-0.5,lL:8,lR:2},mark:'sia'});ln(s,f.shL[0]-18,f.shL[1],f.shR[0]+18,f.shR[1],{stroke:C.blue,w:2.4});ln(s,f.oL[0]-18,f.oL[1],f.oR[0]+18,f.oR[1],{stroke:BC.guide,w:2.4});ring_([x,(f.shL[1]+f.oL[1])/2],60);}
  if(i===4){f=figure(s,{x:x,top:top,T:T,heads:7,sh:1.35,hip:1.35,type:'plain',pose:{aR:80,eR:-10,aL:12},mark:'moa'});el('ellipse',{cx:f.haR[0],cy:f.haR[1],rx:10,ry:11,fill:'rgba(232,115,26,0.25)',stroke:C.orange,'stroke-width':2},s);ring_(f.haR,24);}
  if(i===5){f=figure(s,{x:x,top:top,T:T,heads:7,sh:1.5,hip:1.3,type:'plain',pose:{head:0,headX:0.3},mark:'doctor'});var c=f.headC;el('rect',{x:c[0]-16,y:c[1]-4,width:13,height:9,fill:'none',stroke:C.teal,'stroke-width':2.4},s);el('rect',{x:c[0]+3,y:c[1]-4,width:13,height:9,fill:'none',stroke:C.teal,'stroke-width':2.4},s);ring_(c,26);}
  if(i===6){f=figure(s,{x:x,top:top,T:T,heads:7,sh:1.35,hip:1.35,type:'plain',mark:''});var c2=f.headC,rr=T/7*0.45;var bx=c2[0]-rr*0.95,by=c2[1]-rr*0.6;quad(s,[[bx,by],[bx-10,by-7],[bx-10,by+7]],'#fff',BC.line,1.6);quad(s,[[bx,by],[bx+10,by-7],[bx+10,by+7]],'#fff',BC.line,1.6);ring_([bx,by],18);}
  if(i===7){f=figure(s,{x:x,top:top+T*0.15,T:T*0.85,heads:4.8,sh:1.2,hip:1.2,crot:0.56,type:'plain',mark:'haru'});ring_(f.headC,T*0.85/4.8*0.62);}
  return f;}
P.p10_order=function(h){var step=0,last=-1;var W=560,H=330;function draw(){var v=V(h);var k=+v.c;if(k!==last){step=0;last=k;}var F=FCASE[k];var s=svgOf(h,W,H,'실패 진단');bg(s,W,H);
    failFig(s,125,20,270,k,step>=F[1]);lab(s,125,318,F[0],{size:12.5});
    FCHK.forEach(function(t,i){var y=40+i*52;var hit=i+1===F[1],done=i<step;var col=done?(hit?C.red:C.green):'#9aa5b1';var g=el('g',{style:'cursor:pointer'},s);
      el('rect',{x:250,y:y-22,width:295,height:42,rx:8,fill:done?(hit?'#fdecec':'#e8f6ec'):'#fff',stroke:col},g);ktxt(g,262,y+4,t,{size:12,fill:C.ink});if(done)ktxt(g,535,y+4,hit?'걸림':'통과',{size:12.5,anchor:'end',fill:col,weight:'bold'});
      g.addEventListener('click',function(){if(i===step&&step<F[1]){step++;draw();}});});
    out(h).innerHTML=step<F[1]?'점검표 '+(step+1)+'번 줄을 눌러 짚어 보세요.':'<b>처음 걸린 곳: '+FCHK[F[1]-1].split(' — ')[0]+'</b>. 여기 하나만 고치는 문장을 넣어 다시 만듭니다. 아래 줄은 고친 뒤에 다시 봅니다.';}
  allIn(h,draw);draw();};
/* ===================== 실전 연습장 (14 몸 부품 편) ===================== */
function practice(){tpl();var root=document.getElementById('practice');if(!root)return;var tabs=root.querySelectorAll('.tabs button'),scenes=root.querySelectorAll('.scene');
  function show(id){tabs.forEach(function(b){b.classList.toggle('on',b.dataset.t===id);});scenes.forEach(function(s){s.classList.toggle('on',s.id===id);});if(history.replaceState)history.replaceState(null,'','#'+id);}
  tabs.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.t);});});var hsh=(location.hash||'').slice(1);show([].some.call(scenes,function(s){return s.id===hsh;})?hsh:'assemble');
  assemble();guessDesk();workshop();desk();}
function wire(S,f){S.querySelectorAll('.ctrl input,.ctrl select').forEach(function(i){i.addEventListener(i.tagName==='SELECT'||i.type==='checkbox'?'change':'input',f);});}
function sv(S,cls,W,H,label){var s=el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':label});var g=S.querySelector(cls);g.innerHTML='';g.appendChild(s);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);return s;}

/* 비율 조립대: 목표 체형마다 판정 규칙 */
var ASM={adult:['7등신 성인(시아)','sia',{heads:7,sh:1.35,hip:1.35,crot:0.5},function(v){var r=v.sh/v.hip;return [['등신 6.5~7.5',v.heads>=6.5&&v.heads<=7.5],['가랑이가 가운데(0.48~0.52)',v.crot>=0.48&&v.crot<=0.52],['어깨 ÷ 골반 1.1 이하',r<=1.1],['위아래 마디 같음(0.9~1.1)',v.seg>=0.9&&v.seg<=1.1]];}],
 male:['박사 체형(성인 남성)','doctor',{heads:7.5,sh:2,hip:1.3,crot:0.5},function(v){var r=v.sh/v.hip;return [['등신 7~8',v.heads>=7&&v.heads<=8],['가랑이가 가운데(0.48~0.52)',v.crot>=0.48&&v.crot<=0.52],['어깨 ÷ 골반 1.4 이상',r>=1.4],['위아래 마디 같음(0.9~1.1)',v.seg>=0.9&&v.seg<=1.1]];}],
 neutral:['6.5등신 중성 실루엣(하루)','haru',{heads:6.5,sh:1.6,hip:1.3,crot:0.5},function(v){var r=v.sh/v.hip;return [['등신 6~7',v.heads>=6&&v.heads<=7],['가랑이가 가운데(0.48~0.52)',v.crot>=0.48&&v.crot<=0.52],['어깨 ÷ 골반 1.1~1.4',r>1.1&&r<1.4],['위아래 마디 같음(0.9~1.1)',v.seg>=0.9&&v.seg<=1.1]];}],
 chibi:['2.5등신 꼬마(모아, 성인 캐릭터 축소)','moa',{heads:2.5,sh:1.2,hip:1.2,crot:0.5},function(v){return [['등신 2~3',v.heads>=2&&v.heads<=3],['가랑이가 가운데(0.45~0.55)',v.crot>=0.45&&v.crot<=0.55],['어깨 ÷ 골반 0.9~1.1',v.sh/v.hip>=0.9&&v.sh/v.hip<=1.1],['마디 비율 0.9~1.1',v.seg>=0.9&&v.seg<=1.1]];}]};
function assemble(){var S=document.getElementById('assemble');if(!S)return;var q=function(n){return S.querySelector('[name='+n+']');};var touched=false,hit={};
  function upd(e){if(e)touched=true;var tk=q('target').value,A=ASM[tk];var v={};['heads','sh','hip','crot','seg'].forEach(function(n){v[n]=+q(n).value;});
    var it=A[3](v);var all=it.every(function(x){return x[1];});if(all&&touched)hit[tk]=1;
    board(S.querySelector('.board'),it.map(function(x){return [x[0],x[1]?'맞음':'아직',x[1]];}));
    var s=sv(S,'.g1',430,340,'내 조립');var T=300;figure(s,{x:215,top:20,T:T,heads:v.heads,sh:v.sh,hip:v.hip,crot:v.crot,type:'plain',mark:A[1]});
    for(var k=0;k<=Math.ceil(v.heads);k++){var y=20+T/v.heads*k;if(y<=20+T)ln(s,60,y,110,y,{stroke:'#9bd3ae',w:1.4});}
    ln(s,40,20+T*v.crot,390,20+T*v.crot,{stroke:C.orange,w:1.4,dash:'6 4'});lab(s,215,334,'내 조립 · '+f2(v.heads,1)+'등신 · 어깨 ÷ 골반 '+f2(v.sh/v.hip,2));
    var s2=sv(S,'.g2',360,340,'목표 견본');var t=A[2];figure(s2,{x:180,top:20,T:300,heads:t.heads,sh:t.sh,hip:t.hip,crot:t.crot,type:'plain',mark:A[1]});lab(s2,180,334,'목표: '+A[0]+(hit[tk]?' ✓':''));
    var M=[!!hit.adult,!!hit.male,Object.keys(hit).length===4];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['doctor','e10','박사','목표: '+A[0]+'. 맞은 항목 '+it.filter(function(x){return x[1];}).length+' / 4.'],['sia','e10','시아',all?'평가단이 '+A[0]+'(으)로 읽었어요!':'아직 맞지 않은 곳이 있어요. 등신 → 가운데 → 너비 → 마디 순서로 보세요.'],['fruitfly','e09','초파리',tk==='chibi'?'꼬마도 성인 모아야. 고정값은 그대로, 비율만 줄여.':'키는 머리로, 가운데는 가랑이, 남녀는 너비로.']]);}
  wire(S,upd);upd();}

/* 포즈 감별대 */
var GP={attn:['차렷(긴장)',{aL:6,aR:6}],relax:['편안한 S자',{shift:0.4,tilt:-4,ptilt:5,aL:12,aR:16,lR:6,kR:-6}],contra:['콘트라포스토',{tilt:-8,ptilt:9,shift:0.5,aL:14,aR:14,lL:2,lR:8,kR:-14,tipR:true}],
 open:['당당(바깥 + 힘)',{aL:40,eL:-60,aR:40,eR:-60,lL:10,lR:10}],shy:['얌전(안쪽 + 힘)',{aL:8,eL:40,aR:8,eR:40,lL:1,lR:1,kL:8,kR:-8}],limp:['무기력(힘 빠짐)',{aL:4,aR:4,head:10,lL:3,lR:3}],
 cheer:['만세(어깨가 따라 올라감)',{aL:170,aR:170,lL:6,lR:6}],step:['다리를 듦(무릎 굽힘)',{aL:20,aR:20,lR:-40,kR:60}]};
var GPK=Object.keys(GP);var GMARK={attn:'sia',relax:'sia',contra:'sia',open:'haru',shy:'moa',limp:'sia',cheer:'haru',step:'haru'};
function guessDesk(){var S=document.getElementById('guess');if(!S)return;var r=rng(Date.now()%9973+3);var cur=null,streak=0,seen={},wrong=0,right=0,touched=false;
  var box=S.querySelector('.gopts');box.innerHTML='<div class="opts erow">'+GPK.map(function(e){return '<button type="button" data-e="'+e+'">'+GP[e][0]+'</button>';}).join('')+'</div>';
  function next(){var k;do{k=GPK[Math.floor(r()*GPK.length)];}while(k===cur&&GPK.length>1);cur=k;box.querySelectorAll('button').forEach(function(b){b.classList.remove('ok','no');});draw();}
  function draw(){var s=sv(S,'.g1',430,320,'맞힐 포즈');figure(s,{x:215,top:24,T:280,heads:6.5,sh:1.4,hip:1.35,type:'sil',pose:GP[cur][1]});S.querySelector('.g1').setAttribute('data-ans',cur);upd();}
  box.querySelectorAll('[data-e]').forEach(function(b){b.addEventListener('click',function(){touched=true;var ok=b.dataset.e===cur;if(ok){streak++;right++;seen[cur]=1;b.classList.add('ok');}else{streak=0;wrong++;b.classList.add('no');}
    upd('정답: '+GP[cur][0]);if(ok)setTimeout(next,600);});});
  function upd(said){var n=Object.keys(seen).length;board(S.querySelector('.board'),[['연속 정답',streak,streak>=3],['맞힌 종류',n+' / 8',n>=6],['맞힘',right,right>=5],['틀림',wrong,wrong===0]]);
    var M=[streak>=3,n>=6,right>=5&&wrong===0];if(touched)missions(S.querySelector('.missions'),M,true);
    var s2=sv(S,'.g2',360,200,'맞힌 포즈');GPK.forEach(function(e,i){var x=12+(i%4)*86,y=20+Math.floor(i/4)*80;var ok=seen[e];el('rect',{x:x,y:y,width:80,height:66,rx:7,fill:ok?'#e8f6ec':'#f2f4f7',stroke:ok?C.green:'#d5dbe2'},s2);wtxt(s2,x+6,y+22,GP[e][0],7,16,{size:11.5,fill:C.ink});});
    say(S.querySelector('.talk'),[['doctor','e10','박사',said||'실루엣만 보고 포즈를 고르세요. 축 → 어깨선·골반선 → 팔다리 방향 → 힘 순서로 보세요.'],['sia','e10','시아','축이 곧으면 차렷, 두 선이 반대로 기울면 콘트라포스토예요.'],['x1','e09','평가단 X1','얼굴이 없어도 성격이 읽히면 좋은 포즈예요.']]);}
  next();}

/* 몸 문장 공방 */
var XK=['ratio','pose','hand','foot','lens','cloth','who'],XN={ratio:'① 비율',pose:'② 포즈',hand:'③ 손',foot:'④ 발·신발',lens:'⑤ 렌즈·구도',cloth:'⑥ 옷·소품',who:'인물·고정값'};
var XS={ratio:[['','(고르기)'],['adult7','성인 7등신, 가랑이가 가운데'],['chibi','2.5등신 꼬마(성인 캐릭터 축소)'],['tall','"tall"만']],
 pose:[['','(고르기)'],['contra','콘트라포스토(왼 다리에 무게)'],['reach','오른손을 카메라 쪽으로 내밂'],['attn','차렷'],['cool','"cool pose"만']],
 hand:[['','(고르기)'],['mug','머그컵: 두 손가락 + 새끼 받침'],['open','손바닥을 펴서 카메라 쪽으로'],['five','"five fingers"만'],['hidden','(손을 숨김)']],
 foot:[['','(고르기)'],['planted','두 발로 바닥을 밟음 + 접지 그림자'],['sneak','스니커: 밑창 두께와 앞코'],['none','(적지 않음)']],
 lens:[['','(고르기)'],['std','50mm 눈높이, 눈은 삼분할 교점'],['wide','광각 24mm, 손이 크게'],['fish','어안 14mm']],
 cloth:[['','(고르기)'],['cardigan','카디건은 어깨에서 늘어진 주름 + 둥근 프릴 앞치마'],['wrinkles','"wrinkles"만']],
 who:[['','(고르기)'],['moa','모아(고정값 + 기준 그림, 성인)'],['name','이름만']]};
var XE={mug:{pose:'contra',hand:'mug',lens:'std'},reach:{pose:'reach',hand:'open',lens:'wide'}};
var XT={ratio:{adult7:'Body: adult in her twenties, about 7 heads tall, crotch at half height.',chibi:'Body: chibi deformation of an adult character, about 2.5 heads tall.',tall:'Body: tall.'},
 pose:{contra:'Pose: weight on her left leg, left hip raised, shoulders tilted the opposite way, S-curved axis.',reach:'Pose: right arm reaching toward the camera, body leaning slightly forward.',attn:'Pose: standing straight at attention.',cool:'Pose: cool pose.'},
 hand:{mug:'Hands: left hand holding a mug with two fingers through the handle, little finger supporting the bottom; right hand on her hip.',open:'Hands: right palm open toward the camera, fingers about as long as the palm, thumb starting near the wrist.',five:'Hands: five fingers.',hidden:'Hands: hidden behind her back.'},
 foot:{planted:'Feet: both feet planted firmly on the floor, soft contact shadow.',sneak:'Feet: low-top sneakers with a visible sole and slightly raised toe.',none:'(feet not set)'},
 lens:{std:'Camera: 50mm, eye level, full body, eyes on the upper-right third intersection.',wide:'Camera: wide-angle 24mm, the hand large in the foreground, face at a natural distance.',fish:'Camera: fisheye 14mm.'},
 cloth:{cardigan:'Clothes: camel cardigan hanging with soft folds from the shoulders, white apron with rounded frills.',wrinkles:'Clothes: wrinkles.'}};
function wsPrompt(o,goal){var L=[],score=0,miss=[],warn=[];var ex=XE[goal];
  function add(k,msg){if(o[k]){score++;L.push(XT[k]?XT[k][o[k]]:'');}else miss.push(XN[k]);}
  add('ratio');if(o.ratio==='tall')warn.push('"tall"만 적으면 비율이 흔들립니다(10부 ①).');if(o.ratio==='chibi')warn.push('꼬마는 목표(전신 성인)와 다릅니다(4부 3단계).');
  add('pose');if(o.pose==='cool')warn.push('"cool pose"만 적으면 AI가 평균값(차렷)으로 채웁니다(9부 1단계).');else if(o.pose&&ex&&o.pose!==ex.pose)warn.push('포즈가 목표와 맞지 않습니다(10부 ③).');
  add('hand');if(o.hand==='five')warn.push('개수만 적으면 손이 잘 맞지 않습니다(9부 2단계).');else if(o.hand==='hidden')warn.push('손을 숨기면 쥐는 법이 사라집니다(1부 4단계).');else if(o.hand&&ex&&o.hand!==ex.hand)warn.push('손이 목표와 맞지 않습니다(10부 ②).');
  add('foot');if(o.foot==='none')warn.push('발을 적지 않으면 떠 보이기 쉽습니다(2부 4단계).');
  add('lens');if(o.lens==='fish')warn.push('어안은 얼굴이 무너지기 쉽습니다(9부 3단계).');else if(o.lens&&ex&&o.lens!==ex.lens)warn.push(goal==='reach'?'표준 렌즈라 내민 손에 박력이 없습니다(10부 ④).':'광각이라 머그컵 장면이 과장됩니다(10부 ④).');
  add('cloth');if(o.cloth==='wrinkles')warn.push('"wrinkles"만 적으면 주름이 무늬처럼 흩어집니다(8부 1단계).');
  if(o.who){score++;L.unshift(o.who==='moa'?'Character: Moa, adult in her twenties — EXACTLY ONE white ribbon over her LEFT ear (viewer\'s right), white frilled headband; attach the reference image.':'Character: Moa.');if(o.who==='name')warn.push('이름만 적으면 고정값과 나이가 흔들립니다(10부 ⑤).');}else miss.push('인물');
  return {text:L.join('\n'),score:score,miss:miss,warn:warn};}
function workshop(){var S=document.getElementById('workshop');if(!S)return;var touched=false;var box=S.querySelector('.ow');
  box.innerHTML=XK.map(function(k){return '<label>'+XN[k]+' <select name="'+k+'">'+XS[k].map(function(o){return '<option value="'+o[0]+'">'+o[1]+'</option>';}).join('')+'</select></label>';}).join('');
  var job=S.querySelector('[name=job]'),goal=S.querySelector('[name=goal]');var hitA=false,hitB=false;
  function get(){var o={};XK.forEach(function(k){o[k]=S.querySelector('[name='+k+']').value;});return o;}
  function upd(e){if(e)touched=true;var o=get(),g=goal.value,r=wsPrompt(o,g);var add=job.value==='edit'?'\nInpaint ONLY the hand; keep the face, hair, ribbon, clothes, pose and framing unchanged.':job.value==='sheet'?'\nSame scale as the attached base full-body image (pose sheet).':'';
    S.querySelector('.g1 pre').textContent=r.text+add;
    var need={key:o.who==='moa'&&!!o.ratio,edit:o.who==='moa'&&!!o.hand&&o.hand!=='hidden',sheet:o.who==='moa'&&o.ratio==='adult7'&&!!o.pose}[job.value];
    if(touched&&g==='mug'&&o.ratio==='adult7'&&o.pose==='contra'&&o.hand==='mug'&&o.lens==='std'&&o.who==='moa')hitA=true;
    if(touched&&g==='reach'&&o.ratio==='adult7'&&o.pose==='reach'&&o.hand==='open'&&o.lens==='wide'&&o.who==='moa')hitB=true;
    board(S.querySelector('.board'),[['점검표',r.score+' / 7',r.score===7],['요청 상황 맞춤',need?'맞음':'부족',need],['충돌 경고',r.warn.length+'개',r.warn.length===0],['머그컵·내민 손',(hitA?'머그컵 ✓ ':'머그컵 · ')+(hitB?'내민 손 ✓':'내민 손'),hitA&&hitB]]);
    var s=sv(S,'.g2',360,330,'문장대로 그린 견본');var hd=o.ratio==='chibi'?2.5:o.ratio==='adult7'?7:o.ratio==='tall'?8.2:6;
    var pose=o.pose==='contra'?GP.contra[1]:o.pose==='reach'?{aR:80,eR:-10,aL:12,tilt:-3}:GP.attn[1];if(!o.pose||o.pose==='cool')pose=GP.attn[1];
    var fig=figure(s,{x:180,top:20,T:280,heads:hd,sh:1.35,hip:1.35,type:'plain',pose:pose,mark:o.who==='moa'?'moa':''});
    if(o.hand==='mug'&&fig.haL){el('rect',{x:fig.haL[0]-12,y:fig.haL[1]-6,width:18,height:20,rx:3,fill:'#fff',stroke:BC.line,'stroke-width':1.6},s);}
    if(o.pose==='reach'&&fig.haR){var k=o.lens==='wide'?2.27:o.lens==='fish'?3:1.37;el('ellipse',{cx:fig.haR[0],cy:fig.haR[1],rx:9*k,ry:10*k,fill:'rgba(232,115,26,0.3)',stroke:C.orange,'stroke-width':2},s);}
    if(o.foot==='planted')el('ellipse',{cx:180,cy:302,rx:60,ry:6,fill:'rgba(0,0,0,0.12)'},s);
    lab(s,180,324,'견본: '+f2(hd,1)+'등신'+(o.hand==='hidden'?' · 손 숨김':''));
    var M=[r.score===7&&r.warn.length===0,hitA,hitB];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['doctor','e10','박사','요청 상황: '+job.options[job.selectedIndex].text+'. '+(need?'필요한 조각이 들어 있다.':'이 상황에 꼭 필요한 조각이 빠졌다(인물·고정값과 비율부터).')],['moa','e10','모아','점검표 '+r.score+' / 7'+(r.miss.length?', 빠진 것: '+r.miss.join(', '):'!')],['fruitfly','e09','초파리',r.warn.length?r.warn[0]:(r.score<7?'빈 조각부터 채워 봐. 빈자리는 AI가 평균값으로 채워.':'부딪히는 조각이 없어. 이대로 넣어 봐.')]]);}
  wire(S,upd);var cp=S.querySelector('.copy');if(cp)cp.addEventListener('click',function(){var t=S.querySelector('.g1 pre').textContent;if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){cp.textContent='복사했습니다';},function(){cp.textContent='직접 선택해 복사하세요';});});upd();}

/* 진단 데스크 */
var DESK_CA=['① 비율 — 가랑이가 가운데보다 아래','② 부품 — 손의 모양·쥐는 법','② 부품 — 발이 땅에 닿지 않음','③ 포즈 — 어깨선·골반선이 같은 쪽','④ 렌즈 — 원근이 없음','⑤ 소품 — 안경에 원근이 없음','⑤ 고정값 — 리본이 반대쪽','① 비율 — 등신·나이가 설정과 다름'];
var DESK_SYM=['7등신을 요청했는데 머리가 크고 다리가 짧다','머그컵을 든 손의 손가락이 엉켜 셀 수 없다','포즈는 좋은데 뒤꿈치가 뜨고 그림자가 없어 떠 있다','한쪽 다리에 무게를 실었는데 몸이 통째로 기울어 넘어질 것 같다','손을 힘차게 내밀었는데 손과 얼굴이 같은 크기라 밋밋하다','고개를 돌렸는데 안경 두 렌즈가 같은 폭이다','모아의 리본이 보는 사람의 왼쪽에 달려 있다','20대 하루가 큰 머리·짧은 다리·둥근 볼로 설정보다 어려 보인다'];
function desk(){var S=document.getElementById('desk');if(!S)return;var CA=DESK_CA,SYM=DESK_SYM;
  var cur=0,streak=0,seen={},wrong=0,right=0,touched=false;var r=rng(Date.now()%9999+1);
  function next(){cur=Math.floor(r()*8);S.querySelector('.sym').textContent='증상: '+SYM[cur];var o=S.querySelector('.deskopts');o.innerHTML='';
    var opts=[cur];while(opts.length<4){var k=Math.floor(r()*8);if(opts.indexOf(k)<0)opts.push(k);}opts.sort(function(){return r()-.5;});
    opts.forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=CA[k];b.addEventListener('click',function(){touched=true;if(k===cur){streak++;right++;seen[cur]=1;b.classList.add('ok');setTimeout(next,500);}else{streak=0;wrong++;b.classList.add('no');}upd();});o.appendChild(b);});upd();}
  function upd(){var n=Object.keys(seen).length;board(S.querySelector('.board'),[['연속 정답',streak,streak>=3],['맞힌 종류',n+' / 8',n===8],['맞힘',right,right>0],['틀림',wrong,wrong===0]]);
    var M=[streak>=3,n===8,right>=5&&wrong===0];if(touched)missions(S.querySelector('.missions'),M,true);
    var s=sv(S,'.g2',360,200,'맞힌 실패 종류');CA.forEach(function(t,i){el('rect',{x:16+(i%4)*86,y:20+Math.floor(i/4)*90,width:78,height:70,rx:8,fill:seen[i]?'#e8f6ec':'#f2f4f7',stroke:seen[i]?C.green:'#d5dbe2'},s);ktxt(s,55+(i%4)*86,60+Math.floor(i/4)*90,'f'+(i+1)+(seen[i]?' ✓':''),{size:14,anchor:'middle',fill:C.ink});});
    var s1=sv(S,'.g1',430,300,'증상 그림');failFig(s1,215,20,260,cur);
    say(S.querySelector('.talk'),[['doctor','e10','박사','순서: ① 비율 → ② 관절·부품 → ③ 포즈·무게 → ④ 렌즈·구도 → ⑤ 옷·소품·고정값.'],['sia','e10','시아','연속 '+streak+'개, 맞힌 종류 '+n+' / 8이에요.'],['x2','e09','평가단 X2',wrong?'틀린 건 10부 실패 카드에서 다시 보세요.':'아직 틀린 게 없어요!']]);}
  next();}

/* 빈 부품 시트 12장 (practice/sheet.html) */
var SHEET=[['기준 전신(정면)','7등신 · 가랑이 = 가운데','머리 탑 → 가운데선','fig',{}],['옆모습','같은 키','팔꿈치 = 허리 높이','fig',{aL:4,aR:4}],['콘트라포스토','어깨 −8° · 골반 +9°','무게 다리 → 골반 → 어깨','fig',{tilt:-8,ptilt:9,shift:0.5,lR:8,kR:-14,tipR:true}],
 ['앉기','역삼각 실루엣','도형 → 팔다리 → 의자','fig',{aL:30,eL:-40,aR:30,eR:-40}],['만세','팔 170° · 어깨 +0.22머리','90°를 넘으면 어깨선 ↑','fig',{aL:170,aR:170}],['다리 들기','앞 90° · 무릎 24°','70°를 넘으면 무릎','fig',{aL:20,aR:20,lR:-40,kR:60}],
 ['편 손','손가락 ÷ 손바닥 0.95','미톤 → 엄지 → 나누기','hand',{}],['주먹','엇갈림 0.5 · 엄지 안쪽','엄지 방향 = 힘','hand',{fist:1}],['쥐는 손','두 손가락 + 새끼 받침','물건 → 닿는 면 → 손가락','hand',{}],
 ['맨발','두 선 · 안쪽 복사뼈 ↑','두 선 → 뒤꿈치 → 발가락','foot',{}],['신발','상자 · 밑창 · 앞코','상자 안에 발','foot',{}],['꼬마','2.5등신(성인 축소)','부품 아래로 · 고정값 그대로','fig',{chibi:1}]];
function tpl(){var T=document.getElementById('tpl');if(!T)return;var sheet=T.querySelector('.tsheet');var mode='blank';
  function render(){sheet.innerHTML='';SHEET.forEach(function(k){var d=document.createElement('div');d.className='tcut';var nm=k[0];
      var svg=el('svg',{viewBox:'0 0 240 200',role:'img','aria-label':nm+' 그림 자리'});el('rect',{x:0,y:0,width:240,height:200,fill:'#fff'},svg);el('rect',{x:1,y:1,width:238,height:198,fill:'#fff',stroke:'#3a3f47','stroke-width':2},svg);
      if(mode==='sample'){if(k[3]==='fig'){var o=k[4];figure(svg,{x:120,top:12,T:180,heads:o.chibi?2.5:7,sh:1.35,hip:1.35,type:'plain',pose:o.chibi?{}:o,mark:'moa'});}
        else if(k[3]==='hand'){hand(svg,120,150,60,{fl:0.95,spread:k[4].fist?2:8});}
        else{var ft=el('path',{d:'M90 60 L100 140 Q100 170 140 172 L190 172 Q200 160 180 150 L130 130 L125 60 Z',fill:BC.skin,stroke:BC.line,'stroke-width':2},svg);pth(svg,'M100 80 Q112 70 125 80',{stroke:BC.guide,w:1.6});pth(svg,'M120 128 Q150 120 182 150',{stroke:BC.guide,w:1.6});}}
      else{for(var i=1;i<8;i++)ln(svg,10,10+i*25,230,10+i*25,{stroke:'#eef1f5',w:1});ln(svg,120,10,120,190,{stroke:'#e3e8ee',w:1,dash:'4 4'});}
      d.appendChild(svg);var labs=['부품','비율·각도','원리','메모'];var vals=mode==='sample'?[nm,k[1],k[2],'']:['','','',''];
      d.insertAdjacentHTML('beforeend',labs.map(function(l,i){return '<div class="trow'+(i?' small':'')+'"><b>'+l+'</b><span>'+vals[i]+'</span></div>';}).join(''));sheet.appendChild(d);});}
  T.querySelectorAll('[data-mode]').forEach(function(b){b.addEventListener('click',function(){mode=b.dataset.mode;T.querySelectorAll('[data-mode]').forEach(function(x){x.classList.toggle('on',x===b);});
    var f=T.querySelector('.thead');f.querySelectorAll('[data-sample]').forEach(function(x){x.textContent=mode==='sample'?x.dataset.sample:'';});render();});});
  var pr=T.querySelector('[data-print]');if(pr)pr.addEventListener('click',function(){window.print();});render();}
/* 프롬프트 복사 버튼 */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.promptbox .copy');if(!b||b.closest('#workshop'))return;var pre=b.parentNode.querySelector('pre');if(!pre)return;var t=pre.textContent;
  if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){b.textContent='복사했습니다';},function(){b.textContent='직접 선택해 복사하세요';});else b.textContent='직접 선택해 복사하세요';});
/* ===================== 퀴즈·지식 색인·꾸러미 ===================== */
function quiz(q){var ans=+q.getAttribute('data-ans');var fb=q.querySelector('.fb');var OK=q.querySelector('.qok'),NO=q.querySelector('.qno');q.querySelectorAll('.opts button').forEach(function(b,i){b.addEventListener('click',function(){q.querySelectorAll('.opts button').forEach(function(x){x.classList.remove('ok','no');});b.classList.add(i===ans?'ok':'no');fb.innerHTML=i===ans?'⭕ '+OK.innerHTML:'❌ '+NO.innerHTML;});});}
function kg(){var raw=document.getElementById('kg-raw');var mount=document.getElementById('kg-mount');if(!raw||!mount)return;var K=JSON.parse(raw.textContent);var LG=(document.documentElement.lang||'ko').slice(0,2);function tx(o){o=o||{};return o[LG]||o.en||o.ko||'';}
  mount.innerHTML='<input class="kg-search" type="search"><div class="kg-list"></div>';var list=mount.querySelector('.kg-list'),inp=mount.querySelector('input');inp.placeholder='개념 찾기 (예: 손, 등신, 렌즈)';inp.setAttribute('aria-label','지식 색인 검색');
  var TY={Concept:'개념',Method:'방법',Analogy:'비유',Application:'쓰임',OpenQuestion:'열린 질문'};var pre=document.body.getAttribute('data-root')||'';
  function render(){var qv=inp.value.trim().toLowerCase();list.innerHTML=K.nodes.filter(function(n){return !qv||(n.label.ko+' '+n.label.en+' '+tx(n.label)+' '+tx(n.definition)).toLowerCase().indexOf(qv)>=0;}).map(function(n){
    var nb=K.edges.filter(function(e){return e.s===n.id||e.o===n.id;}).map(function(e){var o=e.s===n.id?e.o:e.s;var m=K.nodes.filter(function(x){return x.id===o;})[0];return m?tx(m.label):'';}).filter(Boolean);
    return '<div class="kg-item"><span class="t">'+(TY[n.type]||n.type)+'</span><b>'+tx(n.label)+'</b><span class="muted">'+(tx(n.label)===n.label.en?'':n.label.en)+'</span><div>'+tx(n.definition)+'</div>'+(nb.length?'<div class="muted" style="font-size:12.5px">이웃: '+nb.join(', ')+'</div>':'')+'<a href="'+pre+n.page+n.anchor+'">설명 보러 가기 →</a></div>';}).join('');}
  inp.addEventListener('input',render);render();var ex=document.getElementById('export-mount');if(!ex)return;
  ex.innerHTML='<div class="exp-btns"><button class="btn" data-x="json">kg.json</button><button class="btn" data-x="ld">JSON-LD</button><button class="btn" data-x="ttl">Turtle (Protégé)</button><button class="btn" data-x="csv">CSV (Neo4j·Gephi)</button><button class="btn" data-x="bib">BibTeX</button><button class="btn" data-x="ris">RIS</button></div>';
  function dl(name,text,type){var b=new Blob([text],{type:type||'text/plain'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);}
  var base=K.page;var refs=JSON.parse((document.getElementById('refs-csl')||{textContent:'[]'}).textContent);
  ex.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){var x=b.getAttribute('data-x');
    if(x==='json')dl(base+'.kg.json',JSON.stringify(K,null,2),'application/json');
    if(x==='ld')dl(base+'.jsonld',document.getElementById('kg-ld').textContent,'application/ld+json');
    if(x==='ttl'){var t='@prefix lab: <urn:lab:> .\n@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .\n@prefix skos: <http://www.w3.org/2004/02/skos/core#> .\n\n';K.nodes.forEach(function(n){t+='<urn:'+n.id+'> a lab:'+n.type+' ;\n  skos:prefLabel "'+n.label.ko+'"@ko , "'+n.label.en+'"@en ;\n  rdfs:comment "'+n.definition.ko.replace(/"/g,'\\"')+'"@ko .\n\n';});K.edges.forEach(function(e){t+='<urn:'+e.s+'> lab:'+e.p+' <urn:'+e.o+'> .\n';});dl(base+'.ttl',t,'text/turtle');}
    if(x==='csv'){var c='id,type,label_ko,label_en,anchor\n'+K.nodes.map(function(n){return [n.id,n.type,n.label.ko,n.label.en,n.page+n.anchor].map(function(v){return '"'+String(v).replace(/"/g,'""')+'"';}).join(',');}).join('\n');c+='\n\nsource,relation,target\n'+K.edges.map(function(e){return [e.s,e.p,e.o].join(',');}).join('\n');dl(base+'.csv',c,'text/csv');}
    if(x==='bib')dl(base+'.bib',refs.map(function(r){return '@misc{'+r.id+',\n  title = {'+r.title+'},\n  author = {'+r.author+'},\n  note = {'+(r.note||'')+'},\n  year = {'+r.year+'}\n}';}).join('\n\n'));
    if(x==='ris')dl(base+'.ris',refs.map(function(r){return 'TY  - GEN\nTI  - '+r.title+'\nAU  - '+r.author+'\nPY  - '+r.year+'\nN1  - '+(r.note||'')+'\nER  - ';}).join('\n'));});});}

function boot(){document.querySelectorAll('[data-panel]').forEach(function(h){var k=h.getAttribute('data-panel');if(P[k]){try{P[k](h);}catch(e){h.textContent='실험을 불러오지 못했습니다.';if(window.console)console.warn(k,e);}}});
  document.querySelectorAll('.quiz').forEach(quiz);kg();practice();
  var pr=document.getElementById('prog');if(pr)window.addEventListener('scroll',function(){var d=document.documentElement;pr.style.width=(100*d.scrollTop/Math.max(1,d.scrollHeight-d.clientHeight))+'%';},{passive:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
