# -*- coding: utf-8 -*-
"""부마다 '프롬프트로 직접 만들어 보기' 실습 2개(A·B). 그림 명세(MAKE_SPEC)도 여기서 정하고 make_requests.py가 프롬프트를 만든다."""

PENDING = "실제 결과: 아직 그림을 받지 않았습니다. A·B 그림이 들어오면 나란히 놓고 실제로 무엇이 달라졌는지(또는 달라지지 않았는지) 이 자리에 적습니다."
FULL = "Layout: one full-body portrait, head to toe fully inside the frame, three-quarter view, feet on the floor."
UPPER = "Layout: one upper-body portrait (head to waist), three-quarter view, hands clearly visible."
HAND = "Layout: a close-up of the character's hand and forearm with her face partly visible at the edge, hand large and clear."
FEET = "Layout: lower-body view from the knees down, both feet and shoes clearly visible on the floor, three-quarter view."
MAKE_SPEC = []
MAKE = {}

def T(no, i, who, title, goal, a_alt, a_ex, b_title, b_alt, b_ex, check, tip=None, lay=FULL, ratio="2:3"):
    ka, kb = f"m{no}_{i}a", f"m{no}_{i}b"
    MAKE_SPEC.append((ka, no, f"{no}부 직접 만들기 {i} A", a_alt, ratio, lay, [(who, a_ex)], "anime", None))
    MAKE_SPEC.append((kb, no, f"{no}부 직접 만들기 {i} B", b_alt, ratio, lay, [(who, b_ex)], "anime", None))
    MAKE.setdefault(no, []).append(dict(key=ka, b_key=kb, title=title, goal=goal, b_title=b_title, check=check, tip=tip, res=PENDING))

# ---------------- 1부 손 (하루)
T(1, 1, "haru", "손바닥만큼 긴 손가락", "미톤 모양과 길이 관계를 적은 A와, 'beautiful hands'만 넣은 B를 비교합니다.",
  "하루 — 손가락이 손바닥과 비슷한 길이로 자연스럽게 편 손",
  "her open right hand raised near her face, palm toward the viewer: fingers about as long as the palm, middle finger the longest so the fingertips form a gentle arch, thumb starting near the wrist, natural adult hand",
  "B — 원리 빼기: 낱말만", "하루 — 'beautiful hands' 낱말만 넣어 만든 손", "beautiful hands, raised near her face",
  [("손가락이 손바닥과 비슷한 길이인가", "#s1"), ("손가락 끝이 산 모양인가", "#s2"), ("B의 손가락이 지나치게 길거나 개수가 틀리지 않았나", None)], lay=HAND)
T(1, 2, "haru", "쥐는 법으로 성격 보이기", "두 손가락과 새끼 받침으로 머그컵을 쥔 A와, 'holding a mug'만 넣은 B를 비교합니다.",
  "하루 — 두 손가락을 손잡이에 넣고 새끼로 받쳐 머그컵을 단정하게 든 상반신",
  "holding a white mug neatly: two fingers through the handle, little finger supporting the bottom, thumb resting on top of the handle, other hand lightly under the mug, calm smile",
  "B — 원리 빼기: 쥐는 법 없이", "하루 — 'holding a mug'만 넣어 만든 상반신", "holding a mug, smiling",
  [("손잡이에 두 손가락이 들어갔나", "#s4"), ("새끼손가락이 받치고 있나", "#s4"), ("B는 손가락이 컵을 뚫거나 엉키지 않았나", None)], lay=UPPER)
# ---------------- 2부 발과 신발 (모아)
T(2, 1, "moa", "상자로 잡은 스니커", "밑창과 앞코를 적은 A와, 'sneakers'만 넣은 B를 비교합니다.",
  "모아 — 밑창이 두껍고 앞코가 살짝 들린 스니커를 신고 바닥을 밟은 발",
  "wearing chunky white sneakers with a thick sole and a slightly raised toe, ankles showing the inner ankle bone slightly higher than the outer one, both feet planted on the floor",
  "B — 원리 빼기: 낱말만", "모아 — 'sneakers'만 넣어 만든 발", "wearing sneakers",
  [("밑창 두께가 보이나", "#s3"), ("앞코가 살짝 들렸나", "#s3"), ("B의 신발이 납작하게 발에 붙지 않았나", None)], lay=FEET, ratio="16:9")
