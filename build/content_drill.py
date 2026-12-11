# -*- coding: utf-8 -*-
"""부마다 '프롬프트 연습 과제' 3개. 과제마다 그림 2장(a·b)의 명세(DRILL_SPEC)도 여기서 정한다."""
from content_make import FULL, UPPER, HAND, FEET
DRILL_SPEC = []
DRILL = {}
REF = {"haru": "refs/haru_anime_base.png, refs/haru_sheet.png", "sia": "refs/sia_anime_base.png, refs/sia_sheet.png", "moa": "refs/moa_anime_base.png, refs/moa_sheet.png", "doctor": "refs/doctor_sheet.png"}
NAME = {"haru": "하루", "sia": "시아", "moa": "모아", "doctor": "박사"}

def D(no, i, who, title, goal, why, a, b, check, expect, trouble, more, lay=FULL, ratio="2:3"):
    """a, b = (단계 이름, 그림 설명, 몸·포즈 영어)"""
    ka, kb = f"d{no}_{i}a", f"d{no}_{i}b"
    DRILL_SPEC.append((ka, no, f"{no}부 연습 {i} a", a[1], ratio, lay, [(who, a[2])], "anime", None))
    DRILL_SPEC.append((kb, no, f"{no}부 연습 {i} b", b[1], ratio, lay, [(who, b[2])], "anime", None))
    steps = [f"새 대화에 {NAME[who]} 참고 그림을 첨부합니다.", "a 프롬프트로 첫 장을 만듭니다.", "새 대화에서 같은 참고 그림을 첨부하고 b 프롬프트로 둘째 장을 만듭니다.", "두 장을 나란히 놓고 확인표로 점검합니다."]
    DRILL.setdefault(no, []).append(dict(id=f"drill{i}", title=title, goal=goal, why=why, attach=REF[who], steps=steps,
        prompts=[(a[0], ka), (b[0], kb)], check=check, expect=expect, trouble=trouble, more=more))

# ---------------- 1부 손
D(1, 1, "haru", "엄지가 시작하는 자리", "엄지를 손목 가까이에서 시작하게 적은 손과, 손가락 옆에 붙인 손을 비교합니다.", "1단계 '장갑 하나와 엄지 하나'를 문장으로 옮깁니다.",
  ("a — 손목 가까이", "하루 — 엄지가 손목 가까이에서 나와 손바닥이 넓게 보이는 손", "open hand, palm toward the viewer, the thumb starting near the wrist with a wide thumb base, fingers about as long as the palm"),
  ("b — 손가락 옆", "하루 — 엄지가 검지 바로 옆에서 나온 듯 좁게 붙은 손", "open hand, palm toward the viewer, the thumb attached high up right next to the index finger like a sixth finger"),
  [("a의 엄지 뿌리가 손목 근처인가", "#s1"), ("b가 어색하게 보이나", "#s1"), ("손가락 수가 다섯인가", None)],
  "a는 자연스러운 손, b는 엄지가 손가락처럼 덜렁 붙은 손입니다.", [("b가 자동으로 고쳐져 나온다", "결과는 매번 다릅니다. 고쳐져 나와도 a와 비교해 엄지 뿌리를 확인합니다.")],
  "엄지 마디를 'thumb segments 2:1:1 from base to tip'으로 적어 보세요.", lay=HAND)
D(1, 2, "haru", "주먹의 힘", "엄지를 검지 위로 감싼 단단한 주먹과, 바깥으로 둔 부드러운 주먹을 만듭니다.", "3단계 '엄지가 힘을 정한다'를 확인합니다.",
  ("a — 단단한 주먹", "하루 — 엄지로 검지를 감싼 단단한 주먹", "a firm fist, knuckles staggered in a curve, thumb wrapped over the index finger, determined face"),
  ("b — 부드러운 주먹", "하루 — 엄지를 바깥으로 둔 가볍게 쥔 주먹", "a loose relaxed fist, thumb resting outside along the index finger, little fingertip visible, gentle face"),
  [("a의 엄지가 검지 위인가", "#s3"), ("b의 엄지가 바깥인가", "#s3"), ("관절 줄이 엇갈렸나", "#s3")],
  "a는 힘이 들어간 주먹, b는 가볍게 쥔 주먹입니다.", [("관절이 일자로 나온다", "'knuckles staggered, little finger tucked deeper'를 덧붙입니다.")],
  "같은 주먹을 정면·옆·위에서 만들어 보세요.", lay=HAND)
