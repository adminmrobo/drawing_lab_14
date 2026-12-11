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
