# -*- coding: utf-8 -*-
"""Genspark 그림 요청 꾸러미(docs/image_requests) 생성 — 14 몸 부품 편. python3 build/make_requests.py
페이지의 A 프롬프트·B 프롬프트·연습 과제 프롬프트도 여기서 가져간다(이 파일이 원본).
그림 하나 = PROMPTS[키] = (파일 이름, 페이지, 쓰는 곳, 그림 설명, 프롬프트, 화풍)"""
import os, csv, sys
sys.path.insert(0, os.path.dirname(__file__))
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(ROOT, "docs", "image_requests")

PIX = "Art style (required, always): 16-bit RPG style pixel art with clearly visible square pixels, limited palette, bold dark outline, 2–3 tone shading, small highlights; no smooth gradients, no painterly, vector, watercolor or 3D look.\nMatch the characters' proportions and colors of the attached reference images exactly, drawn in this same pixel-art style.\nBright daytime laboratory mood, soft natural sunlight through large windows, clean white walls, light lavender, mint and pink accents."
ANI = "Art style: high-quality anime illustration, clean confident lineart, two-tone cel shading, natural adult proportions.\nMatch the attached reference images exactly (face shape, hair, colors, accessories). All characters are adults in their twenties (the Professor is an adult man in his thirties); modest outfits exactly as described."
SEMI = "Art style: semi-realistic anime illustration, soft painterly shading, realistic skin tones, natural adult proportions.\nMatch the attached reference images (hair, colors, accessories). The character is an adult in her twenties."
REAL = "Art style: photorealistic cosplay photograph of a FICTIONAL adult model (in her twenties) dressed as the character in the attached reference, soft studio light. The model must not resemble any real person or celebrity."
END = "Content rating: below adult content (no sexual content). No text, no letters, no numbers, no logos, no watermark, no speech bubbles, no revealing clothing, no lingerie, not childlike, adult proportions (about 7 heads tall unless a chibi deformation is requested), correct hands with five fingers, no school uniform, not resembling any real person or famous anime character."
ENDC = "No text, no letters, no numbers, no logos, no weapons, no blood, no real brands, everyone an adult, modest outfits."
SAFE = "Composition: every face and hand inside the central safe area (12% margin left and right, 10% top, 18% bottom); bottom-left corner plain and bright."
CH = {
 "haru": "Haru (adult lab assistant in her twenties, long straight pink hair with navy streaks and EXACTLY ONE thick navy streak down the CENTER of the bangs, EXACTLY TWO round hair buns on top, small ahoge, big blue eyes)",
 "sia": "Sia (adult intern in her twenties, long straight jet-black hair, no headdress, gray eyes, small silver earrings)",
 "moa": "Moa (adult intern in her twenties, long ash-beige wavy hair, EXACTLY ONE white frilled maid headband and ONE white ribbon over her LEFT ear (viewer's right side), amber eyes)",
 "doctor": "the Professor (adult male scientist in his thirties, adult male build, dark charcoal spiky hair with a white streak at the front, very thick black eyebrows, teal rectangular glasses)",
 "fly": "the Fruit Fly researcher (tiny cartoon fruit fly, large red compound eyes, retro dark blue helmet with a yellow-white stripe, colorful dangling cables, tiny white lab coat, translucent wings)",
 "bot": "AbaBot (boxy beige retro CRT-monitor robot, dark green screen face with mint pixel eyes, short antenna topped with a red-brown abacus bead, gray segmented arms, small tank treads)",
 "judges": "three small cute dark navy silhouette judges with white dot eyes (one with a pink side-ponytail bow, one with a beret and teal round glasses, one with a cat-ear hood and yellow pompoms) holding blank score paddles",
}
OUT = {"haru": "lavender hoodie with white drawstrings over a white t-shirt, open white knee-length lab coat",
       "sia": "charcoal-black long-sleeved maid dress, large gray bow at the collar, long white frilled apron",
       "moa": "camel knit cardigan over a white blouse, red and navy plaid bow tie, white frilled apron",
       "doctor": "white lab coat over a black vest, white shirt and black tie"}
STAGE = {"haru": "a homemade knight stage costume: a felt tabard over her lavender hoodie and a round cardboard paper shield (no weapon)",
         "sia": "a homemade wizard stage costume: a dark navy cape over her maid dress and a toy wand with a glowing star on the tip"}