D(1, 3, "haru", "두 손으로 감싸기", "두 손으로 머그컵을 감싼 손과, 네 손가락을 손잡이에 넣은 손을 비교합니다.", "4단계 '쥐는 손가락 수가 성격'을 확인합니다.",
  ("a — 두 손으로", "하루 — 두 손으로 머그컵을 감싸 든 상반신", "both hands wrapped around a warm mug, fingers overlapping gently in front, cozy smile, steam"),
  ("b — 네 손가락", "하루 — 네 손가락을 손잡이에 모두 넣어 든 상반신", "holding a mug with all four fingers through a big handle, casual grin"),
  [("a는 따뜻하고 조심스러운가", "#s4"), ("b는 털털해 보이나", "#s4"), ("손가락이 컵을 뚫지 않았나", None)],
  "a는 따뜻함, b는 털털함입니다.", [("두 손이 엉킨다", "'hands clearly separated, fingers not merging'을 적습니다.")],
  "같은 컵을 박사가 드는 장면도 만들어 성격을 비교해 보세요.", lay=UPPER)
# ---------------- 2부 발과 신발
D(2, 1, "moa", "발등 곡선", "발등이 높은 맨발과 평평한 맨발을 비교합니다.", "1단계 '두 선이 입체'를 확인합니다.",
  ("a — 두 선", "모아 — 발목 아치와 발등 곡선이 있는 맨발(실내, 앉은 자세)", "sitting on a bench indoors, bare feet resting on a soft rug, visible ankle arch and a rounded high instep, toes grouped"),
  ("b — 평평", "모아 — 발등이 평평한 맨발", "sitting on a bench indoors, bare feet resting on a soft rug, drawn flat like a paper cutout, no instep curve"),
  [("a의 발등이 높은가", "#s1"), ("b가 평평해 보이나", "#s1"), ("발가락이 블록으로 묶였나", "#s1")],
  "a는 입체, b는 종이처럼 평평한 발입니다.", [("b도 입체로 나온다", "도구가 자동으로 고칠 수 있습니다. 차이가 작으면 실험 패널에서 두 선을 확인합니다.")],
  "양말을 신긴 발로도 해 보세요.", lay=FEET, ratio="16:9")
D(2, 2, "moa", "신발 세 켤레", "하이테크 스니커와 낮은 힐을 신은 발을 비교합니다.", "3단계 '신발은 상자'를 확인합니다.",
  ("a — 하이테크 스니커", "모아 — 밑창이 두꺼운 하이테크 스니커", "chunky high-tech sneakers with a thick sole and a raised toe, standing"),
  ("b — 낮은 힐", "모아 — 발끝으로 기운 낮은 힐", "low-heeled pumps, the foot tilted forward like a box standing on its toes, standing"),
  [("a의 밑창이 두꺼운가", "#s3"), ("b의 발이 앞으로 기울었나", "#s3"), ("상표나 글자가 없나", None)],
  "같은 발이 신발 상자에 따라 달라집니다.", [("상표가 그려진다", "'no logos, no brand marks'를 덧붙입니다.")],
  "로우테크 스니커도 만들어 세 켤레를 나란히 비교해 보세요.", lay=FEET, ratio="16:9")
D(2, 3, "moa", "걷는 발", "뒤꿈치가 닿는 걸음과 발끝으로 차고 나가는 걸음을 비교합니다.", "4단계 '닿는 면'을 걷기로 넓힙니다.",
  ("a — 뒤꿈치 닿음", "모아 — 앞발 뒤꿈치가 땅에 닿는 걸음", "walking: front foot landing heel first, back foot flat, soft contact shadows"),
  ("b — 발끝으로 차기", "모아 — 뒷발 발끝으로 땅을 차고 나가는 걸음", "walking: back foot pushing off from the toes with the heel lifted, front foot flat, soft contact shadows"),
  [("a의 앞발 뒤꿈치가 닿았나", "#s4"), ("b의 뒷발 뒤꿈치가 들렸나", "#s4"), ("두 장 모두 그림자가 있나", "#s4")],
  "걷기에서는 일부러 뒤꿈치를 들어 움직임을 보입니다.", [("떠 보인다", "'contact shadow'를 꼭 적습니다.")],
  "뛰는 장면도 만들어 보세요.", lay=FULL)