T(2, 2, "moa", "땅을 밟은 전신", "닿는 면과 접지 그림자를 적은 A와, 뒤꿈치가 뜬 B를 비교합니다.",
  "모아 — 두 발이 바닥을 단단히 밟고 신발 밑에 접지 그림자가 있는 전신",
  "standing relaxed, both feet planted firmly on the floor with heels down, soft contact shadow under the shoes, toes slightly raised as shoes bend",
  "B — 원리 바꾸기: 뒤꿈치 들림", "모아 — 같은 포즈에서 뒤꿈치가 들리고 그림자가 없어 떠 보이는 전신", "standing, but both heels lifted off the floor and no shadow under the feet",
  [("A의 뒤꿈치가 바닥에 닿았나", "#s4"), ("A에 접지 그림자가 있나", "#s4"), ("B가 떠 보이나", None)])
# ---------------- 3부 팔과 다리 (박사)
T(3, 1, "doctor", "위아래 마디가 같은 팔", "마디 길이를 적은 A와, 'long arms'만 넣은 B를 비교합니다.",
  "박사 — 팔을 굽혀 손을 어깨 앞에 둔, 위팔과 아래팔이 같은 길이인 상반신",
  "one arm bent with the hand near his shoulder, upper arm and forearm the same length, elbow at waist level when the other arm hangs down, sleeves rolled up",
  "B — 원리 빼기: 낱말만", "박사 — 'long arms'만 넣어 만든 상반신", "long arms, one arm bent",
  [("팔을 굽혔을 때 손목이 어깨 근처인가", "#s1"), ("내린 팔의 팔꿈치가 허리 높이인가", "#s1"), ("B의 팔이 지나치게 길지 않나", None)], lay=UPPER)
T(3, 2, "doctor", "근육은 덩어리, 관절은 그대로", "덩어리와 관절을 나눠 적은 A와, 'muscular'만 넣은 B를 비교합니다.",
  "박사 — 셔츠 소매를 걷어 위팔·아래팔 근육이 또렷하고 손목은 가는 상반신",
  "athletic build with defined shoulders, upper arms and forearms, but slim wrists and elbows, sleeves rolled up, holding a clipboard",
  "B — 원리 빼기: 낱말만", "박사 — 'muscular'만 넣어 만든 상반신", "muscular, sleeves rolled up, holding a clipboard",
  [("근육 덩어리가 위팔·아래팔에 나뉘었나", "#s3"), ("손목이 가는가", "#s3"), ("B는 손목까지 굵어지지 않았나", None)], lay=UPPER)
# ---------------- 4부 비율과 꼬마 (시아)
T(4, 1, "sia", "7등신과 가운데", "등신과 가랑이 위치를 적은 A와, 'tall'만 넣은 B를 비교합니다.",
  "시아 — 약 7등신, 가랑이가 키의 절반에 있는 전신",
  "adult about 7 heads tall, crotch exactly at half of the total height, shoulders about 1.4 heads wide, relaxed standing pose",
  "B — 원리 빼기: 낱말만", "시아 — 'tall'만 넣어 만든 전신", "tall, standing",
  [("가랑이가 키의 절반인가", "#s1"), ("어깨너비가 머리 약 1.4개인가", "#s1"), ("B의 머리와 다리 비율이 흔들리지 않았나", None)])
T(4, 2, "sia", "성인 캐릭터의 꼬마", "'성인 캐릭터의 축소'를 적은 A와, 'chibi'만 넣은 B를 비교합니다.",
  "꼬마 시아 — 2.5등신, 흑발과 메이드 드레스를 그대로 둔 성인 캐릭터의 축소 디자인",
  "chibi deformation of an adult character, about 2.5 heads tall, features placed low and close together, keep her adult outfit and jet-black hair, no headdress",
  "B — 원리 빼기: 낱말만", "꼬마 시아 — 'chibi'만 넣어 만든 그림", "chibi",
  [("흑발과 드레스가 그대로인가", "#s3"), ("눈과 입이 가깝게 모였나", "#s4"), ("B가 성인 캐릭터의 축소로 보이는가", None)], tip="꼬마는 캐릭터의 나이를 바꾸지 않습니다. 설정은 20대 그대로입니다.")