REFS = {"haru": ["haru_anime_base.png", "haru_sheet.png"], "sia": ["sia_anime_base.png", "sia_sheet.png"], "moa": ["moa_anime_base.png", "moa_sheet.png"],
        "doctor": ["doctor_sheet.png"], "fly": ["fruitfly_sprites_6.png"], "bot": ["jupanbot_ref_genspark_v0.png"], "judges": []}
PAGE = {0: "index.html", 1: "01_hand.html", 2: "02_foot.html", 3: "03_limb.html", 4: "04_ratio.html", 5: "05_atari.html", 6: "06_pose.html", 7: "07_camera.html", 8: "08_cloth.html", 9: "09_body_ai.html", 10: "10_failure_lab.html", 11: "practice/index.html"}

def who(k, outfit=None):
    return CH[k] + ", wearing " + (outfit or OUT[k])

PROMPTS, CONV_OF, ATTACH_OF, WHO_OF = {}, {}, {}, {}
def add(key, page, part, alt, prompt, style, chars):
    PROMPTS[key] = (key + ".webp", page, part, alt, prompt, style)
    WHO_OF[key] = chars

def cover(key, no, alt, scene, chars, meta, mood):
    p = f"Website top cover illustration, wide 16:9.\n{PIX}\nScene: {scene}\nCharacters:\n  " + ";\n  ".join(who(c) if c in OUT else CH[c] for c in chars) + f".\nVisual metaphor: {meta}\n{SAFE}\nMood: {mood}\n{ENDC}"
    add(key, PAGE[no], f"{no}부 표지" if no else "목차 표지", alt, p, "pixel", chars)

def face_img(key, no, part, alt, ratio, layout, panels, chars, style="anime", bg="Plain off-white studio background, soft even front light.", outfit=None, extra=""):
    """panels: [(누구, 몸·포즈 설명 영어)] 한 그림 안에 나란히 놓는 인물들"""
    st = {"anime": ANI, "semi": SEMI, "real": REAL}[style]
    head = "Illustration, wide 16:9." if ratio == "16:9" else "Illustration, vertical 2:3."
    if style == "real":
        head = head.replace("Illustration", "Photograph")
    lines = []
    for i, (c, ex) in enumerate(panels, 1):
        o = (outfit or {}).get(c) if outfit else None
        tag = f"Panel {i}" if len(panels) > 1 else "Character"
        lines.append(f"{tag}: {who(c, o) if c in OUT else CH[c]}. Body and pose: {ex}")
    p = f"{head}\n{st}\n{layout}\n" + "\n".join(lines) + (f"\n{extra}" if extra else "") + f"\n{bg}\n{END}"
    add(key, PAGE[no], part, alt, p, style, chars)

# ---------------- 표지 12장 (16비트 RPG 픽셀풍)
cover("cover_index", 0, "부품 공방에서 손·발·팔다리를 조립해 캐릭터를 완성하는 연구원들 — 픽셀풍 표지",
      "a bright lab turned into a cozy parts workshop: shelves of wooden mannequin parts (hands, feet, arms, legs, a small torso); Haru tries on a big mitten mold, Moa holds a sneaker, Sia poses in an S-curve, the Professor measures height with stacked head-shaped blocks; the Fruit Fly checks a hand with a magnifying glass; AbaBot carries five stick-shaped fingers.",
      ["haru", "sia", "moa", "doctor", "fly", "bot"], "assembling a body from well-made parts in the right order", "playful, warm, curious")