# ---------------- 3부 팔과 다리
D(3, 1, "doctor", "손바닥과 손등", "손바닥이 앞인 팔과 손등이 앞인 팔을 비교합니다.", "2단계 '손을 뒤집으면 뼈가 교차'를 확인합니다.",
  ("a — 손바닥 앞", "박사 — 손바닥을 앞으로 내민 팔", "arm extended forward, palm facing the viewer, forearm straight, sleeves rolled up"),
  ("b — 손등 앞", "박사 — 손등을 앞으로 돌린 팔", "arm extended forward, back of the hand facing the viewer, the whole forearm rotated naturally, sleeves rolled up"),
  [("b에서 아래팔 전체가 돌아갔나", "#s2"), ("손목만 꺾이지 않았나", "#s2"), ("안경이 청록 사각인가", None)],
  "b는 아래팔 근육의 결이 비틀립니다.", [("손목만 꺾인다", "'forearm rotated with the hand'를 적습니다.")],
  "문 손잡이를 돌리는 장면으로도 해 보세요.", lay=UPPER)
D(3, 2, "doctor", "근육량 세 단계", "같은 포즈에서 근육량만 바꿉니다.", "3단계 '덩어리만 커진다'를 확인합니다.",
  ("a — 보통", "박사 — 보통 체격, 소매를 걷은 상반신", "average build, sleeves rolled up, arms crossed loosely"),
  ("b — 근육질", "박사 — 근육 덩어리가 커졌지만 손목은 가는 상반신", "athletic muscular build with defined shoulders and arms, slim wrists kept, sleeves rolled up, arms crossed loosely"),
  [("b의 덩어리만 커졌나", "#s3"), ("b의 손목이 가는가", "#s3"), ("포즈가 같은가", None)],
  "체격만 바뀌고 마디는 그대로입니다.", [("팔짱이 풀린다", "'arms crossed loosely'를 두 장에 똑같이 넣습니다.")],
  "마른 체격도 만들어 세 장을 비교해 보세요.", lay=UPPER)
D(3, 3, "doctor", "열린 선", "근육선을 모두 이은 그림과 군데군데 연 그림을 비교합니다.", "4단계 '선을 열면 입체'를 확인합니다.",
  ("a — 닫힌 선", "박사 — 근육 윤곽선을 모두 진하게 이은 상반신(반소매)", "short-sleeved shirt, every muscle contour drawn with thick closed outlines"),
  ("b — 열린 선", "박사 — 빛 쪽 선을 군데군데 끊은 상반신(반소매)", "short-sleeved shirt, lineart broken on the lit side, light from the upper left, lighter and more three-dimensional"),
  [("b의 선이 빛 쪽에서 끊겼나", "#s4"), ("b가 더 입체적인가", "#s4"), ("체격이 같은가", None)],
  "a는 갑옷처럼, b는 빛이 닿은 몸처럼 보입니다.", [("차이가 작다", "'broken lines on the lit side'를 앞에 둡니다.")],
  "빛의 방향을 바꿔 끊는 쪽을 옮겨 보세요.", lay=UPPER)
# ---------------- 4부 비율과 꼬마
D(4, 1, "sia", "6등신과 7.5등신", "같은 시아를 두 등신으로 만듭니다.", "1단계 '키는 머리 몇 개'를 확인합니다.",
  ("a — 6등신", "시아 — 약 6등신 전신", "adult about 6 heads tall, crotch at half height, standing"),
  ("b — 7.5등신", "시아 — 약 7.5등신 전신", "adult about 7.5 heads tall, crotch at half height, standing"),
  [("두 장 모두 가랑이가 가운데인가", "#s1"), ("b의 다리가 더 긴가", "#s1"), ("두 장 모두 성인인가", None)],
  "등신이 달라도 가운데는 가랑이입니다.", [("a가 어려 보인다", "'adult in her twenties'를 앞에 둡니다.")],
  "8등신도 만들어 세 장을 비교해 보세요.")
