# -*- coding: utf-8 -*-
"""구조 분해 페이지의 자료. 좌표는 600×900 그림에서 눈으로 짚은 위치이고, 비율과 각도는 이 좌표로 계산한다."""
import math
def D(a, b): return math.hypot(a[0]-b[0], a[1]-b[1])
def tilt(a, b):
    t = math.degrees(math.atan2(b[1]-a[1], b[0]-a[0])); return "거의 수평" if abs(t) < 1.5 else f"{abs(t):.0f}°, 화면 {'오른쪽' if t > 0 else '왼쪽'}이 낮음"
HARU = "Haru, an adult woman in her twenties, long straight pink hair with navy streaks, one thick navy streak down the center of the bangs, two round hair buns, blue eyes"
SIA = "Sia, an adult woman in her twenties, long straight jet-black hair, gray eyes, small silver drop earrings"
MOA = "Moa, an adult woman in her twenties, long wavy ash-beige hair, white frilled headband, white ribbon over her LEFT ear (viewer's right), amber eyes"
DOC = "the Professor, an adult man in his thirties, spiky charcoal hair with a white streak at the front, very thick black eyebrows, teal rectangular glasses"
META = dict(repo="drawing_lab_14", series="구조 먼저 그리기 연구실 14 · 몸 부품 편", short="몸 부품 편", h1="구조 분해 — 완성된 몸 그림에서 뼈대를 꺼낸다",
 desc="완성 그림 6장에서 관절과 무게중심을 꺼내 겹쳐 보고, 그 구조를 문장으로 옮겨 다른 인물로 다시 만듭니다.",
 lead="앞에서 배운 손, 발, 비율, 포즈가 실제 그림 안에서 어디에 있는지 찾아봅니다. 찾은 뼈대를 그대로 다른 인물에게 옮기면, 구조가 그림을 어디까지 정하는지 보입니다.",
 how="그림마다 완성 그림, 구조만, 겹쳐 보기를 나란히 놓았습니다. 색은 인물을 기준으로 한 왼쪽과 오른쪽입니다. 점선은 목 아래에서 바닥으로 내린 선으로, 두 발 사이에 떨어지면 서 있는 모습이 안정되어 보입니다.",
 note="옷에 가린 어깨, 골반, 무릎은 옷의 모양을 보고 짐작한 자리입니다. 비율과 각도는 화면에서 잰 값이라 실제 몸의 길이와는 다릅니다.",
 key=[("RA","오른팔"),("LA","왼팔"),("RL","오른다리"),("LL","왼다리"),("T","몸통"),("N","머리와 목")],
 guide_en="It is a stick-figure skeleton: gray oval = head, green = shoulders and hips, yellow = the character's right arm, red = left arm, purple = right leg, blue = left leg.",
 foot="구조 분해 방식은 18편 포즈 구조도에서 이어졌습니다. 관절 위치는 자동 추출이 아니라 그림을 보고 직접 짚었습니다.")