COVERS = [(1, "부품 공방 개업 · 장갑 틀에 손을 맞춰 보는 하루와 손가락 막대를 든 주판봇", "Haru fits her open hand into a big mitten-shaped mold on the workbench; AbaBot holds five stick-shaped fingers; the Fruit Fly points at the thumb base.", ["haru", "bot", "fly"], "a hand that starts as one mitten and one thumb"),
          (2, "신발 가게가 된 공방 · 스니커를 신어 보는 모아와 납작한 신발을 든 주판봇", "The workshop turned into a small shoe shop with shoe boxes; Moa tries on chunky sneakers standing firmly on a checkered floor; AbaBot holds a flat oval paper shoe; the Fruit Fly kneels to check her heel touching the floor.", ["moa", "bot", "fly"], "shoes built from boxes, standing firmly on the ground"),
          (3, "부품 공방 뼈대 작업대 · 팔을 들어 보이는 박사와 원통을 쌓는 주판봇", "The Professor rolls up his sleeve and bends his arm to show equal upper arm and forearm; a simple wooden skeleton model stands nearby; AbaBot stacks plain cylinders; Haru takes notes.", ["doctor", "bot", "haru"], "bones decide where the muscles go"),
          (4, "부품 공방 신장 측정 · 머리 모형을 쌓아 키를 재는 시아와 꼬마 인형을 든 주판봇", "Sia stands beside a tall measuring board with stacked head-shaped blocks; the Fruit Fly marks the middle line at the crotch height; AbaBot holds a small chibi doll of Sia wearing the same outfit.", ["sia", "fly", "bot"], "height measured in heads, and a chibi that keeps the same adult character"),
          (5, "부품 공방 조립대 · 관절 인형 네 개를 늘어놓고 팔을 들어 보이는 하루", "Four wooden mannequins of different styles (balanced, boxy, flowing, stick-skeleton) lined up on a table; Haru raises one arm high with her shoulder lifted; the Fruit Fly holds a circle guide; AbaBot holds a stick figure.", ["haru", "fly", "bot"], "choosing the right sketch for today"),
          (6, "부품 공방 포즈 촬영 · S자로 서 있는 시아와 차렷 마네킹 옆의 주판봇", "Sia stands in a relaxed S-curve contrapposto on a small photo platform; Moa sits on a stool with crossed legs; AbaBot stands stiffly at attention next to a stiff mannequin; soft light.", ["sia", "moa", "bot"], "a living pose comes from the axis and the weight"),
          (7, "부품 공방 촬영 스튜디오 · 카메라 앞에서 손을 내미는 모아와 큰 손 모형을 든 주판봇", "A small photo studio in the lab with a camera on a tripod and a grid on the monitor; Moa reaches her hand toward the camera; AbaBot holds an oversized foam hand; the Fruit Fly swaps lenses.", ["moa", "bot", "fly"], "the camera decides how big things look"),
          (8, "부품 공방 피팅룸 · 앞치마를 펼쳐 보이는 모아와 주름 선을 그은 천을 든 주판봇", "A fitting room with a mirror and hangers; Moa spreads the frilled hem of her apron; Sia's dress flutters in a fan breeze; the Professor adjusts his teal glasses; AbaBot holds a cloth covered with random lines.", ["moa", "sia", "doctor", "bot"], "folds start where the cloth hangs"),
          (9, "부품 공방 주문서 책상 · 여섯 조각 주문서를 쓰는 연구원들과 'cool pose' 쪽지를 든 주판봇", "A long desk with an order form made of six colored strips; Haru, Sia, Moa and the Professor each hold one strip; AbaBot holds a tiny blank note; the Fruit Fly stamps the form.", ["haru", "sia", "moa", "doctor", "bot", "fly"], "an order with no blanks gets the right body"),
          (10, "부품 공방 수리 책상 · 실패작 여덟 장 앞의 주판봇과 다섯 줄 점검표를 든 초파리", "A repair desk with eight slightly-wrong figure drawings pinned up (short legs, tangled fingers, floating feet, flat glasses); AbaBot looks embarrassed; the Fruit Fly holds a clipboard with five blank lines; the three small judges peek over the desk.", ["bot", "fly", "judges"], "finding the first thing that went wrong"),
          (11, "부품 공방 연습대 · 실전 연습장", "A practice table with a wooden mannequin, a mirror and a tray of parts; Moa adjusts the mannequin's hips; the Professor watches with arms crossed and a small smile; the Fruit Fly and AbaBot cheer.", ["moa", "doctor", "fly", "bot"], "a workbench to assemble, pose and check")]
for no, alt, scene, chars, meta in COVERS:
    cover(f"cover_{no:02d}", no, alt + " — 픽셀풍 표지", scene, chars, meta, "bright, friendly, curious")