D(4, 2, "doctor", "어깨와 골반", "박사의 어깨를 넓힌 그림과 좁힌 그림을 비교합니다.", "2단계 '어깨 ÷ 골반'을 확인합니다.",
  ("a — 넓은 어깨", "박사 — 어깨가 넓고 골반이 좁은 전신", "adult male, broad shoulders about 2 heads wide, narrow hips, standing"),
  ("b — 좁은 어깨", "박사 — 어깨가 좁고 골반과 비슷한 전신", "adult male, narrow shoulders about the same width as the hips, standing"),
  [("a가 역삼각형 실루엣인가", "#s2"), ("b가 중성적인가", "#s2"), ("키는 같은가", None)],
  "너비만으로 실루엣이 갈립니다.", [("키가 달라진다", "'same height, about 7 heads tall'을 두 장에 넣습니다.")],
  "시아로도 해 보세요.")
D(4, 3, "moa", "꼬마 얼굴의 자리", "부품을 아래로 모은 꼬마와 위에 둔 꼬마를 비교합니다.", "4단계 '부품 높이와 눈–입 거리'를 확인합니다.",
  ("a — 아래로 모음", "꼬마 모아 — 부품을 아래로 모은 둥근 얼굴(성인 캐릭터의 축소)", "chibi deformation of an adult character, 2.5 heads tall, eyes and mouth placed low and close together, round head, ribbon over her LEFT ear"),
  ("b — 위에 둠", "꼬마 모아 — 부품이 위에 있고 눈과 입이 먼 얼굴", "chibi deformation of an adult character, 2.5 heads tall, eyes placed high and the mouth far below, long face, ribbon over her LEFT ear"),
  [("a의 눈과 입이 가까운가", "#s4"), ("b가 길어 보이나", "#s4"), ("리본이 왼쪽 귀 위인가", None)],
  "a가 꼬마다운 둥근 얼굴입니다.", [("b도 둥글게 나온다", "'mouth far below the eyes'를 강조합니다.")],
  "4등신 꼬마로도 해 보세요.")
# ---------------- 5부 밑그림과 관절 범위
D(5, 1, "haru", "박스형 밑그림 첨부", "박스형 밑그림을 첨부한 그림과, 낱말만 적은 그림을 비교합니다.", "2단계 '앞뒤는 박스형'을 AI 요청으로 옮깁니다.",
  ("a — 밑그림 첨부", "하루 — 손을 카메라 쪽으로 내밀어 앞뒤가 읽히는 전신", "foreshortened pose: right arm reaching toward the camera, strong depth, the hand larger than the face (use the attached box-mannequin sketch as pose reference)"),
  ("b — 낱말만", "하루 — 'reaching pose'만 넣은 전신", "reaching pose"),
  [("a의 팔이 앞뒤로 읽히나", "#s2"), ("b의 팔이 옆으로 뻗지 않았나", None), ("고정값", None)],
  "a에는 직접 그린 박스형 밑그림을 함께 첨부합니다.", [("밑그림이 없다", "종이에 상자 인형을 그려 사진을 찍어 첨부합니다.")],
  "자유형 밑그림을 첨부해 흐름을 비교해 보세요.")
D(5, 2, "haru", "팔 올림 각도", "90°로 든 팔과 170°로 든 팔을 비교합니다.", "3단계 '90°를 넘으면 어깨'를 확인합니다.",
  ("a — 90°", "하루 — 한 팔을 옆으로 수평까지 든 전신", "one arm raised sideways to shoulder height (90 degrees), shoulders level"),
  ("b — 170°", "하루 — 한 팔을 머리 위로 든 전신", "one arm raised overhead (170 degrees), that shoulder lifted toward the ear"),
  [("a의 어깨가 수평인가", "#s3"), ("b의 어깨가 올라갔나", "#s3"), ("번 두 개", None)],
  "90°를 넘을 때부터 어깨가 움직입니다.", [("b의 어깨가 그대로다", "'shoulder lifted toward the ear'를 앞에 둡니다.")],
  "두 팔 모두 든 만세로도 해 보세요.")
