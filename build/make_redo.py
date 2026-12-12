# -*- coding: utf-8 -*-
"""1차 결과 검수 뒤 다시 만들 그림(2026-12-12): 직접 만들기 B 14장(새 대화, B 문장 전체) + 본문 6장(더 세게 쓴 프롬프트). Genspark용."""
import os, sys, zipfile
sys.path.insert(0, os.path.dirname(__file__))
from make_requests import PROMPTS, WHO_OF, REFS, ANI, END
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BS = ["m1_1b", "m1_2b", "m2_1b", "m2_2b", "m3_1b", "m3_2b", "m4_1b", "m5_1b", "m6_1b", "m7_1b", "m7_2b", "m8_1b", "m8_2b", "m9_1b"]
H = "Haru (adult lab assistant in her twenties, long pink hair, EXACTLY TWO round hair buns on top, EXACTLY ONE thick navy streak down the CENTER of the bangs, blue eyes), lavender hoodie, open white lab coat"
S_ = "Sia (adult intern in her twenties, long straight jet-black hair, no headdress, gray eyes), charcoal-black maid dress with long white frilled apron"
M_ = "Moa (adult intern in her twenties, ash-beige wavy hair, white frilled headband, ONE white ribbon over her LEFT ear = viewer's right), camel cardigan, white apron"
def P(head, layout, body):
    return f"{head}\n{ANI}\n{layout}\n{body}\nPlain off-white studio background, soft even front light.\n{END}"
STEP = {
 "s1_2_joint": ("haru", P("Illustration, wide 16:9.", "Layout: two LARGE CLOSE-UP panels of ONLY the hand (the hand fills each panel; no full body, only the wrist and sleeve edge visible).",
   f"Character hand: {H}.\nLeft panel: the back of an open right hand, fingers spread slightly; the middle finger is clearly the longest so the fingertips form a gentle mountain shape; three thin pale-pink curved guide lines drawn across the knuckles (base, middle and end joints), each line an arch.\nRight panel: side view of the index finger bent at all three joints; three short pale-pink lines along the inner creases point toward one shared spot inside the palm.")),
 "s1_3_fist": ("haru", P("Illustration, wide 16:9.", "Layout: three LARGE CLOSE-UP panels of ONLY the right fist and wrist, same angle, the fist fills each panel.",
   f"Character hand: {H}.\nPanel 1 (stiff, failure example): fist with all four knuckles in a perfectly straight row like a toy hand, thumb pointing straight up.\nPanel 2 (soft): relaxed loose fist, knuckles forming a curve, thumb resting OUTSIDE along the side of the index finger, the little fingertip visible.\nPanel 3 (firm): tight fist, knuckles in a staggered curve, thumb WRAPPED OVER the index and middle fingers.\nMake the three thumbs clearly different.")),
 "s2_1_foot": ("moa", P("Illustration, wide 16:9.", "Layout: two LARGE CLOSE-UP panels of ONLY the bare right foot and ankle seen from the inner side, from mid-shin down; the foot fills each panel.",
   f"Character: {M_}, barefoot on a soft rug (only her lower leg and foot visible).\nLeft panel (failure example): the foot drawn completely flat like a paper cutout, no arch under the foot, flat top line, toes as five separate sticks.\nRight panel: clear ankle arch, a high rounded instep line, a visible arch under the foot, toes grouped with the big toe separated.\nMake the difference in the top line and arch obvious.")),
 "s2_2_ankle": ("moa", P("Illustration, wide 16:9.", "Layout: two LARGE CLOSE-UP panels of ONLY the right ankle and foot seen exactly from the front, from mid-shin down.",
   f"Character: {M_}, white socks rolled down, barefoot-looking ankle (only the lower leg visible).\nLeft panel (failure example): the two ankle bumps at exactly the same height, the ankle looks like a straight pillar.\nRight panel: the INNER ankle bump (big-toe side) clearly HIGHER than the OUTER ankle bump (little-toe side); a thin pale-pink line connects the two bumps and slants down toward the outside.")),
 "s4_3_chibi": ("sia", P("Illustration, wide 16:9.", "Layout: three panels side by side, each a FULL-BODY CHIBI figure of the same character, all three drawn as super-deformed chibi.",
   f"Character: {S_}. These are chibi deformations of an ADULT character (her age setting stays in her twenties).\nPanel 1: chibi exactly 2 heads tall (head as big as the whole body below it).\nPanel 2: chibi exactly 3 heads tall.\nPanel 3: chibi exactly 4 heads tall, posing with one hand raised.\nAll three keep the same black maid dress, white apron and jet-black hair. Do NOT draw any normal-proportion figure.")),
 "s4_4_chibiface": ("sia", P("Illustration, wide 16:9.", "Layout: three panels side by side, each a LARGE CHIBI HEAD (super-deformed, very round head) with a tiny body below.",
   f"Character: {S_}. Chibi deformation of an ADULT character.\nPanel 1: eyes and mouth placed at the middle of the round head.\nPanel 2: eyes and mouth placed LOW on the head, close together, a big forehead above (round, soft look).\nPanel 3 (failure example): eyes placed HIGH and the small mouth FAR below near the chin, making the chibi face look long.\nDo NOT draw normal-proportion faces.")),
}
D = os.path.join(ROOT, "docs", "redo_1")
os.makedirs(D, exist_ok=True)
lines = ["# 다시 만들기 1차 — 20장 (Genspark, 2026-12-12)\n",
 "1차 결과 검수에서 (1) 직접 만들기 B가 A를 그대로 따라 그려 차이가 안 보인 14장, (2) 요청과 다르게 나온 본문 6장을 다시 만듭니다.\n",
 "- **B 14장**: 그림마다 **새 대화**를 열고, 적힌 참고 그림만 첨부합니다. A 그림은 첨부하지 않습니다. 프롬프트 전체를 붙여 넣습니다.\n",
 "- **본문 6장**: 손·발 확대와 꼬마 그림입니다. 한 대화에서 차례로 만들어도 됩니다. 꼬마 두 장은 보통 비율로 나오면 새 대화에서 한 번 더 시도해 주세요.\n",
 "- 받은 그림은 이름 그대로(PNG 또는 WebP) 보내 주세요.\n"]
refs_used = set()
for k in BS + list(STEP):
    who = STEP[k][0] if k in STEP else WHO_OF[k][0]
    att = REFS[who]
    refs_used.update(att)
    pr = STEP[k][1] if k in STEP else PROMPTS[k][4]
    lines.append(f"\n## {k}.png {'(본문, 더 세게)' if k in STEP else '(직접 만들기 B, 새 대화)'}\n- 첨부: " + ", ".join("refs/" + a for a in att) + f"\n- 그림 설명: {PROMPTS[k][3]}\n\n```\n{pr}\n```\n")
open(os.path.join(D, "README.md"), "w").write("".join(lines))
zp = os.path.join(ROOT, "docs", "구조먼저그리기연구실_14_몸부품편_다시만들기1차_20장.zip")
with zipfile.ZipFile(zp, "w", zipfile.ZIP_DEFLATED) as z:
    z.write(os.path.join(D, "README.md"), "README.md")
    for a in sorted(refs_used):
        z.write(os.path.join(ROOT, "assets", "refs", a), "refs/" + a)
# 본문 6장의 새 프롬프트를 원본(PROMPTS)에도 남겨, 페이지와 꾸러미가 같은 문장을 쓰게 한다
import json
json.dump({k: v[1] for k, v in STEP.items()}, open(os.path.join(ROOT, "build", "redo_prompts.json"), "w"), ensure_ascii=False, indent=1)
print("redo", len(BS) + len(STEP))