# ---------------- 본문 단계 그림
L3 = "Layout: three panels side by side, same size and same framing, same lighting."
L2 = "Layout: two panels side by side, same size and same framing, same lighting."
L4 = "Layout: four panels side by side in one row, same size and framing."
H3 = "Layout: three close-up panels of hands side by side, same size, plain background."
F3 = "Layout: three full-body panels side by side, head to toe inside each panel, same scale."
F2 = "Layout: two full-body panels side by side, head to toe inside each panel, same scale."
U2 = "Layout: two upper-body panels side by side (head to waist), same framing, hands visible."
STEP = [
 ("s1_1_mitten", 1, H3, [("haru", "left: her hand drawn as a simple mitten shape with a separate thumb (sketch guide lines); middle: the same hand with fingers separated, fingers about as long as the palm; right: a hand with fingers far too long (failure example)")]),
 ("s1_2_joint", 1, L2, [("haru", "left: open hand from the back with knuckle lines drawn as an arch and fingertips forming a gentle mountain; right: side view of a bent index finger with the joint crease lines meeting near one point")]),
 ("s1_3_fist", 1, H3, [("haru", "left: stiff fist with knuckles in a straight line (failure example); middle: soft fist with the thumb outside; right: firm fist with the thumb wrapped over the index finger")]),
 ("s1_4_hold", 1, "Layout: three upper-body panels side by side, same framing, hands large and clear.", [("haru", "left: holding a mug with all four fingers through the handle, casual; middle: two fingers through the handle and the little finger supporting the bottom, neat; right: both hands wrapped around the mug, warm")]),
 ("s2_1_foot", 2, L2, [("moa", "bare feet resting on a rug, side view. Left: flat foot like a paper cutout (failure example); right: foot with an ankle arch and rounded instep, toes grouped")]),
 ("s2_2_ankle", 2, L2, [("moa", "front view of the ankle and foot. Left: both ankle bones at the same height (failure example); right: inner ankle bone higher than the outer one")]),
 ("s2_3_shoe", 2, L3, [("moa", "side views of her foot in three shoes: chunky high-tech sneakers with a thick sole, flat low-top sneakers, low-heeled pumps")]),
 ("s2_4_ground", 2, F2, [("moa", "left: heels lifted off the floor with no shadow, looks floating (failure example); right: both feet planted firmly with a soft contact shadow")]),
 ("s3_1_ratio", 3, F2, [("doctor", "standing with joints marked by small dots. Left: upper arm much longer than the forearm (failure example); right: upper arm and forearm the same length, thigh and shin the same length")]),
 ("s3_2_bone", 3, L2, [("doctor", "forearm close-ups with a faint X-ray overlay of the two forearm bones. Left: palm facing the viewer, bones parallel; right: back of the hand facing the viewer, bones crossing in an X")]),
 ("s3_3_muscle", 3, "Layout: three upper-body panels side by side, short-sleeved shirt, same framing.", [("doctor", "left: average build; middle: muscular with larger muscle masses but slim wrists; right: everything thickened including wrists, looks like a log (failure example)")]),
 ("s3_4_torso", 3, U2, [("doctor", "white shirt and vest. Left: boxy rectangular torso with heavy closed outlines (failure example); right: hexagon-shaped torso with broad shoulders tapering to the waist, outlines broken on the lit side")]),
 ("s4_1_heads", 4, F3, [("sia", "faint horizontal lines at every head height. Left: about 5.5 heads tall; middle: about 6.5 heads tall; right: about 7.5 heads tall; all adults, crotch at half height")]),
 ("s4_2_sex", 4, F2, [("sia", "left panel: Sia as a silhouette with lines marking shoulder and hip width"), ("doctor", "right panel: the Professor as a silhouette with lines marking broad shoulders and narrower hips, same height")]),
 ("s4_3_chibi", 4, L3, [("sia", "chibi deformation of the adult character (same outfit, jet-black hair, no headdress): left 2 heads tall, middle 3 heads tall, right 4 heads tall")]),
 ("s4_4_chibiface", 4, L3, [("sia", "chibi head close-ups: left features at the middle of the head; middle features placed low and close together (round); right eyes high and mouth far below, long face (failure example)")]),
 ("s5_1_chart", 5, "Layout: one wide scene.", [("haru", "standing at a whiteboard pointing at four small wooden mannequins of different sketch styles (balanced, boxy, flowing, stick-skeleton), cheerful")]),
 ("s5_2_types", 5, L4, [("haru", "the same pose with one arm reaching toward the viewer, drawn as four sketch mannequins: balanced rings, boxes, one flowing line, stick skeleton; simple pencil-sketch look")]),
 ("s5_3_arm", 5, F3, [("haru", "left: one arm raised sideways to 60 degrees; middle: to 90 degrees, shoulders level; right: overhead at about 170 degrees with the shoulder lifted toward the ear")]),
 ("s5_4_leg", 5, F3, [("haru", "left: standing with feet a little apart; middle: one leg lifted forward with the knee bent; right: climbing a step, upper body leaning slightly forward")]),
 ("s6_1_s", 6, F3, [("sia", "left: standing straight at attention; middle: relaxed with a gentle curve; right: flowing S-curved body axis")]),
 ("s6_2_contra", 6, F2, [("sia", "thin guide lines over shoulders and hips. Left: shoulders and hips tilted the same way, leaning (failure example); right: contrapposto with shoulders and hips tilted opposite")]),
 ("s6_3_inout", 6, F3, [("sia", "left: arms and legs pointing outward, confident; middle: arms and legs pointing inward, reserved; right: relaxed and limp, laid-back")]),
 ("s6_4_sit", 6, "Layout: three full-body panels of sitting poses on the same chair, same scale.", [("moa", "left: sitting upright neatly (rectangle silhouette); middle: legs crossed with one arm on the backrest (inverted triangle); right: hugging her knees (small triangle); modest")]),
 ("s7_1_lens", 7, U2, [("moa", "reaching toward the camera. Left: telephoto, the hand about the same size as the face; right: wide-angle, the hand large in the foreground")]),
 ("s7_2_fov", 7, L2, [("moa", "standing at the same spot in a bright lab. Left: wide-angle, a lot of the room visible; right: narrow telephoto, small blurred background")]),
 ("s7_3_thirds", 7, L2, [("moa", "landscape frames with a thin rule-of-thirds grid. Left: centered; right: her eyes on the upper-right intersection")]),
 ("s7_4_tri", 7, L4, [("moa", "four compositions: triangle (wide stance), inverted triangle (arms spread above), golden spiral (leaning along a curve), symmetry (facing Haru, mirrored)")]),
 ("s8_1_fold", 8, U2, [("moa", "camel cardigan. Left: arms relaxed, sleeves hanging with soft U-shaped folds; right: one arm raised, straight tension folds from the armpit to the waist")]),
 ("s8_2_skirt", 8, F2, [("sia", "maid dress, modest knee length. Left: skirt hem a flat circle, stiff; right: wind from the left, hem fluttering in a figure-eight wave, apron strings flowing")]),
 ("s8_3_frill", 8, L2, [("moa", "close-ups of the apron hem frill. Left: zigzag pointed lower edge, stiff (failure example); right: circular-cut ruffles with rounded lower edges, soft")]),
 ("s8_4_props", 8, L3, [("doctor", "left: head turned 35 degrees, teal rectangular glasses with the far lens narrower"), ("haru", "middle: side view wearing a simple cap, the visor angled from the crown"), ("sia", "right: back view wearing a backpack, strap roots close together, buckles facing outward")]),
 ("s9_1_order", 9, F2, [("moa", "left: made from 'cool pose' only, nearly at attention, hands hidden; right: made from six lines, contrapposto, holding a mug, sneakers on the floor")]),
 ("s9_2_hand", 9, L2, [("haru", "close-ups holding a mug. Left: tangled fingers (failure example); right: two fingers through the handle, little finger supporting, clear")]),
 ("s9_3_lens", 9, U2, [("moa", "reaching toward the camera. Left: no lens words, flat; right: wide-angle 24mm, the hand large and close")]),
 ("s9_4_sheet", 9, "Layout: a pose sheet of 8 small full-body figures of the same character in 2 rows of 4, identical scale, plain white background, thin light-gray borders.", [("haru", "front reference, contrapposto, reaching forward, sitting, walking, arm raised, looking back, holding a mug; EXACTLY TWO hair buns and ONE navy streak in the CENTER of the bangs in all eight")]),
]
from content_a import P1, P2, P3
from content_b import P4, P5, P6
from content_c import P7, P8, P9, P10, FAILS
PS = [P1, P2, P3, P4, P5, P6, P7, P8, P9]
for key, no, lay, panels in STEP:
    alt = [s["img"][1] for s in PS[no - 1]["steps"] if s.get("img") and s["img"][0] == key][0]
    chars = sorted({c for c, _ in panels})
    extra = "Keep identity, outfit and framing identical across panels; change only what is described." if len(panels) == 1 else "Keep each character's identity and outfit exactly as the references."
    face_img(key, no, f"{no}부 본문", alt, "16:9", lay, panels, chars, "anime", "Plain off-white studio background, soft even front light.", None, extra)