D(5, 3, "haru", "옆으로 벌린 다리", "편안한 벌림과 넓은 벌림을 비교합니다.", "4단계 '벌림의 합'을 확인합니다.",
  ("a — 편안함", "하루 — 다리를 조금 벌리고 선 전신", "standing with feet apart, each leg about 15 degrees out, relaxed"),
  ("b — 넓게", "하루 — 다리를 넓게 벌리고 무릎을 굽혀 버틴 전신", "wide stance, each leg about 40 degrees out, knees slightly bent, stable"),
  [("두 장 모두 범위 안인가", "#s4"), ("b의 무릎이 굽었나", "#s4"), ("성인 비율인가", None)],
  "a는 편안, b는 단단히 버틴 자세입니다.", [("아파 보인다", "각도를 줄여 'about 35 degrees'로 적습니다.")],
  "스트레칭 장면으로도 해 보세요.")
# ---------------- 6부 포즈
D(6, 1, "sia", "S자 정도 세 단계", "곧은 축과 S자 축을 비교합니다.", "1단계 '축이 휠수록 움직임'을 확인합니다.",
  ("a — 곧은 축", "시아 — 곧은 축으로 선 차렷 자세", "standing straight at attention, body axis a straight vertical line"),
  ("b — S자", "시아 — S자로 흐르는 축의 자세", "relaxed pose with a flowing S-curved body axis, weight on one leg, head tilted slightly"),
  [("a의 축이 곧은가", "#s1"), ("b의 축이 S자인가", "#s1"), ("흑발, 장식 없음", None)],
  "a는 긴장, b는 움직임입니다.", [("a도 기울어진다", "'perfectly symmetrical'을 덧붙입니다.")],
  "중간 정도(편안함)도 만들어 보세요.")
D(6, 2, "moa", "앉은 역삼각형", "다리를 꼰 역삼각형과 무릎을 안은 삼각형을 비교합니다.", "4단계 '실루엣 도형'을 확인합니다.",
  ("a — 역삼각형", "모아 — 다리를 꼬고 팔을 등받이에 건 자신 있는 앉은 자세", "sitting on a chair with legs crossed, one arm resting on the backrest, chest open, confident"),
  ("b — 삼각형", "모아 — 의자에서 무릎을 안은 아담한 앉은 자세", "sitting on a chair hugging her knees, body curled small, shy smile"),
  [("a의 실루엣이 위가 넓은가", "#s4"), ("b가 작게 말렸나", "#s4"), ("단정한 차림인가", None)],
  "도형으로 성격이 갈립니다.", [("치마가 들린다", "'modest, skirt covering the knees'를 적습니다.")],
  "'거칠게 앉기'도 만들어 보세요.")
D(6, 3, "sia", "허리에 손", "골반이 올라간 쪽과 내려간 쪽에 손을 댄 그림을 비교합니다.", "2단계 '손은 골반이 올라간 쪽'을 확인합니다.",
  ("a — 올라간 쪽", "시아 — 무게 실은 쪽(골반이 올라간 쪽) 허리에 손을 댄 전신", "contrapposto, weight on her left leg, left hip raised, left hand resting on the raised left hip"),
  ("b — 내려간 쪽", "시아 — 골반이 내려간 쪽 허리에 손을 댄 전신", "contrapposto, weight on her left leg, left hip raised, but the right hand resting on the lower right hip"),
  [("a가 자연스러운가", "#s2"), ("b가 어색한가", "#s2"), ("두 선이 반대로 기울었나", "#s2")],
  "a는 손이 골반에 얹히고, b는 손이 떠 보입니다.", [("둘 다 자연스럽다", "결과는 매번 다릅니다. 실험 패널에서 골반선을 다시 봅니다.")],
  "팔짱을 낀 콘트라포스토도 해 보세요.")
# ---------------- 7부 렌즈와 구도
D(7, 1, "moa", "망원과 광각", "같은 포즈를 망원과 광각으로 만듭니다.", "1단계 '광각은 손을 크게'를 확인합니다.",
  ("a — 망원 135mm", "모아 — 망원으로 평평하게 담은 손을 내민 상반신", "reaching toward the viewer, telephoto 135mm lens, flat perspective, the hand about the same size as the face"),
  ("b — 광각 24mm", "모아 — 광각으로 손이 크게 다가온 상반신", "reaching toward the viewer, wide-angle 24mm lens, the hand large in the foreground"),
  [("a의 손과 얼굴이 비슷한가", "#s1"), ("b의 손이 큰가", "#s1"), ("얼굴이 일그러지지 않았나", None)],
  "렌즈만 바꿔 박력이 바뀝니다.", [("b의 얼굴이 길어진다", "'face at a natural distance'를 적습니다.")],
  "50mm도 만들어 세 장을 비교해 보세요.", lay=UPPER)