# ---------------- 5부 밑그림과 관절 범위 (하루)
T(5, 1, "haru", "만세의 어깨", "어깨가 따라 올라감을 적은 A와, 어깨를 고정한 B를 비교합니다.",
  "하루 — 두 팔을 머리 위로 들고 어깨가 귀 쪽으로 자연스럽게 올라간 전신",
  "both arms raised overhead in a cheerful stretch, shoulders lifted naturally toward the ears, ribcage slightly raised",
  "B — 원리 빼기: 어깨 고정", "하루 — 팔만 머리 위로 들고 어깨는 그대로인 전신", "both arms raised overhead but the shoulders stay perfectly level and low",
  [("A의 어깨가 올라갔나", "#s3"), ("A의 팔이 어깨에서 자연스럽게 이어지나", "#s3"), ("B의 팔이 빠진 듯 보이나", None)])
T(5, 2, "haru", "계단을 오르는 다리", "무릎과 상체를 함께 적은 A와, 다리만 적은 B를 비교합니다.",
  "하루 — 계단을 오르며 무릎을 굽혀 다리를 들고 상체를 살짝 숙인 전신",
  "climbing a step: one leg raised with the knee bent naturally, upper body leaning slightly forward to balance, the raised foot turned slightly outward",
  "B — 원리 빼기: 다리만", "하루 — 다리만 높이 든 전신", "one leg raised high in front, straight knee",
  [("A의 무릎이 굽었나", "#s4"), ("A의 상체가 살짝 숙여졌나", "#s4"), ("B가 아파 보이거나 다리가 따로 놀지 않나", None)])
# ---------------- 6부 포즈 (시아)
T(6, 1, "sia", "콘트라포스토", "무게 실은 쪽과 두 선의 방향을 적은 A와, 'contrapposto'만 넣은 B를 비교합니다.",
  "시아 — 왼 다리에 무게를 싣고 어깨선과 골반선이 반대로 기운 전신",
  "contrapposto: weight on her left leg, left hip raised, shoulders tilted the opposite way, right knee relaxed and slightly bent, right hand resting on her left hip, S-curved body axis",
  "B — 원리 빼기: 낱말만", "시아 — 'contrapposto'만 넣어 만든 전신", "contrapposto pose",
  [("어깨선과 골반선이 반대로 기울었나", "#s2"), ("쉬는 무릎이 살짝 굽었나", "#s2"), ("B의 두 선이 평행하지 않은가", None)])
T(6, 2, "sia", "안쪽으로 모은 얌전함", "방향과 힘을 적은 A와, 바깥으로 편 B를 비교합니다.",
  "시아 — 팔다리를 안쪽으로 모으고 손을 앞에 가볍게 모은 얌전한 전신",
  "reserved and polite: arms and legs pointing inward, hands lightly clasped in front, knees close together, shoulders slightly drawn in, calm face",
  "B — 원리 바꾸기: 바깥으로", "시아 — 팔다리를 바깥으로 활짝 편 당당한 전신", "confident and open: arms and legs pointing outward, chest open, one hand on her hip, calm face",
  [("A의 실루엣이 안쪽으로 모였나", "#s3"), ("B의 실루엣이 바깥으로 열렸나", "#s3"), ("얼굴을 가려도 성격이 갈리나", None)])
# ---------------- 7부 렌즈와 구도 (모아)
T(7, 1, "moa", "광각으로 다가오는 손", "렌즈와 방향을 적은 A와, 'big hand'만 넣은 B를 비교합니다.",
  "모아 — 광각 렌즈로 손을 카메라 쪽으로 내밀어 손이 크게 다가온 상반신",
  "reaching her right hand toward the camera, wide-angle 24mm lens, the hand large in the foreground with strong foreshortening, face at a natural distance, friendly smile",
  "B — 원리 빼기: 낱말만", "모아 — 'big hand'만 넣어 만든 상반신", "big hand, reaching forward",
  [("손이 얼굴의 두 배쯤 크게 보이나", "#s1"), ("얼굴은 일그러지지 않았나", "#s1"), ("B는 손만 기형적으로 크지 않은가", None)], lay=UPPER)