# ---------------- 실패 8종 + 고친 그림
for f in FAILS:
    lay = "Layout: one full-body portrait, head to toe inside the frame, three-quarter view." if f["key"][:2] in ("f1", "f3", "f4", "f8") else "Layout: one upper-body portrait (head to waist), three-quarter view, hands visible."
    chars = [f["who"]]
    face_img(f["key"], 10, "10부 실패 " + f["key"].split("_")[0], f["alt"], "2:3", lay, [(f["who"], f["bad"] + " (intentional failure example)")], chars, "anime",
             "Plain off-white studio background, soft even front light.", None, "This picture is a deliberate failure example for a tutorial; draw it cleanly and clearly.")
    face_img(f["fix_key"], 10, "10부 고친 그림 " + f["key"].split("_")[0], f["fix_alt"], "2:3", lay, [(f["who"], f["good"])], chars, "anime")

# ---------------- 직접 만들기 A·B, 연습 과제
from content_make import MAKE_SPEC
from content_drill import DRILL_SPEC
for key, no, part, alt, ratio, lay, panels, style, bg in MAKE_SPEC + DRILL_SPEC:
    chars = sorted({c for c, _ in panels})
    face_img(key, no, part, alt, ratio, lay, panels, chars, style, bg or "Plain off-white studio background, soft even front light.")