D(7, 2, "moa", "역삼각 구도", "삼각 구도와 역삼각 구도를 비교합니다.", "4단계 '도형 구도'를 확인합니다.",
  ("a — 삼각", "모아 — 다리를 벌리고 손을 모은 안정된 삼각 구도의 전신", "triangle composition: wide stance at the bottom, hands together at the chest, calm and stable"),
  ("b — 역삼각", "모아 — 두 팔을 위로 넓게 벌린 역삼각 구도의 전신", "inverted triangle composition: both arms spread wide above, feet close together, energetic"),
  [("a가 안정적인가", "#s4"), ("b가 약동하나", "#s4"), ("리본 위치", None)],
  "도형이 분위기를 정합니다.", [("구도가 비슷하다", "도형 낱말을 맨 앞에 둡니다.")],
  "황금비 나선 구도도 해 보세요.")
D(7, 3, "moa", "넓은 화각의 배경", "넓은 화각과 좁은 화각의 배경을 비교합니다.", "2단계 '화각이 배경의 양'을 확인합니다.",
  ("a — 24mm", "모아 — 연구실이 넓게 들어온 넓은 화각의 전신", "full body in a bright lab, wide-angle 24mm, a lot of the room visible, slight edge distortion"),
  ("b — 85mm", "모아 — 배경이 좁고 흐린 좁은 화각의 전신", "full body in a bright lab, 85mm lens, narrow background softly blurred, calm"),
  [("a의 배경이 넓은가", "#s2"), ("b의 배경이 차분한가", "#s2"), ("인물 크기가 비슷한가", None)],
  "같은 인물도 화각에 따라 배경이 달라집니다.", [("인물 크기가 다르다", "'full body filling two-thirds of the frame'을 두 장에 넣습니다.")],
  "14mm 어안도 해 보세요.", ratio="16:9")
# ---------------- 8부 옷 주름과 소품
D(8, 1, "moa", "늘어짐과 당김", "헐렁한 소매와 팔을 든 소매를 비교합니다.", "1단계 '기점과 여유'를 확인합니다.",
  ("a — 늘어짐", "모아 — 넓은 소매가 팔꿈치에서 U자로 늘어진 상반신", "loose wide sleeves hanging with U-shaped folds from the elbow, arms relaxed"),
  ("b — 당김", "모아 — 팔을 들어 소매와 옆구리에 곧은 당김 주름이 생긴 상반신", "arm raised high, straight tension folds from the armpit to the waist and along the sleeve"),
  [("a의 주름이 U자인가", "#s1"), ("b의 주름이 곧은가", "#s1"), ("주름이 기점에서 시작하나", "#s1")],
  "같은 옷도 여유에 따라 주름이 바뀝니다.", [("주름이 무늬처럼 흩어진다", "기점(어깨·팔꿈치·겨드랑이)을 이름으로 적습니다.")],
  "앉아서 무릎을 굽힌 바지 주름도 해 보세요.", lay=UPPER)
D(8, 2, "moa", "원 프릴과 개더 프릴", "두 가지 프릴의 앞치마를 비교합니다.", "3단계 '프릴의 종류'를 확인합니다.",
  ("a — 원 프릴", "모아 — 원 프릴로 푹신하게 부푼 앞치마 끝", "apron hem with circular-cut ruffles, soft and puffy, lower edges gently rounded"),
  ("b — 개더 프릴", "모아 — 개더 프릴로 잘게 모인 앞치마 끝", "apron hem with gathered ruffles, small tight folds, lower edges rounded"),
  [("a가 위로 부풀었나", "#s3"), ("b가 잘게 찌그러졌나", "#s3"), ("아랫선이 둥근가", "#s3")],
  "두 프릴은 만드는 법이 달라 모양이 다릅니다.", [("아랫선이 뾰족하다", "'rounded lower edges'를 꼭 적습니다.")],
  "블라우스 소매의 프릴로도 해 보세요.", lay=UPPER)
