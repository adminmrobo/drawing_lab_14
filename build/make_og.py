# -*- coding: utf-8 -*-
"""구조 먼저 그리기 연구실 14 · 몸 부품 편 — 공유 미리보기(og) 그림을 만든다. 표지 그림(assets/img/cover_*.webp)이 들어오면 그것을 잘라 쓰고, 없으면 글자+캐릭터로 만든다."""
import os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
F = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"
ITEMS = [("og_index", "cover_index", "구조 먼저 그리기 연구실 14 · 몸 부품 편", "손과 발에서 포즈와 렌즈까지", ["fruitfly", "haru", "moa", "sia", "doctor"]),
 ("og_01", "cover_01", "1부 손", "미톤·관절·주먹·쥐기", ["doctor", "haru", "fruitfly"]),
 ("og_02", "cover_02", "2부 발과 신발", "두 선·복사뼈·상자·땅", ["moa", "fruitfly", "jupanbot"]),
 ("og_03", "cover_03", "3부 팔과 다리", "마디·뼈·근육·몸통", ["doctor", "haru", "jupanbot"]),
 ("og_04", "cover_04", "4부 비율과 꼬마", "등신·남녀·꼬마", ["sia", "fruitfly", "jupanbot"]),
 ("og_05", "cover_05", "5부 밑그림과 관절 범위", "진단표·네 밑그림·팔·다리", ["haru", "fruitfly", "jupanbot"]),
 ("og_06", "cover_06", "6부 포즈", "S자·콘트라포스토·앉기", ["sia", "moa", "jupanbot"]),
 ("og_07", "cover_07", "7부 렌즈와 구도", "초점거리·화각·삼분할", ["moa", "fruitfly", "jupanbot"]),
 ("og_08", "cover_08", "8부 옷 주름과 소품", "늘어짐·당김·프릴·안경", ["moa", "sia", "doctor"]),
 ("og_09", "cover_09", "9부 몸 문장과 AI", "여섯 조각·손 문장·포즈 시트", ["haru", "sia", "moa", "doctor"]),
 ("og_10", "cover_10", "10부 실패 사례 실험실", "진단 순서·실패 8종", ["jupanbot", "fruitfly", "doctor"]),
 ("og_11", "cover_11", "11부 실전 연습장", "비율 조립대·포즈 감별대·공방·진단", ["moa", "doctor", "fruitfly"])]
os.makedirs(os.path.join(ROOT, "assets", "og"), exist_ok=True)
for key, cover, t1, t2, cast in ITEMS:
    cp = os.path.join(ROOT, "assets", "img", cover + ".webp")
    if os.path.exists(cp):
        im = Image.open(cp).convert("RGB"); w, h = im.size; nh = int(w * 630 / 1200)
        im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh)).resize((1200, 630))
    else:
        im = Image.new("RGB", (1200, 630), "#ffffff"); d = ImageDraw.Draw(im)
        for x in range(0, 1200, 40):
            for y in range(0, 630, 40):
                if (x // 40 + y // 40) % 2 == 0: d.rectangle([x, y, x + 39, y + 39], fill="#f3f6fa")
        d.rectangle([0, 0, 1200, 8], fill="#0f8f84")
        d.text((60, 70), t1, font=ImageFont.truetype(F, 58), fill="#16212b")
        d.text((60, 160), t2, font=ImageFont.truetype(F, 36), fill="#0f8f84")
        d.text((60, 560), "안상선 · ahnboat lab", font=ImageFont.truetype(F, 24), fill="#5b6874")
        for i, c in enumerate(cast):
            f = Image.open(os.path.join(ROOT, "assets", "chars", f"{c}_e01.webp")).convert("RGBA").resize((220, 220), Image.NEAREST)
            im.paste(f, (1200 - 60 - 230 * (len(cast) - i), 330), f)
    im.save(os.path.join(ROOT, "assets", "og", key + ".jpg"), quality=82)
print("og done")