# ---------------- 1차 검수 뒤 더 세게 고쳐 쓴 본문 프롬프트(make_redo.py가 만든 redo_prompts.json)
_rp = os.path.join(os.path.dirname(__file__), "redo_prompts.json")
if os.path.exists(_rp):
    import json as _json
    for _k, _v in _json.load(open(_rp)).items():
        PROMPTS[_k] = PROMPTS[_k][:4] + (_v,) + PROMPTS[_k][5:]

# ---------------- 대화(요청문 파일) 묶기
GROUPS = []
def group(name, keys, size=6):
    for i in range(0, len(keys), size):
        GROUPS.append((f"{name}{chr(65 + i // size) if len(keys) > size else ''}", keys[i:i + size]))
group("C01_covers_", [k for k in PROMPTS if k.startswith("cover")], 6)
for no in range(1, 10):
    group(f"P{no:02d}_1_steps", [k for k in PROMPTS if k.startswith(f"s{no}_")])
    group(f"P{no:02d}_2_make", [k for k in PROMPTS if k.startswith(f"m{no}_")])
    group(f"P{no:02d}_3_drill", [k for k in PROMPTS if k.startswith(f"d{no}_")])
group("P10_fails_", [k for f in FAILS for k in (f["key"], f["fix_key"])], 4)
for g, keys in GROUPS:
    att = []
    for k in keys:
        for c in WHO_OF[k]:
            for r in REFS[c]:
                if r not in att:
                    att.append(r)
    if any(PROMPTS[k][5] == "pixel" for k in keys):
        att.append("pixel_style_ref_prev_cover.png")
    ATTACH_OF[g] = ", ".join("refs/" + a for a in att) if att else "(첨부 없음)"
    for k in keys:
        CONV_OF[k] = g