D(8, 3, "doctor", "고개를 돌린 안경", "정면과 35° 돌린 얼굴의 안경을 비교합니다.", "4단계 '소품의 원근'을 확인합니다.",
  ("a — 정면", "박사 — 정면을 본 얼굴과 청록 사각 안경", "facing the viewer directly, teal rectangular glasses symmetric"),
  ("b — 35° 돌림", "박사 — 35° 돌린 얼굴, 먼 렌즈가 좁아진 안경", "head turned about 35 degrees, teal rectangular glasses following the turn: far lens narrower, temple arm visible"),
  [("b의 먼 렌즈가 좁은가", "#s4"), ("b의 안경다리가 보이나", "#s4"), ("청록 사각 안경인가", None)],
  "소품도 얼굴과 같은 원근을 따릅니다.", [("안경 색이 바뀐다", "'teal rectangular glasses'를 두 장에 같게 적습니다.")],
  "캡을 쓴 하루의 옆얼굴로도 해 보세요.", lay=UPPER)
# ---------------- 9부 몸 문장과 AI
D(9, 1, "sia", "조각 하나씩 더하기", "비율 조각만 적은 그림과 포즈 조각을 더한 그림을 비교합니다.", "1단계 '빈자리는 평균값'을 확인합니다.",
  ("a — 비율만", "시아 — 비율 조각만 넣은 전신", "Body: adult, about 7 heads tall, crotch at half height."),
  ("b — 비율 + 포즈", "시아 — 비율과 포즈 조각을 넣은 전신", "Body: adult, about 7 heads tall, crotch at half height. Pose: weight on her left leg, shoulders and hips tilted opposite, S-curved axis."),
  [("a는 차렷에 가까운가", "#s1"), ("b에 콘트라포스토가 있나", "#s1"), ("흑발, 장식 없음", None)],
  "조각 하나가 빈자리 하나를 채웁니다.", [("a도 포즈가 있다", "도구가 기본 포즈를 넣기도 합니다. 그래도 b와 비교합니다.")],
  "손 조각을 더한 c도 만들어 보세요.")
D(9, 2, "haru", "손 크기 키우기", "손이 작은 전신과 손이 큰 상반신을 비교합니다.", "2단계 '손을 크게'를 확인합니다.",
  ("a — 전신(손 작음)", "하루 — 머그컵을 든 전신(손이 작게 보임)", "full body, holding a mug with two fingers through the handle, little finger supporting"),
  ("b — 상반신(손 큼)", "하루 — 머그컵을 든 상반신(손이 크게 보임)", "upper body, holding a mug with two fingers through the handle, little finger supporting, hand large and clear"),
  [("b의 손이 더 정확한가", "#s2"), ("두 장의 쥐는 법이 같은가", "#s2"), ("번 두 개", None)],
  "같은 문장도 손이 크면 더 잘 맞습니다.", [("a의 손이 뭉개진다", "부분 수정으로 손만 고칩니다.")],
  "깍지 낀 손도 만들어 실패가 늘어나는지 보세요.", lay=UPPER)
D(9, 3, "moa", "기준 그림으로 포즈 하나 더", "기준 그림을 첨부해 만든 포즈와 첨부 없이 만든 포즈를 비교합니다.", "4단계 '한 장씩'을 확인합니다.",
  ("a — 기준 그림 첨부", "모아 — 기준 그림을 첨부해 만든 걷는 포즈", "walking pose, keep identity exactly as the attached reference: ONE white ribbon over her LEFT ear"),
  ("b — 첨부 없이", "모아 — 참고 그림 없이 문장만으로 만든 걷는 포즈", "walking pose, Moa with ash-beige wavy hair and a ribbon (no reference attached)"),
  [("a의 고정값이 맞나", "#s4"), ("b에서 리본·머리가 흔들렸나", "#s4"), ("포즈는 같은가", None)],
  "기준 그림이 고정값을 지킵니다.", [("b도 비슷하다", "여러 장을 만들면 차이가 드러납니다.")],
  "포즈 네 장을 한 장씩 만들어 시트를 완성해 보세요.")