def B(**k): return k
J1=B(nose=(285,125),neck=(302,182),Rs=(218,215),Ls=(400,215),Re=(195,335),Rw=(178,450),Le=(432,335),Lw=(368,415),Rh=(238,425),Lh=(330,425),Rk=(250,605),Lk=(345,610),Ra=(255,785),La=(355,800))
J2=B(nose=(320,140),neck=(325,182),Rs=(278,208),Ls=(378,212),Re=(245,235),Rw=(212,238),Le=(402,300),Lw=(395,382),Rh=(288,435),Lh=(358,435),Rk=(265,590),Lk=(338,575),Ra=(262,755),La=(325,705))
J3=B(nose=(348,148),neck=(352,188),Rs=(285,218),Ls=(412,215),Re=(262,325),Rw=(192,398),Le=(500,290),Lw=(412,300),Rh=(330,490),Lh=(388,475),Rk=(218,488),Lk=(200,425),Ra=(203,738),La=(112,665))
J4=B(nose=(318,138),neck=(325,185),Rs=(262,215),Ls=(378,215),Re=(222,310),Rw=(178,405),Le=(395,312),Lw=(410,415),Rh=(290,432),Lh=(345,432),Rk=(285,590),Lk=(318,585),Ra=(322,745),La=(292,775))
J5=B(nose=(300,192),neck=(302,224),Rs=(258,238),Ls=(345,238),Re=(245,130),Rw=(288,58),Le=(378,125),Lw=(358,58),Rh=(245,440),Lh=(312,440),Rk=(262,590),Lk=(338,590),Ra=(270,760),La=(360,765))
def tl(J): return [("어깨선", tilt(J["Rs"],J["Ls"]), ""), ("골반선", tilt(J["Rh"],J["Lh"]), "")]
def sup(J,a,b): 
    p=(J["neck"][0]-a)/(b-a); return ("목에서 내린 선", f"두 발 너비의 {p*100:.0f}% 지점", "화면 왼쪽 발끝이 0%, 오른쪽 발끝이 100%입니다. 50%에 가까울수록 두 발에 고르게 섭니다.")