TITLE = "구조먼저그리기연구실_14_몸부품편"
def write():
    import shutil, zipfile
    if os.path.exists(D):
        shutil.rmtree(D)
    os.makedirs(os.path.join(D, "prompts"))
    os.makedirs(os.path.join(D, "refs"))
    for f in os.listdir(os.path.join(ROOT, "assets", "refs")):
        shutil.copy(os.path.join(ROOT, "assets", "refs", f), os.path.join(D, "refs", f))
    rows = []
    for g, keys in GROUPS:
        out = [f"# {g} — Genspark 대화 하나\n", f"첨부할 참고 그림: {ATTACH_OF[g]}\n",
               "요령: 그림마다 아래 프롬프트 전체를 붙여 넣습니다. ★표시(B·비교 그림, 고친 그림)는 같은 첨부로 **새 대화**에서 만듭니다. 고칠 그림은 첨부하지 않습니다. 받은 그림은 '저장 이름' 그대로 저장해 주세요.\n"]
        for i, k in enumerate(keys, 1):
            fn, page, part, alt, pr, st = PROMPTS[k]
            star = " ★새 대화" if (k.endswith("b") and (k.startswith("m") or k.startswith("d"))) or k.endswith("_fixed") else ""
            out.append(f"\n## {i}. {fn}{star}\n- 쓰는 곳: {page} · {part}\n- 그림 설명: {alt}\n\n```\n{pr}\n```\n")
            rows.append([fn, page, part, st, g, alt])
        open(os.path.join(D, "prompts", g + ".md"), "w").write("".join(out))
    with open(os.path.join(D, "checklist.csv"), "w", newline="") as fh:
        w = csv.writer(fh); w.writerow(["저장 이름", "페이지", "쓰는 곳", "화풍", "요청문 파일", "그림 설명"]); w.writerows(rows)
    n = len(rows)
    cnt = lambda p: sum(1 for r in rows if r[0].startswith(p))
    open(os.path.join(D, "README.md"), "w").write(f"""# 구조 먼저 그리기 연구실 14 · 몸 부품 편 — 그림 요청 꾸러미

- 모두 **{n}장**: 표지 {cnt('cover')}장(16비트 RPG 픽셀풍) · 본문 단계 {cnt('s')}장 · 직접 만들기 A·B {cnt('m')}장 · 연습 과제 {cnt('d')}장 · 실패 8장 + 고친 그림 8장.
- `prompts/` 의 파일 하나 = Genspark 대화 하나(3~6장). 파일 맨 위의 참고 그림(`refs/`)을 첨부하고, 그림마다 프롬프트 **전체**를 붙여 넣습니다.
- ★새 대화 표시(B 비교 그림, 고친 그림)는 같은 참고 그림을 첨부한 **새 대화**에서 만듭니다.
- 고칠 그림(실패 그림)은 첨부하지 않습니다. 첨부하면 그대로 따라 그립니다.
- 고정값은 개수와 자리까지 적었습니다(하루: 번 EXACTLY TWO, 남색 줄 CENTER / 모아: 리본은 LEFT ear = 보는 사람의 오른쪽 / 시아: 머리 장식 없음 / 박사: 청록 사각 안경).
- 수위: 공통 수위 기준(19세 성인물 미만). 모든 인물은 20대 이상 성인(약 7등신), 꼬마는 성인 캐릭터의 축소 디자인입니다. 노출·속옷·교복 없음, 무기 없음. 실패 8번(어려 보이는 하루)도 일상복으로만 만듭니다.
- 손은 AI가 자주 틀리는 부품입니다. 손가락이 엉키면 그 장만 새 대화에서 다시 만들거나, 손만 칠해 부분 수정해 주세요.
- 받은 그림은 `checklist.csv` 의 '저장 이름'(WebP 또는 PNG) 그대로 보내 주세요. 크기: 표지 1600×900, 가로 1200×675, 세로 600×900으로 맞춰 넣습니다.
- 받는 순서(권장): ① 1번 zip 표지와 본문 단계 → ② 4번 zip 실패와 고친 그림 → ③ 2번 zip 직접 만들기 A·B → ④ 3번 zip 연습 과제. 받은 만큼 바로 반영합니다.
""")
    zips = [(f"{TITLE}_그림요청_1_표지와본문.zip", lambda g: g.startswith("C01") or g.endswith("steps")),
            (f"{TITLE}_그림요청_2_직접만들기.zip", lambda g: "_make" in g),
            (f"{TITLE}_그림요청_3_연습과제.zip", lambda g: "_drill" in g),
            (f"{TITLE}_그림요청_4_실패와고친그림.zip", lambda g: g.startswith("P10_fails"))]
    for zn, cond in zips:
        zp = os.path.join(ROOT, "docs", zn)
        with zipfile.ZipFile(zp, "w", zipfile.ZIP_DEFLATED) as z:
            z.write(os.path.join(D, "README.md"), "README.md")
            z.write(os.path.join(D, "checklist.csv"), "checklist.csv")
            used = set()
            for g, keys in GROUPS:
                if cond(g):
                    z.write(os.path.join(D, "prompts", g + ".md"), "prompts/" + g + ".md")
                    for a in ATTACH_OF[g].split(", "):
                        if a.startswith("refs/") and a not in used:
                            used.add(a); z.write(os.path.join(D, a), a)
    print("requests", n, "images in", len(GROUPS), "conversations")

