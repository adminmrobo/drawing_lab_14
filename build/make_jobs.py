# -*- coding: utf-8 -*-
"""GPT 이미지 API 작업(92장)과 로컬 Qwen 작업(62장)의 jobs.jsonl을 만든다. python3 build/make_jobs.py
원본 프롬프트는 make_requests.py(PROMPTS)다. 나누는 기준: 표지·본문·고친 그림·직접 만들기 A/B = GPT, 연습 과제·실패 그림 = 로컬."""
import os, json, sys
sys.path.insert(0, os.path.dirname(__file__))
from make_requests import PROMPTS, WHO_OF, REFS
from content_make import MAKE_SPEC
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUTD = os.path.join(ROOT, "docs", "jobs")
BASE = ("All characters are adults (Haru, Sia and Moa are women in their twenties; the Professor is an adult man in his thirties), adult proportions of about 7 heads tall unless a chibi deformation of an adult character is requested, with adult cues (horizontally longer eyes, a defined nose).\n"
        "No nudity, no underwear, no see-through clothing, no emphasis on or size comparison of specific body parts.\n"
        "No school uniforms or school clothing.\n"
        "Not resembling any real person or famous character; no text, letters, numbers or logos in the image.")
B_EX = {k: sp[6][0][1] for k, *_ in [(s[0], s) for s in MAKE_SPEC] for sp in [_[0]] if k.endswith("b")}
def engine(k):
    return "qwen-local" if k.startswith("d") or k.endswith("_fail") else "gpt"
def size(pr):
    return "1024x1536" if "vertical 2:3" in pr else "1536x1024"
def refs(k, local):
    chars = WHO_OF[k]
    out = []
    for c in chars:
        rs = REFS[c]
        if local or len(chars) > 3:
            rs = rs[:1]
        out += ["refs/" + r for r in rs]
    if PROMPTS[k][5] == "pixel":
        out.append("refs/pixel_style_ref_prev_cover.png")
    return out[:10]
jobs = {"gpt": [], "qwen-local": []}
for k, (fn, page, part, alt, pr, st) in PROMPTS.items():
    e = engine(k)
    r = refs(k, e == "qwen-local")
    prompt = pr + "\n" + BASE
    if e == "gpt" and k.startswith("m") and k.endswith("b"):
        a = k[:-1] + "a"
        r = ["out:" + a] + r
        prompt = PROMPTS[a][4] + f"\nSame image. Change only: {B_EX[k]}. Keep the same framing.\n" + BASE
    jobs[e].append(dict(key=k, engine=e, size=size(pr), refs=r, prompt=prompt, page=page, part=part, alt=alt))
os.makedirs(OUTD, exist_ok=True)
for e, js in jobs.items():
    with open(os.path.join(OUTD, f"jobs_{'gpt' if e == 'gpt' else 'local'}.jsonl"), "w") as fh:
        for j in js:
            fh.write(json.dumps(j, ensure_ascii=False) + "\n")
    print(e, len(js))