T(7, 2, "moa", "삼분할 교점", "눈의 자리를 적은 A와, 위치를 적지 않은 B를 비교합니다.",
  "모아 — 가로 화면에서 눈이 오른쪽 위 교점에 오도록 놓인 상반신",
  "rule of thirds composition: her eyes on the upper-right third intersection, open space on the left side of the frame, bright lab background",
  "B — 원리 빼기: 자리 없이", "모아 — 자리를 적지 않아 한가운데에 놓인 상반신", "upper-body portrait in a bright lab",
  [("A의 눈이 오른쪽 위 교점 근처인가", "#s3"), ("A의 왼쪽에 빈 공간이 있나", "#s3"), ("B는 한가운데인가", None)], lay=UPPER, ratio="16:9")
# ---------------- 8부 옷 주름과 소품 (모아·시아·박사)
T(8, 1, "moa", "팔을 들면 당김 주름", "기점과 주름 종류를 적은 A와, 'wrinkles'만 넣은 B를 비교합니다.",
  "모아 — 팔을 들어 카디건 겨드랑이에서 허리로 당김 주름이 생긴 상반신",
  "right arm raised to reach a shelf: tension folds running from the armpit to the waist on the cardigan, the other sleeve hanging with soft U-shaped folds from the elbow",
  "B — 원리 빼기: 낱말만", "모아 — 'wrinkles'만 넣어 만든 상반신", "right arm raised, clothes with wrinkles",
  [("겨드랑이에서 허리로 곧은 주름이 있나", "#s1"), ("내린 소매에 U자 늘어짐이 있나", "#s1"), ("B의 주름이 무늬처럼 흩어지지 않았나", None)], lay=UPPER)
T(8, 2, "sia", "8자로 날리는 밑단", "원뿔과 8자 밑단을 적은 A와, 'windy'만 넣은 B를 비교합니다.",
  "시아 — 바람에 드레스 밑단이 8자로 펼쳐지고 앞치마 끈이 같은 쪽으로 날리는 전신",
  "wind from the left: the skirt shaped like a cone with its hem fluttering in a figure-eight wave, the back of the skirt visible, apron strings and hair flowing the same direction, modest knee-length",
  "B — 원리 빼기: 낱말만", "시아 — 'windy'만 넣어 만든 전신", "windy day",
  [("밑단이 8자로 출렁이나", "#s2"), ("머리와 끈이 같은 쪽으로 날리나", "#s2"), ("B의 스커트가 종처럼 그대로인가", None)])
# ---------------- 9부 몸 문장과 AI (모두)
T(9, 1, "moa", "여섯 조각 문장", "여섯 조각을 채운 A와, 'cool pose'만 넣은 B를 비교합니다.",
  "모아 — 여섯 조각 문장으로 만든 전신(7등신, 콘트라포스토, 머그컵, 스니커, 50mm, 카디건과 앞치마)",
  "Body: adult, about 7 heads tall, crotch at half height. Pose: weight on her left leg, shoulders and hips tilted opposite, S-curved axis. Hands: right hand on her hip, left hand holding a mug with two fingers through the handle, little finger supporting. Feet: low-top sneakers firmly on the floor. Camera: 50mm eye level, full body, eyes on the upper-right third. Clothes: cardigan hanging with soft folds from the shoulders, apron with rounded frills",
  "B — 원리 빼기: 두 낱말", "모아 — 'cool pose'만 넣어 만든 전신", "cool pose",
  [("여섯 조각이 모두 보이나", "#s1"), ("머그컵을 쥔 손이 맞나", "#s2"), ("B는 차렷에 가깝거나 손이 숨지 않았나", None)])
T(9, 2, "haru", "고정값을 개수와 자리까지", "고정값을 개수와 자리로 적은 A와, 'Haru'만 적은 B를 비교합니다.",
  "하루 — 번 두 개와 앞머리 가운데 남색 줄을 지킨 콘트라포스토 전신",
  "EXACTLY TWO round hair buns on top and EXACTLY ONE navy streak down the CENTER of the bangs; contrapposto standing, holding a notebook",
  "B — 원리 빼기: 이름만", "하루 — 고정값을 적지 않고 이름만 넣어 만든 전신", "Haru standing, holding a notebook (no other details)",
  [("번이 정확히 두 개인가", "#s4"), ("남색 줄이 앞머리 가운데인가", "#s4"), ("B에서 고정값이 흔들렸나", None)], tip="B에서 고정값이 맞게 나와도 정상입니다. 참고 그림을 첨부했기 때문입니다. 여러 장을 만들면 차이가 드러납니다.")