def write_genspark62():
    """로컬 대신 Genspark로 만들 62장(연습 과제 54 + 실패 8)만 담은 꾸러미. 실패 그림은 고친 그림과 나눠 대화 둘로 묶는다."""
    import zipfile
    fails = [f["key"] for f in FAILS]
    parts = [("P10_failonly_A", fails[:4]), ("P10_failonly_B", fails[4:])]
    files = []
    for g, keys in parts:
        att = []
        for k in keys:
            for c in WHO_OF[k]:
                for r in REFS[c]:
                    if r not in att:
                        att.append(r)
        out = [f"# {g} — Genspark 대화 하나(의도적 실패 그림 4장)\n", "첨부할 참고 그림: " + ", ".join("refs/" + a for a in att) + "\n",
               "요령: 그림마다 프롬프트 전체를 붙여 넣습니다. 일부러 틀린 그림입니다. 도구가 실수를 고쳐 그려 실패가 나오지 않으면 그대로 받아 두세요(페이지에 '결과는 매번 다르다' 사례로 적습니다). 한 번 더 새 대화에서 시도해 보는 것까지만 권합니다.\n"]
        for i, k in enumerate(keys, 1):
            fn, page, part, alt, pr, st = PROMPTS[k]
            out.append(f"\n## {i}. {fn}\n- 쓰는 곳: {page} · {part}\n- 그림 설명: {alt}\n\n```\n{pr}\n```\n")
        path = os.path.join(D, "prompts", g + ".md"); open(path, "w").write("".join(out)); files.append((g, att))
    drills = [(g, ATTACH_OF[g]) for g, _ in GROUPS if "_drill" in g]
    n = sum(1 for k in PROMPTS if k.startswith("d")) + len(fails)
    readme = f"""# 구조 먼저 그리기 연구실 14 · 몸 부품 편 — Genspark 꾸러미 62장(연습 과제 54 + 실패 8)

로컬 Qwen 대신 Genspark로 만드는 62장입니다. 나머지 92장은 GPT 이미지 API 꾸러미로 만듭니다.

- `prompts/` 의 파일 하나 = Genspark 대화 하나. 연습 과제 9개(대화마다 6장), 실패 그림 2개(대화마다 4장), 모두 11개 대화.
- 파일 맨 위의 참고 그림(`refs/`)을 첨부하고, 그림마다 프롬프트 **전체**를 붙여 넣습니다.
- 연습 과제의 b 그림(★새 대화)은 같은 참고 그림을 첨부한 **새 대화**에서 만듭니다. 같은 대화에서 만들면 a를 따라 그려 차이가 약해집니다.
- 실패 그림은 일부러 틀린 그림입니다. 고쳐져 나와도 그대로 받아 두세요.
- 크레딧: Plus·Pro의 기본(크레딧 없음) 모델과 기본 화질로 만듭니다. Extra High·Max·4K·프리미엄 모델은 크레딧이 들므로 고르지 않습니다. 보내기 전 입력창의 Credits 표시가 0인지 확인하세요. 크레딧 없이 만드는 장수에는 5시간 한도가 있으니, 한도에 걸리면 쉬었다가 이어서 만드세요.
- 받은 그림은 `checklist.csv`의 '저장 이름' 그대로(WebP 또는 PNG) 보내 주세요. 연습 과제는 세로(600×900)로 맞춰 넣습니다.
- 수위: 공통 수위 기준(19세 성인물 미만). 모든 인물은 20대 이상 성인, 꼬마는 성인 캐릭터의 축소 디자인. 노출·속옷·교복·무기 없음. 실패 8번(어려 보이는 하루)도 일상복으로만.
"""
    zp = os.path.join(ROOT, "docs", f"{TITLE}_Genspark작업_62장.zip")
    with zipfile.ZipFile(zp, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("README.md", readme)
        rows = [r for r in csv.reader(open(os.path.join(D, "checklist.csv"))) ]
        keep = [rows[0]] + [r for r in rows[1:] if r[0].startswith("d") or "_fail." in r[0]]
        import io; buf = io.StringIO(); csv.writer(buf).writerows(keep); z.writestr("checklist.csv", buf.getvalue())
        used = set()
        for g, att in drills:
            z.write(os.path.join(D, "prompts", g + ".md"), "prompts/" + g + ".md")
            for a in att.split(", "):
                if a.startswith("refs/") and a not in used:
                    used.add(a); z.write(os.path.join(D, a), a)
        for g, att in files:
            z.write(os.path.join(D, "prompts", g + ".md"), "prompts/" + g + ".md")
            for a in att:
                if "refs/" + a not in used:
                    used.add("refs/" + a); z.write(os.path.join(D, "refs", a), "refs/" + a)
    print("genspark62", len(keep) - 1, "images,", len(drills) + len(files), "conversations")

if __name__ == "__main__":
    write()
    write_genspark62()
