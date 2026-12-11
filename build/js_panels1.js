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