arm=lambda J,s:D(J[s+"s"],J[s+"e"])+D(J[s+"e"],J[s+"w"])
FN=[("새끼손가락",(18,360),(95,445)),("약지",(80,270),(130,420)),("중지",(135,228),(172,398)),("검지",(205,240),(217,395))]
W=(225,585)
ITEMS=[
dict(id="stand",key="st14_stand",img="d4_2a",name="서 있는 박사 — 머리로 재는 키",lead="온몸의 비율을 머리 길이로 재는 그림입니다.",**{"from":("04_ratio.html","4부")},
 s=[("body",J1,(287,100,42,62),870)],
 n=[("키 ÷ 머리 길이",f"{(870-38)/124:.1f}배","머리카락이 솟은 부분은 빼고 정수리에서 턱까지 쟀습니다."),("어깨 너비 ÷ 머리 길이",f"{D(J1['Rs'],J1['Ls'])/124:.1f}배",""),*tl(J1),sup(J1,170,385)],
 pr=[("자세","두 발을 벌리고 곧게 섭니다. 한 손은 주머니에 넣습니다.","Pose: standing upright, feet about hip-width apart, one hand in the pocket, the other arm hanging relaxed."),("비율","키는 머리 일곱 개 가까이로 잡습니다.","Proportion: about 7 heads tall, legs a little longer than half of the height."),("구도","머리끝부터 발끝까지 다 담습니다.","Framing: full body, head to toe inside the frame, camera at waist height.")],
 fix=("원래 요청문은 어깨 너비를 머리 두 개로 적었는데 그림에서는 그보다 좁습니다. 몸을 비스듬히 돌려 세워 어깨가 짧게 보이기 때문입니다. 몸의 방향을 함께 적으면 숫자와 그림이 맞습니다.","The torso is turned slightly in three-quarter view, so the shoulders look about 1.5 head lengths wide."),
 to="하루로 옮기기",who=HARU+", wearing a lavender hoodie, blue jeans and sneakers",ref="haru_anime_base.png",why="인물과 체형을 바꿔도 키의 비율과 선 자세가 남는지 봅니다."),
dict(id="reach",key="st14_reach",img="d5_1a",name="손을 내민 하루 — 앞에 있으면 커진다",lead="팔 길이는 그대로인데 화면에서는 짧아지고, 손은 커지는 그림입니다.",**{"from":("05_atari.html","5부")},
 s=[("body",J2,(322,108,42,62),865),("path","M212,205 L170,180 L152,145 M212,238 L150,235 L100,245 M212,245 L150,280 L122,305 M212,250 L175,290 L170,325 M212,250 L225,308","RA",5)],
 n=[("내민 팔 ÷ 내린 팔 (화면 길이)",f"{arm(J2,'R')/arm(J2,'L'):.2f}배","어깨에서 손목까지 쟀습니다. 짧을수록 카메라 쪽으로 뻗은 것입니다."),("펼친 손 ÷ 머리 길이",f"{D((152,145),(170,325))/120:.1f}배","보통 손을 펴면 머리보다 작습니다."),*tl(J2),sup(J2,240,348)],
 pr=[("자세","오른손을 카메라 쪽으로 내밀고 한 발을 앞에 둡니다.","Pose: reaching the right hand toward the camera, palm open, one foot in front of the other, left hand in the pocket."),("앞뒤","손은 머리보다 크게, 팔은 짧게 겹쳐 그립니다.","Depth: strong foreshortening, the open hand about 1.5 times the size of the head, the forearm mostly hidden behind the hand."),("구도","온몸을 담고 카메라는 가슴 높이에 둡니다.","Framing: full body, camera at chest height, slightly wide lens.")],
 fix=("손이 옆으로 비켜 있어 ‘내 쪽으로 온다’는 느낌이 조금 약합니다.","The reaching hand is the closest thing to the camera, with crisp outlines and the largest scale in the picture."),
 to="박사로 옮기기",who=DOC+", wearing a white lab coat over a black vest, white shirt, black tie and black trousers",ref="doctor_sheet.png",why="짧아진 팔은 문장만으로 맞추기 어려운 부분입니다. A와 B에서 팔 길이가 얼마나 다른지 봅니다."),
dict(id="sit",key="st14_sit",img="d6_2a",name="다리를 꼰 모아 — 겹친 다리 풀기",lead="다리가 겹치면 어느 쪽 무릎인지 헷갈리기 쉽습니다. 색으로 나눠 봅니다.",**{"from":("06_pose.html","6부")},
 s=[("body",J3,(350,115,45,68),0),("path","M240,545 L460,545 M440,310 L470,545 M240,545 L225,735 M372,560 L378,785 M465,545 L488,730","out",4)],
 n=[*tl(J3),("두 무릎의 높이 차",f"머리 길이의 {(J3['Rk'][1]-J3['Lk'][1])/136:.2f}배","위로 올린 다리의 무릎이 그만큼 높습니다."),("올린 발 위치",f"아래 발보다 {(J3['Ra'][1]-J3['La'][1])/136:.1f}머리 높음","")],
 pr=[("자세","왼다리를 오른다리 위에 올리고 앉습니다.","Pose: sitting on a wooden chair turned slightly to the viewer's left, left leg crossed over the right leg, only the right foot on the floor."),("팔","왼팔은 등받이에, 오른손은 무릎에 둡니다.","Arms: left arm resting on the top of the backrest, right hand resting on the upper knee."),("구도","의자 다리까지 다 담습니다.","Framing: full body with the whole chair inside the frame, camera at chest height.")],
 fix=("원래 요청문에는 오른손 이야기가 없어 AI가 알아서 무릎에 올렸습니다. 손의 자리를 적으면 매번 달라지는 일을 줄일 수 있습니다.","Both knees are clearly separated: the upper knee is higher and further to the viewer's left than the lower knee."),
 to="하루로 옮기기",who=HARU+", wearing a lavender hoodie, blue jeans and sneakers",ref="haru_anime_base.png",why="치마 대신 바지를 입혀, 가려졌던 허벅지와 골반이 뼈대대로 이어지는지 봅니다."),
dict(id="walk",key="st14_walk",img="d2_3a",name="걷는 모아 — 엇갈린 두 다리",lead="앞으로 걸어오면 두 다리가 한 줄로 겹칩니다.",**{"from":("02_foot.html","2부")},
 s=[("body",J4,(322,112,44,64),850)],
 n=[("두 발목 사이",f"어깨 너비의 {abs(J4['Ra'][0]-J4['La'][0])/D(J4['Rs'],J4['Ls']):.2f}배","걸을 때는 발이 몸 가운데로 모입니다."),*tl(J4),sup(J4,257,341)],
 pr=[("자세","왼발을 앞에 놓고 걸어옵니다. 팔은 반대로 흔듭니다.","Pose: walking toward the camera, left leg in front crossing the center line, right leg behind, arms swinging naturally."),("발","두 발이 거의 한 줄 위에 놓입니다.","Feet: both feet land close to one center line, the back foot partly hidden behind the front foot."),("구도","온몸을 담고 바닥 그림자를 넣습니다.","Framing: full body, camera at waist height, a soft contact shadow under the feet.")],
 fix=("원래 요청문은 앞발 뒤꿈치부터 닿는 걸음이었는데, 그림의 앞발은 바닥에 붙은 것처럼 보입니다.","Only the heel of the front foot touches the floor; the front toe is clearly lifted and the sole is slightly visible."),
 to="박사로 옮기기",who=DOC+", wearing a white lab coat over a black vest, white shirt, black tie and black trousers",ref="doctor_sheet.png",why="고친 문장으로 앞발 끝이 들리는지, 엇갈린 다리가 그대로인지 봅니다."),
dict(id="stretch",key="st14_stretch",img="m5_1a",name="기지개 켜는 하루 — 팔을 들면 어깨도 오른다",lead="두 팔을 머리 위로 올리면 어깨가 턱 가까이 올라옵니다.",**{"from":("05_atari.html","5부")},
 s=[("body",J5,(300,163,41,56),862),("path","M288,58 L330,32 L358,58","N",5)],
 n=[("턱에서 어깨까지",f"머리 길이의 {(238-218)/112:.2f}배","짧을수록 어깨가 많이 올라온 것입니다."),("손끝까지의 높이",f"머리 {(862-25)/112:.1f}개",""),*tl(J5),sup(J5,202,380)],
 pr=[("자세","두 손을 머리 위에서 맞잡습니다.","Pose: both arms raised overhead, hands clasped together, elbows slightly bent, feet apart."),("어깨","어깨를 귀 쪽으로 올립니다.","Shoulders: lifted close to the chin, the neck looks shorter than in a relaxed pose."),("구도","올린 손까지 다 담습니다.","Framing: full body with the raised hands inside the frame and a little space above them.")],
 fix=("갈비뼈가 들린 모습은 옷에 가려 잘 보이지 않습니다. 옷자락으로 보여 주면 읽기 쉽습니다.","The hem of the top is pulled up slightly by the raised arms, with vertical tension folds along the sides."),
 to="모아로 옮기기",who=MOA+", wearing a camel knit sweater, blue jeans and brown loafers",ref="moa_anime_base.png",why="옷이 바뀌어도 어깨가 함께 올라오는지 봅니다."),
dict(id="palm",key="st14_palm",img="d1_1a",name="펼친 손 — 손바닥 하나에 마디 셋",lead="손을 손바닥 덩어리와 손가락 네 줄, 엄지로 나눕니다. 여기서는 초록이 손바닥, 노랑이 손가락, 자주색이 엄지입니다.",**{"from":("01_hand.html","1부")},
 guide_en="It is a hand construction drawing: green shape = palm, yellow lines with dots = four fingers and their joints, magenta line = thumb, gray curves = wrist and the head behind the hand.",
 s=[("poly",[(80,430),(110,425),(150,402),(195,390),(240,395),(275,465),(275,555),(235,585),(190,580),(135,540)],"T",.2)]+[("line",[b,a],"RA",9) for _,a,b in FN]+[("line",[(250,560),(290,480),(325,450),(365,435)],"add",9)]+[("dot",(b[0]+(a[0]-b[0])*t,b[1]+(a[1]-b[1])*t),"RA",7) for _,a,b in FN for t in (0,.45,.73)]+[("dot",p,"add",7) for p in ((250,560),(290,480),(325,450))]+[("path","M130,560 Q225,640 280,560","out",4),("path","M400,250 Q420,60 520,60 Q600,70 600,140 M430,320 L500,378 L575,320","out",3)],
 n=[("가운뎃손가락 ÷ 손바닥",f"{D(FN[2][1],FN[2][2])/D(FN[2][2],W):.2f}배","1에 가까우면 두 길이가 비슷합니다."),("새끼 ÷ 가운뎃손가락",f"{D(FN[0][1],FN[0][2])/D(FN[2][1],FN[2][2]):.2f}배",""),("손 전체 ÷ 머리 길이",f"{(600-228)/(378-60):.2f}배","앞으로 내밀어 얼굴보다 크게 보입니다.")],
 pr=[("손","손바닥을 보이고 다섯 손가락을 벌립니다.","Hand: right hand open, palm toward the viewer, four fingers fanned out, about as long as the palm."),("엄지","엄지는 손목 가까이에서 시작합니다.","Thumb: starts near the wrist with a wide base and points to the viewer's right."),("구도","손을 앞에, 얼굴을 뒤에 둡니다.","Framing: upper body close-up, the hand in the left half of the frame, the face behind it at the upper right.")],
 fix=("손이 앞에 있는데도 얼굴과 크기 차이가 크지 않습니다.","The hand is much closer to the camera than the face and looks clearly larger than the face."),
 to="시아로 옮기기",who=SIA+", wearing a charcoal knit sweater",ref="sia_anime_base.png",why="손가락 수와 엄지 자리가 문장만 넣었을 때와 어떻게 다른지 봅니다."),
]
RES = {'stand': ('=', '두 그림이 거의 같습니다. 단순히 서 있는 자세는 문장만으로도 충분했습니다. 구조도에서는 인물의 왼손이 주머니에 있는데, B에서는 오른손이 들어갔습니다. 문장에 어느 손인지 적지 않아 생긴 일입니다.'),
  'reach': ('B', 'B는 손의 자리와 크기, 두 발의 앞뒤가 구조도와 비슷합니다. A는 손이 훨씬 크고 몸도 크게 기울어 더 강렬하지만, 원래 그림의 구도와는 다릅니다. 같은 구도를 원하면 B, 박력을 원하면 A가 어울립니다.'),
  'sit': ('=', '둘 다 다리를 꼬고 한 팔을 등받이에 걸쳤습니다. 의자의 높이와 발의 위치는 B가 구조도에 더 가깝습니다. B에는 요청문에 없던 흰 가운이 생겼는데, 기준 그림의 옷이 따라온 것입니다.'),
  'walk': ('=', '고친 문장이 통했습니다. 두 그림 모두 앞발 끝이 들리고 신발 바닥이 보입니다. 다만 두 다리가 구조도만큼 엇갈리지는 않았습니다. 발의 좌우는 문장에 한 번 더 적어야 합니다.'),
  'stretch': ('B', '차이가 가장 쉽게 보이는 그림입니다. A는 다리를 넓게 벌렸고, B는 구조도처럼 두 발을 가까이 두었습니다. 옷자락이 조금 들린 모습은 둘 다 나왔습니다.'),
  'palm': ('B', 'B는 손과 얼굴이 구조도의 자리에 놓여 서로 가리지 않습니다. A는 손이 더 커서 손가락이 머리와 겹칩니다. 손가락 다섯 개와 엄지 방향은 둘 다 맞습니다.')}
for _i in ITEMS: _i["res"] = RES.get(_i["id"])
META["found"] = ['여섯 장을 견주어 보니', '구조도가 힘을 낸 곳은 손을 내민 자세, 기지개, 펼친 손처럼 크기와 자리가 중요한 그림이었습니다. 곧게 서거나 앉은 자세는 문장만으로도 비슷하게 나왔습니다.', '구조도를 넣어도 왼손과 오른손, 앞발과 뒷발은 뒤바뀔 수 있습니다. 색으로 나눈 뼈대만 믿지 말고 문장에 어느 쪽인지 함께 적는 편이 안전합니다.', '한 문장에 한 번씩만 만들어 본 결과입니다. 다시 만들면 달라질 수 있습니다.']

META["v1"] = True
