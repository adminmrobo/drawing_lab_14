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
