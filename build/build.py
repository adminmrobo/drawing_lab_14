# -*- coding: utf-8 -*-
"""구조 먼저 그리기 연구실 14 · 몸 부품 편 — 페이지 빌드.
python3 build/build.py 로 index.html, 01~10 페이지, practice/index.html, practice/sheet.html 을 다시 만든다.
그림 파일(assets/img/{키}.webp)이 있으면 넣고, 없으면 '그림 준비 중' 자리만 둔다."""
import json, os, html, sys
sys.path.insert(0, os.path.dirname(__file__))
from content_a import P1, P2, P3
from content_b import P4, P5, P6
from content_c import P7, P8, P9, P10
from content_make import MAKE
from content_drill import DRILL
from make_requests import PROMPTS, CONV_OF, ATTACH_OF
from img_notes import ALT, DRILL_RES, MAKE_RES

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VER = "v1.0"
DATE = "2026-12-12"
SITE = "https://adminmrobo.github.io/drawing_lab_14/"
DETAIL_SITE = "https://adminmrobo.github.io/drawing_lab_04/"
TEACH_SITE = "https://adminmrobo.github.io/drawing_lab_12/"
CLOTH_SITE = "https://adminmrobo.github.io/structure_first_drawing_lab_01/"
FIRST_SITE = "https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/"
REPO = "https://github.com/adminmrobo/drawing_lab_14"
AUTHOR_URL = "https://adminmrobo.github.io/who_am_i/who_am_i.html"
CHARREPO = "https://github.com/adminmrobo/fruitfly-lab-expressions"
SERIES = "구조 먼저 그리기 연구실 14 · 몸 부품 편"
E = html.escape
PARTS = [P1, P2, P3, P4, P5, P6, P7, P8, P9, P10]

from meta14 import CH, COLOR, ABBR, K, KG_EDGES, REFS, FLOW
KG = K
FOOT_LINKS = [("index.html", "목차")] + [(P["file"], f"{P['no']}부") for P in PARTS] + [("practice/index.html", "11부 실전 연습장"), ("practice/sheet.html", "빈 부품 시트 12장")]

def footer(pre=""):
    links = " · ".join(f'<a href="{pre}{h}">{E(t)}</a>' for h, t in FOOT_LINKS) + f' · <a href="{REPO}">저장소</a>'
    refs = "".join(f"<tr><td>[{i+1}]</td><td>{E(r['author'])} ({r['year']}). {E(r['title'])}</td><td>{E(r['note'])}</td></tr>" for i, r in enumerate(REFS))
    return f"""<footer><div class="wrap">
<h3>출처·참고</h3>
<div class="tbl"><table><thead><tr><th>#</th><th>자료</th><th>어디에 썼나</th></tr></thead><tbody>{refs}</tbody></table></div>
<h3>예시값·설명용 숫자</h3>
<p>손가락 ÷ 손바닥의 자연스러운 범위(0.85~1.05)와 엄지 마디(2 : 1 : 1), 접지율의 무게(0.04·0.2), 근육 덩어리 식(0.8·0.1), 남녀 실루엣 경계(1.1·1.4), 꼬마의 포즈 점수, 밑그림 진단 점수와 앞뒤가 읽히는 정도, 어깨 들림(0.25머리), 다리의 무릎·상체 식(70°·100°, 1.2·0.6), 렌즈 모형의 거리(35mm에서 1.2m)와 머리 길이(0.23m), 약동감·부드러움 점수, 손이 맞을 확률 식, 한 장 맞을 확률(0.5~0.99), 성인으로 읽힘 점수, 평가단 점수는 모두 원리를 보이기 위한 예시값입니다. 실제 사람의 몸·작품·도구마다 다릅니다.</p>
<p>등장인물은 모두 성인 연구원입니다(하루·시아·모아는 20대, 박사는 성인 남성). 캐릭터의 나이는 겉모습이 아니라 설정으로 정하며, 꼬마(데포르메)는 성인 캐릭터를 줄인 디자인입니다. 그림의 수위는 이 프로젝트의 공통 수위 기준(19세 성인물 미만)을 따르고, 설정 나이를 바꾸는 장면(주판봇의 타임머신)에서 그 나이로 설정된 캐릭터에게는 일상복과 일상의 포즈만 씁니다. 다른 작품의 캐릭터를 닮은 그림은 만들지 않습니다.</p>
<p>캐릭터 이름·설정·그림은 저작권자 안상선의 허락 없이 사용할 수 없습니다. 캐릭터 그림: <a href="{CHARREPO}">fruitfly-lab-expressions</a>.</p>
<p>글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p>
<p>{links}</p>
</div></footer>
<script src="{pre}assets/panels.js"></script>
</body></html>
"""

def face(k, e="e13", pre="", cls=""):
    n = CH[k][0]
    return f'<img src="{pre}assets/chars/{k}_{e}.webp" alt="{E(n)}" width="96" height="96" loading="lazy"{(" class=%s" % cls) if cls else ""}>'

def has_img(key):
    return os.path.exists(os.path.join(ROOT, "assets", "img", key + ".webp"))

def art(key, alt, ar="16/9", cap=None, pre="", cls=""):
    if key in ALT:
        if cap == alt:
            cap = ALT[key]
        alt = ALT[key]
    cap_html = f"<figcaption>{E(cap)}</figcaption>" if cap else ""
    if has_img(key):
        return f'<figure class="art {cls}" data-img="{key}"><img src="{pre}assets/img/{key}.webp" alt="{E(alt)}" loading="lazy" decoding="async">{cap_html}</figure>'
    return (f'<figure class="art {cls}" data-img="{key}"><div class="ph-art" style="--ar:{ar}" role="img" aria-label="{E(alt)}">'
            f'<b>그림 준비 중 · {key}</b><span>{E(alt)}</span></div>{cap_html}</figure>')

def head(title, desc, og, path, pre=""):
    return f"""<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<meta property="og:type" content="article"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}">
<meta property="og:image" content="{SITE}assets/og/{og}"><meta property="og:url" content="{SITE}{path}"><meta name="twitter:card" content="summary_large_image">
<meta name="author" content="안상선">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{pre}assets/lab.css">
</head>
<body data-root="{pre}">
<div id="prog"></div>
"""

def nav(links, pre=""):
    a = "".join(f'<a href="{h}">{E(t)}</a>' for h, t in links)
    return f'<nav class="top"><div class="row"><a class="logo" href="{pre}index.html">구조 먼저 그리기 <i>· 몸 부품 편</i></a><div class="links">{a}</div></div></nav>\n'

def cover(key, cap, cast, pre=""):
    if has_img(key):
        return f'<div class="cover"><div class="frame" data-img="{key}"><img class="art" src="{pre}assets/img/{key}.webp" alt="{E(cap)}" width="1600" height="900" fetchpriority="high" decoding="async"></div></div>\n'
    # 그림이 오기 전 픽셀 대체 표지: 네모 격자 + 픽셀 얼굴 표정 카드 + 픽셀 캐릭터
    cells = []
    for x in range(0, 1600, 40):
        for y in range(0, 900, 40):
            if (x // 40 + y // 40) % 2 == 0:
                cells.append(f'<rect x="{x}" y="{y}" width="40" height="40" fill="#f3f6fa"/>')
    px = []
    MOUTH = [(-1, 1), (0, 0), (1, -1), (1, 1), (-1, -1), (0, 1)]
    for i in range(6):
        fx, fy = 880 + (i % 3) * 210, 140 + (i // 3) * 270
        px.append(f'<rect x="{fx}" y="{fy}" width="180" height="200" fill="#ffffff" stroke="#1e2f6e" stroke-width="8"/>')
        px.append(f'<rect x="{fx+40}" y="{fy+70}" width="20" height="20" fill="#1e2f6e"/><rect x="{fx+120}" y="{fy+70}" width="20" height="20" fill="#1e2f6e"/>')
        b, m = MOUTH[i]
        px.append(f'<rect x="{fx+30}" y="{fy+40 - b*8}" width="40" height="10" fill="#3d4250"/><rect x="{fx+110}" y="{fy+40 - b*8}" width="40" height="10" fill="#3d4250"/>')
        px.append(f'<rect x="{fx+60}" y="{fy+140}" width="60" height="10" fill="#8a3442"/><rect x="{fx+50}" y="{fy+140 - m*10}" width="10" height="10" fill="#8a3442"/><rect x="{fx+120}" y="{fy+140 - m*10}" width="10" height="10" fill="#8a3442"/>')
        if i in (0, 3):
            px.append(f'<rect x="{fx+20}" y="{fy+105}" width="30" height="12" fill="#f28c9b"/><rect x="{fx+130}" y="{fy+105}" width="30" height="12" fill="#f28c9b"/>')
    imgs = "".join(face(k, e, pre) for k, e in cast)
    return f"""<div class="cover"><div class="frame" data-img="{key}"><svg class="grid" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" shape-rendering="crispEdges">{''.join(cells)}{''.join(px)}</svg>
<span class="cap">{E(cap)}</span><span class="badge">표지 그림 준비 중 · {key}</span><div class="cast" style="image-rendering:pixelated">{imgs}</div></div></div>
"""

def three(a, b, c, abbr):
    dl = "".join(f"<dt>{E(x)}</dt><dd>{E(y)}</dd>" for x, y in abbr)
    return f"""<div class="three"><h2>처음 오신 분께 — 세 줄 요약</h2><ul>
<li><b>무엇을</b>: {E(a)}</li><li><b>왜 알아야 하나</b>: {E(b)}</li><li><b>어디에 쓰나</b>: {E(c)}</li></ul>
<p>그림 실력·코드·수식을 몰라도 됩니다. 실험을 눌러 보며 따라오세요.</p>
<details class="abbr"><summary>낱말·약어 풀이 (펼치기)</summary><dl>{dl}</dl></details></div>\n"""

def talk(lines, pre=""):
    out = []
    for k, e, t in lines:
        side = " r" if k in ("moa", "sia", "haru") else ""
        out.append(f'<div class="line{side}">{face(k, e, pre)}<div class="bub"><b style="color:var(--c-{COLOR[k]})">{E(CH[k][0])}</b>{E(t)}</div></div>')
    return '<div class="talk">' + "".join(out) + "</div>"

def quiz(q, opts, ans, ok, no):
    b = "".join(f'<button type="button">{E(o)}</button>' for o in opts)
    return f'<div class="quiz" data-ans="{ans}"><div class="qq">확인 퀴즈 — {E(q)}</div><div class="opts">{b}</div><div class="fb" aria-live="polite"></div><span class="qok" hidden>{E(ok)}</span><span class="qno" hidden>{E(no)}</span></div>'

def panel(no, i, p):
    dp = f'data-panel="gen" data-spec="{E(json.dumps(p["spec"], ensure_ascii=False))}"' if p.get("spec") else f'data-panel="{p["key"]}"'
    return (f'<div class="panel"><div class="ph"><b>실험 {no}-{i}</b><small>{E(p["note"])}</small></div>'
            f'<div id="pp-{p["key"]}" {dp}></div><div class="ctrl">{p["ctrl"]}</div><div class="readout" aria-live="polite"></div></div>')

def mathbox(m):
    tries = "".join(f"<div>{E(t)}</div>" for t in m["tries"])
    pcs = "".join(f"<tr><td class='m'>{E(a)}</td><td>{E(b)}</td></tr>" for a, b in m["pieces"])
    return f"""<div class="box mathbox"><h4>수식이 어려운 조수가 대신 묻습니다</h4>
<div class="q">{face('haru','e04')}<div><b>조수</b> {E(m['ask'])}</div></div>
<div class="easy"><b>말로 하면</b> — {E(m['words'])}</div>
<div class="try"><b>숫자로 한 번 해 보기</b>{tries}</div>
<p><b>학교 수학으로 보면</b> — {E(m['school'])}</p>
<div class="fx">{E(m['formula'])}</div>
<table><thead><tr><th>식 조각</th><th>뜻</th></tr></thead><tbody>{pcs}</tbody></table>
<div class="q">{face('haru','e16')}<div><b>조수</b> {E(m['comment'])}</div></div></div>"""

def step(P, i, s):
    no = P["no"]
    labels = ["무엇이 문제인가", "그냥 하면 막히는 곳", "이렇게 푼다"]
    why = "".join(f"<li><b>{labels[k]}</b> — {E(x)}</li>" for k, x in enumerate(s["why"]))
    whybox = f'<div class="box why"><h4>왜 이렇게 하나</h4><ol>{why}</ol><div class="easy"><b>쉽게 말하면</b> — {E(s["easy"])}</div></div>'
    calm = talk([("doctor", "e08", "여기서 한 번 멈춰도 괜찮아요. 식이 낯설면 건너뛰고 아래 실험부터 눌러 보세요. 숫자는 실험이 대신 계산해 줍니다.")])
    duo = f'<div class="duo">{whybox}{mathbox(s["math"])}</div>{calm}' if s.get("math") else f'<div style="margin:16px 0">{whybox}</div>'
    solve = "".join(f"<p>{E(x)}</p>" for x in s["solve"])
    img = art(s["img"][0], s["img"][1], s["img"][2], s["img"][1], cls="tall" if s["img"][2] == "2/3" else "") if s.get("img") else ""
    q = s["quiz"]
    return f"""<section class="room" id="{s['id']}"><div class="wrap">
<div class="roomno">{no}부 · {i}단계</div>
<h2>{E(s['title'])}</h2><p class="muted">{E(s['sub'])}</p>
<div class="tags"><span class="tag how">{E(s['how'])}</span><span class="tag day">{E(s['day'])}</span></div>
{duo}
<div class="pair"><div class="box"><h4>일상으로 치면</h4><p>{E(s['daily'])}</p></div><div class="box ml"><h4>그림·애니메이션 현장에서는</h4><p>{E(s['field'])}</p></div></div>
{talk(s['talk'])}
{panel(no, i, s['panel'])}
<div class="solve"><h4>풀이</h4>{solve}</div>
{img}
<div class="solve"><h4>AI 결과, 그대로 써도 될까?</h4><p>{E(s['ai'][0])}</p><details class="code"><summary>답 보기</summary><p>{E(s['ai'][1])}</p></details></div>
<div class="limit"><b>주의할 점</b> — {E(s['limit'])}</div>
{quiz(q[0], q[1], q[2], q[3], q[4])}
</div></section>
"""

def judge(J):
    rows = ""
    for idx, item in enumerate(J["items"]):
        a, b = J["a"][1][idx], J["b"][1][idx]
        rows += f'<span>{E(item)}</span><span class="bar" title="{J["a"][0]} {a}"><i style="width:{a*10:.0f}%"></i></span><span class="bar" title="{J["b"][0]} {b}"><i style="width:{b*10:.0f}%;background:var(--teal)"></i></span>'
    sa, sb = sum(J["a"][1]), sum(J["b"][1])
    tbl = "".join(f"<tr><td>{E(it)}</td><td>{J['a'][1][k]}</td><td>{J['b'][1][k]}</td></tr>" for k, it in enumerate(J["items"]))
    return f"""<section class="room" id="judge"><div class="wrap"><div class="roomno">평가단 채점</div><h2>{E(J['title'])}</h2>
{talk(J['setup'])}
<div class="judge"><h4>평가단 X1·X2·X3 채점</h4>
<div class="score"><span></span><b>{E(J['a'][0])}</b><b>{E(J['b'][0])}</b>{rows}</div>
<div class="tbl" style="margin-top:10px"><table><thead><tr><th>항목</th><th>{E(J['a'][0])}</th><th>{E(J['b'][0])}</th></tr></thead><tbody>{tbl}<tr><th>합계</th><th>{sa}</th><th>{sb}</th></tr></tbody></table></div>
{talk(J['comments'])}</div>
{talk(J['result'])}
<p class="hint">점수는 이야기 속 예시입니다. 실제 그림을 평가한 값이 아닙니다.</p>
</div></section>
"""

def summary(P):
    rows = "".join(f"<tr><td>{E(a)}</td><td>{E(b)}</td><td>{E(c)}</td></tr>" for a, b, c in P["summary"])
    return f"""<section id="sum"><div class="wrap"><h2>{P['no']}부 정리</h2>
<div class="tbl"><table><thead><tr><th>주제</th><th>한 줄</th><th>작업에서는</th></tr></thead><tbody>{rows}</tbody></table></div></div></section>
"""

def outro(P):
    return f"""<section id="outro"><div class="wrap"><h2>다음으로</h2>{talk(P['outro'])}
<div class="next"><a href="{P['prev'][0]}">{E(P['prev'][1])}</a><a href="{P['next'][0]}">{E(P['next'][1])}</a></div></div></section>
"""

def failcard(f):
    note = f'<p class="hint">{E(f["note"])}</p>' if f.get("note") else ""
    fixed = f'<div class="pair" style="margin-top:10px"><div>{art(f["key"], f["alt"], f["ar"], "실패 그림")}</div><div>{art(f["fix_key"], f["fix_alt"], f["ar"], "고친 그림 — 고치는 조각을 넣어 다시 만든 결과")}</div></div>'
    return f"""<div class="failcard" id="{f['key'].split('_')[0]}"><h3>{E(f['title'])}</h3>
<p><span class="chip">요청</span>{E(f['asked'])}</p>
{fixed}
<p><span class="chip">증상</span>{E(f['symptom'])}</p>
{quiz(f['q'], f['opts'], f['ans'], f['ok'], f['no'])}
<p><span class="chip">연결된 원리</span><a href="{f['link'][0]}">{E(f['link'][1])}</a></p>
<div class="promptbox"><b>고치는 프롬프트 조각</b><pre>{E(f['fix'])}</pre><button type="button" class="btn copy">복사하기</button></div>{note}</div>"""

# ---------------- 지식 색인
def kg_block(page, pages):
    nodes = [dict(id="lab:" + i, type=t, label=dict(ko=ko, en=en), page=p, anchor=a, definition=dict(ko=d), source="lab:work/structure_first_drawing_14")
             for i, t, ko, en, p, a, d in KG if p in pages]
    ids = {n["id"] for n in nodes}
    edges = [dict(s="lab:" + s, p=p, o="lab:" + o) for s, p, o in KG_EDGES if "lab:" + s in ids and "lab:" + o in ids]
    raw = dict(version="1.3", page=page, series=SERIES, nodes=nodes, edges=edges)
    ld = {"@context": {"@vocab": "urn:lab:", "skos": "http://www.w3.org/2004/02/skos/core#", "schema": "https://schema.org/"},
          "@graph": [{"@id": "urn:" + n["id"], "@type": n["type"], "skos:prefLabel": [{"@value": n["label"]["ko"], "@language": "ko"}, {"@value": n["label"]["en"], "@language": "en"}],
                      "skos:definition": n["definition"]["ko"], "schema:url": SITE + n["page"] + n["anchor"]} for n in nodes]}
    meta = dict(title=page, series=SERIES, creator=[dict(name="안상선", role="author", affiliation="(주)M-Robo")], date=DATE, version=VER, license="캐릭터·그림 무단 사용 금지")
    J = lambda o: json.dumps(o, ensure_ascii=False).replace("</", "<\\/")
    return f"""<section id="kg"><div class="wrap"><h2>지식 색인 — 이 페이지의 낱말 찾기</h2>
<p class="muted">이 페이지에 나온 개념·방법·비유·쓰임을 모았습니다. 검색하고, "설명 보러 가기"로 본문에 돌아갑니다.</p><div id="kg-mount"></div></div></section>
<section id="export"><div class="wrap"><h2>온톨로지·서지 꾸러미 내려받기</h2>
<p class="muted">지식 색인을 출처와 함께 파일로 내려받습니다. 서지 관리는 BibTeX·RIS, 온톨로지 편집은 Turtle, 그래프 도구는 CSV, 여러 페이지 합치기는 kg.json입니다.</p><div id="export-mount"></div></div></section>
<script type="application/json" id="kg-raw">{J(raw)}</script>
<script type="application/ld+json" id="kg-ld">{J(ld)}</script>
<script type="application/json" id="refs-csl">{J(REFS)}</script>
<script type="application/json" id="page-meta">{J(meta)}</script>
"""

REFS_DL = ["haru_anime_base.png", "sia_anime_base.png", "moa_anime_base.png", "haru_sheet.png", "sia_sheet.png", "moa_sheet.png", "doctor_sheet.png", "fruitfly_sprites_6.png", "jupanbot_ref_genspark_v0.png", "pixel_style_ref_prev_cover.png"]
def resbox(t):
    return f'<p style="background:#fff7ec;border-left:4px solid var(--orange);padding:8px 12px;border-radius:6px">{E(t)}</p>' if t else ""

def make_section(P):
    tasks = MAKE.get(P["no"])
    if not tasks:
        return ""
    refs = " · ".join(f'<a href="assets/refs/{f}" download>{f.replace(".png", "")}</a>' for f in REFS_DL)
    out = f"""<section class="room" id="make"><div class="wrap"><div class="roomno">{P['no']}부 · 직접 만들기</div><h2>프롬프트로 직접 만들어 보기</h2>
<div class="box"><p>이 부에서 배운 원리를 그림 생성 AI(Genspark 등)로 직접 확인합니다. 실습은 두 가지입니다. <b>A</b>는 이 페이지 그림을 만드는 프롬프트(그림이 들어오면 그 그림을 만든 문장 그대로), <b>B</b>는 원리를 하나 빼거나 바꾼 비교용 문장입니다.</p>
<ol style="margin:6px 0 0;padding-left:20px"><li>새 대화를 열고 아래 '첨부'에 적힌 참고 그림을 올립니다.</li><li>A를 붙여 넣어 만들고, 확인표로 결과를 점검합니다.</li><li>B는 <b>새 대화</b>에서 같은 참고 그림을 첨부하고 B 문장 전체를 넣어 만듭니다(같은 대화에 한 줄만 이어 붙이면 앞 그림을 따라 그려 차이가 약해지기 쉽습니다). A 결과와 나란히 비교합니다.</li><li>결과는 매번 다릅니다. 확인표가 맞으면 성공입니다.</li></ol>
<p class="hint" style="margin-top:8px">참고 그림 내려받기: {refs}</p></div>"""
    for i, t in enumerate(tasks, 1):
        A = PROMPTS[t["key"]][4]
        att = ATTACH_OF[CONV_OF[t["key"]]]
        ar = "16/9" if "16:9" in A.split("\n")[0] else "2/3"
        alt = PROMPTS[t["key"]][3]
        B = PROMPTS[t["b_key"]][4]
        balt = PROMPTS[t["b_key"]][3]
        chk = "".join(f'<li>{E(c)}' + (f' <a href="{l}">원리 보기</a>' if l else "") + "</li>" for c, l in t["check"])
        tip = f'<p class="hint">{E(t["tip"])}</p>' if t.get("tip") else ""
        out += f"""<div class="failcard" id="make{i}"><h3>실습 {i} · {E(t['title'])}</h3><p>{E(t['goal'])}</p>
<div class="pair"><div class="promptbox"><b>A — 이 페이지 그림을 만드는 프롬프트</b><p class="hint">첨부: {E(att)}</p><pre>{E(A)}</pre><button type="button" class="btn copy">복사하기</button></div>
<div>{art(t['key'], alt, ar, "A 결과 — Genspark로 만든 그림")}</div></div>
<div class="pair"><div class="promptbox"><b>{E(t['b_title'])}</b><p class="hint">첨부: {E(att)} · 새 대화에서</p><pre>{E(B)}</pre><button type="button" class="btn copy">복사하기</button></div><div>{art(t['b_key'], balt, ar, "B 결과")}</div></div>
<h4>결과에서 확인할 것</h4><ol>{chk}</ol>{resbox(MAKE_RES.get(t['key']))}{tip}</div>"""
    if not any(t['key'] in MAKE_RES for t in tasks):
        out += resbox("실제 결과: 아직 그림을 받지 않았습니다. A·B 그림이 들어오면 실습마다 나란히 놓고 실제로 무엇이 달라졌는지(또는 달라지지 않았는지) 적습니다.")
    return out + "</div></section>"

def drill_section(P):
    ds = DRILL.get(P["no"])
    if not ds:
        return ""
    out = f"""<section class="room" id="drill"><div class="wrap"><div class="roomno">{P['no']}부 · 연습 과제</div><h2>프롬프트 연습 과제</h2>
<div class="box"><p>이 부의 원리를 내 손으로 프롬프트에 옮겨 보는 과제 세 개입니다. 과제마다 <b>목표 → 순서 → 넣을 프롬프트 → 확인할 것 → 예상 결과 → 자주 생기는 문제</b> 순서로 적었습니다. 예상 결과 그림 자리에는 아래 프롬프트로 Genspark에서 만든 그림이 들어가며(그림이 오기 전에는 '그림 준비 중' 자리), 요청과 다르게 나온 곳은 '실제 결과'에 그대로 적습니다. 결과는 매번 조금씩 다르니, 그림이 똑같지 않아도 '확인할 것'이 맞으면 성공입니다.</p></div>"""
    for i, d in enumerate(ds, 1):
        steps = "".join(f"<li>{E(x)}</li>" for x in d["steps"])
        prs = ""
        for lab, key in d["prompts"]:
            pr, alt = PROMPTS[key][4], PROMPTS[key][3]
            ar = "16/9" if "16:9" in pr.split("\n")[0] else "2/3"
            prs += f"""<div class="pair"><div class="promptbox"><b>{E(lab)}</b><pre>{E(pr)}</pre><button type="button" class="btn copy">복사하기</button></div><div>{art(key, alt, ar, alt)}</div></div>"""
        chk = "".join(f'<li>{E(c)}' + (f' <a href="{l}">원리 보기</a>' if l else "") + "</li>" for c, l in d["check"])
        tr = "".join(f"<tr><td>{E(a)}</td><td>{E(b)}</td></tr>" for a, b in d["trouble"])
        out += f"""<div class="failcard" id="{d['id']}"><h3>연습 {i} · {E(d['title'])}</h3>
<p><span class="chip">목표</span>{E(d['goal'])}</p><p><span class="chip">왜 이 연습인가</span>{E(d['why'])}</p>
<p class="hint">첨부할 참고 그림: {E(d['attach'])} — 참고 그림은 위 <a href="#make">직접 만들어 보기</a>에서 내려받을 수 있습니다.</p>
<h4>순서</h4><ol>{steps}</ol>
<h4>넣을 프롬프트와 예상 결과</h4>{prs}
<h4>확인할 것</h4><ol>{chk}</ol>
<div class="easy"><b>예상 결과</b> — {E(d['expect'])}</div>{resbox(DRILL_RES.get(f"{P['no']}-{d['id']}"))}
<h4>자주 생기는 문제와 대처</h4><div class="tbl"><table><thead><tr><th>문제</th><th>이렇게 고칩니다</th></tr></thead><tbody>{tr}</tbody></table></div>
<p><span class="chip">더 해 보기</span>{E(d['more'])}</p></div>"""
    return out + "</div></section>"

R6 = lambda name, lab, mn, mx, st, v: f'<label>{lab} <input type="range" name="{name}" min="{mn}" max="{mx}" step="{st}" value="{v}"></label>'
def flow_strip(cur=None, pre=""):
    files = {P["no"]: P["file"] for P in PARTS}
    files[11] = "practice/index.html"
    cells = []
    for n, t, _, _ in FLOW:
        mark = ' style="border-color:var(--orange);background:var(--orange-soft)"' if n == cur else ""
        cells.append(f'<a href="{pre}{files[n]}"{mark}><b>{n}부</b>{E(t)}</a>')
    return '<div class="flowgrid" style="grid-template-columns:repeat(auto-fit,minmax(110px,1fr));margin-top:16px">' + "".join(cells) + "</div>"


def build_part(P):
    t = f"{SERIES} {P['no']}부 — {P['title']}"
    s = head(t, P["desc"], P["og"], P["file"])
    navl = [(f"#{x['id']}", f"{k+1}단계") for k, x in enumerate(P["steps"])]
    if P.get("fails"): navl += [("#fails", "실패 8종")]
    if MAKE.get(P["no"]): navl += [("#make", "직접 만들기")]
    if DRILL.get(P["no"]): navl += [("#drill", "연습 과제")]
    navl += [("#judge", "평가"), ("#sum", "정리"), (P["next"][0], "다음 →")]
    s += nav(navl)
    s += cover(P["cover_key"], P["cover_cap"], P["cover_cast"])
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">{E(P['kicker'])}</span><h1>{E(P['title'])}</h1><p class="lead">{E(P['lead'])}</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section><div class="wrap">{three(*P['three'], ABBR)}</div></section>
<section><div class="wrap"><h2>오늘의 과제</h2>{talk(P['intro'])}{flow_strip(P['no'])}</div></section>
"""
    for k, st in enumerate(P["steps"]):
        s += step(P, k + 1, st)
    if P.get("fails"):
        s += f'<section class="room" id="fails"><div class="wrap"><div class="roomno">{P["no"]}부 · 2단계</div><h2>몸 그림 실패 8종 진단</h2><p class="muted">요청한 몸과 실패한 그림을 나란히 보고, 처음 걸리는 점검 줄을 고른 뒤 연결된 원리와 고치는 문장 조각을 확인합니다. 오른쪽은 고치는 조각을 넣어 다시 만든 그림입니다.</p>'
        s += "".join(failcard(f) for f in P["fails"])
        d = P["drift"]
        s += f'<div class="failcard" id="drift"><h3>{E(d["title"])}</h3>' + "".join(f"<p>{E(x)}</p>" for x in d["body"]) + panel(P["no"], 3, d["panel"]) + '<p><span class="chip">연결된 원리</span><a href="04_ratio.html#s1">4부 1단계 등신</a> · <a href="04_ratio.html#s3">4부 3단계 꼬마</a> · <a href="09_body_ai.html#s1">9부 1단계 여섯 조각</a></p></div></div></section>'
    s += make_section(P)
    s += drill_section(P)
    s += judge(P["judge"]) + summary(P) + outro(P)
    s += kg_block(P["file"].replace(".html", ""), [P["file"]])
    s += footer()
    open(os.path.join(ROOT, P["file"]), "w").write(s)


def build_index():
    t = f"{SERIES} — 손·발·팔다리·비율·포즈·렌즈·옷 주름"
    d = "손을 미톤으로, 발을 두 선과 상자로, 팔다리를 같은 마디와 근육 덩어리로 만들고, 머리 몇 개로 키를 쌓아 꼬마까지 줄인 뒤, 밑그림·포즈·렌즈·구도·옷 주름과 소품을 실험하고, 여섯 조각 문장으로 AI에게 몸을 건네는 방법까지."
    s = head(t, d, "og_index.jpg", "index.html")
    s += nav([("#howto", "읽는 법"), ("#grid", "부품 지도"), ("#parts", "편 목록"), ("#map", "전체 흐름"), ("#cast", "등장인물"), ("#source", "원리와 출처")])
    s += cover("cover_index", "부품 공방 · 손·발·팔다리를 조립해 캐릭터를 완성하는 연구원들", [("fruitfly", "e09"), ("haru", "e15"), ("moa", "e19"), ("sia", "e13"), ("doctor", "e20"), ("jupanbot", "e16")])
    cards = [("haru", "e15", "1관 · 1부 · 모델 하루", "손", "미톤 덩어리, 관절 줄의 산과 아치, 주먹의 엄지, 쥐는 손가락 수."),
             ("moa", "e19", "1관 · 2부 · 모델 모아", "발과 신발", "발의 두 선, 안쪽이 높은 복사뼈, 상자로 잡는 신발, 땅에 닿는 면."),
             ("doctor", "e16", "1관 · 3부 · 모델 박사", "팔과 다리", "같은 길이의 마디, 요골과 척골, 근육 덩어리와 관절, 육각 몸통."),
             ("sia", "e01", "2관 · 4부 · 모델 시아", "비율과 꼬마", "등신과 가운데, 어깨 ÷ 골반, 꼬마 등신(성인 캐릭터 축소), 꼬마 얼굴."),
             ("haru", "e19", "2관 · 5부 · 모델 하루", "밑그림과 관절 범위", "밑그림 진단표, 네 가지 밑그림, 팔을 들면 어깨, 다리의 범위."),
             ("sia", "e15", "2관 · 6부 · 모델 시아·모아", "포즈", "S자 축, 콘트라포스토, 바깥과 안쪽, 앉은 실루엣 도형."),
             ("moa", "e13", "3관 · 7부 · 모델 모아", "렌즈와 구도", "렌즈와 손의 배율, 화각, 삼분할, 도형 구도."),
             ("moa", "e15", "3관 · 8부 · 모델 모아·시아·박사", "옷 주름과 소품", "늘어짐과 당김, 스커트 원뿔과 8자, 프릴, 소품의 원근."),
             ("sia", "e10", "3관 · 9부 · 모델 모두", "몸 문장과 AI", "여섯 조각 문장, 손 문장, 렌즈 낱말, 포즈 시트."),
             ("jupanbot", "e20", "3관 · 10부 · 의도적 실패 8종", "실패 사례 실험실", "요청 → 실패 → 처음 걸린 곳 → 고치는 조각, 어려 보이는 쏠림."),
             ("fruitfly", "e09", "11부 · 마지막 장", "실전 연습장", "비율 조립대·포즈 감별대·몸 문장 공방·진단 데스크, 빈 부품 시트 12장.")]
    files = [P["file"] for P in PARTS] + ["practice/index.html"]
    cardh = "".join(f'<a class="card" href="{files[i]}">{face(k, e)}<span class="n">{E(n)}</span><h3>{E(h)}</h3><p>{E(p)}</p></a>' for i, (k, e, n, h, p) in enumerate(cards))
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">연구실 특별편 · 그리기와 렌더링 · 열네 번째 편</span>
<h1>구조 먼저 그리기 연구실 14<br>몸 부품 편 — 손과 발에서 포즈와 렌즈까지</h1>
<p class="lead">04 디테일 편에서 얼굴의 부품을 배웠다면, 이번에는 <b>몸의 부품</b>입니다. 연구실이 하루 동안 <b>부품 공방</b>이 됩니다. 1관에서는 손·발·팔다리를 <b>덩어리와 마디</b>로 만들고, 2관에서는 머리 몇 개로 키를 쌓아 <b>비율</b>을 맞추고 밑그림과 관절 범위로 <b>포즈</b>를 줍니다. 3관에서는 몸을 <b>렌즈와 구도</b>로 화면에 담고, <b>옷 주름과 소품</b>을 얹고, <b>여섯 조각 문장</b>으로 AI에게 건넵니다.</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section><div class="wrap">{three("손·발·팔다리를 덩어리와 마디로 만들고, 머리 개수로 비율을 맞추고, 밑그림과 관절 범위로 포즈를 준 뒤, 렌즈·구도·옷 주름·소품을 더하고, 여섯 조각 문장으로 AI에게 건네는 방법을 배웁니다.", "몸 그림은 부품이 많아 하나만 어긋나도 전체가 어색합니다. 손가락 길이, 발이 땅에 닿는 면, 어깨와 골반의 기울기처럼 작은 원리를 모르면 왜 이상한지 찾을 수 없습니다.", "캐릭터 설정서와 포즈 시트, 액션·일상 장면의 전신 그림, 굿즈용 꼬마 디자인, AI에게 전신 그림을 요청하는 문장에 씁니다.", ABBR)}</div></section>
<section id="howto"><div class="wrap"><h2>읽는 순서와 시간</h2><div class="box"><ul style="margin:0;padding-left:20px">
<li><b>처음부터 차례로</b>(권장): 부마다 실험을 눌러 보며 25~35분, 전체 6시간 안팎입니다. 1관(1~3부) → 2관(4~6부) → 3관(7~10부) → 11부 실전 연습장.</li>
<li><b>앞 편을 안 봤다면</b>: 바로 읽어도 됩니다. 낱말은 다시 설명합니다. 얼굴의 부품은 <a href="{DETAIL_SITE}">04 디테일 편</a>, 인체 비율의 첫걸음은 <a href="{TEACH_SITE}">12 작화선생 교실</a>, 옷 주름의 깊은 원리는 <a href="{CLOTH_SITE}">01 옷장 편</a>, 빛·확산 모델 기초는 <a href="{FIRST_SITE}">구조 먼저 보는 캐릭터 그리기 연구실</a>에 있습니다.</li>
<li><b>AI 전신 그림이 급하다면</b>: 9부(여섯 조각 문장) → 10부(진단) → 11부, 막히는 곳은 1~8부의 해당 단계로 되짚어 보세요.</li>
<li>1~9부마다 <b>프롬프트로 직접 만들어 보기 2개</b>와 <b>프롬프트 연습 과제 3개</b>가 있습니다. 그림은 Genspark로 만들어 싣습니다(그림이 오기 전에는 '그림 준비 중' 자리로 둡니다).</li>
<li>각 부 끝의 <b>평가단 채점</b>은 이야기 속 예시 점수입니다. 확인 퀴즈와 실전 연습장 미션으로 스스로 점검하세요.</li></ul></div></div></section>
<section id="grid"><div class="wrap"><h2>부품 지도 — 몸의 어디를 어느 부에서 배우나</h2>
<p class="muted">실험 인형의 부품을 누르면 그 부품을 배우는 부가 나옵니다. 9~11부는 모든 부품을 함께 다룹니다.</p>
<div class="panel"><div class="ph"><b>부품 지도</b><small>부품을 눌러 보세요</small></div><div data-panel="p0_map"></div><div class="ctrl"></div><div class="readout" aria-live="polite"></div></div></div></section>
<section id="parts"><div class="wrap"><h2>편 목록</h2>
<p class="muted">모델은 하루(1·5부)·모아(2·7부, 6부 앉기)·박사(3부, 8부 안경)·시아(4·6부, 8부 드레스)·모두(9부), 공방 직원은 주판봇과 초파리, 평가단은 X1·X2·X3, 해설은 박사입니다.</p>
<div class="cards">{cardh}</div></div></section>
<section id="map"><div class="wrap"><h2>전체 흐름 — 1부부터 11부까지 이어지는 순서</h2>{flow_strip()}
<div class="tbl" style="margin-top:16px"><table><thead><tr><th>부</th><th>제목</th><th>이 부를 배우는 까닭</th><th>핵심</th></tr></thead><tbody>
{''.join(f"<tr><td>{n}</td><td>{E(t)}</td><td>{E(a)}</td><td>{E(b)}</td></tr>" for n, t, a, b in FLOW)}</tbody></table></div>
<h3 style="margin-top:22px">한눈에 보는 몸의 수 (예시)</h3>
<div class="tbl"><table><thead><tr><th>부품</th><th>기억할 수</th><th>배우는 곳</th></tr></thead><tbody>
<tr><td>손</td><td>손가락 ÷ 손바닥 0.85~1.05 · 엄지 마디 2 : 1 : 1</td><td><a href="01_hand.html">1부</a></td></tr>
<tr><td>발</td><td>복사뼈는 안쪽이 높다 · 접지율 0.6 아래면 떠 보인다</td><td><a href="02_foot.html">2부</a></td></tr>
<tr><td>팔다리</td><td>위 마디 = 아래 마디 · 덩어리 × (1 + 0.8 × 근육량)</td><td><a href="03_limb.html">3부</a></td></tr>
<tr><td>비율</td><td>가랑이 = 키의 절반 · 어깨 ÷ 골반 1.1 / 1.4</td><td><a href="04_ratio.html">4부</a></td></tr>
<tr><td>관절 범위</td><td>팔 90°를 넘으면 어깨 · 다리 70°를 넘으면 무릎</td><td><a href="05_atari.html">5부</a></td></tr>
<tr><td>렌즈</td><td>화각 = 2 × atan(18 ÷ 초점거리) · 24mm에서 손 2.27배</td><td><a href="07_camera.html">7부</a></td></tr>
<tr><td>AI</td><td>여섯 조각 · 모두 맞을 확률 p^n · 한 장씩이면 n ÷ p</td><td><a href="09_body_ai.html">9부</a></td></tr>
</tbody></table></div></div></section>
<section id="cast"><div class="wrap"><h2>등장인물</h2><div class="cast-grid">{''.join(f'<div class="who">{face(k, "e01" if k in ("haru","sia","moa") else "e13")}<b>{E(CH[k][0])}</b><span>{E(CH[k][1])}</span></div>' for k in ["doctor","haru","sia","moa","jupanbot","fruitfly","x1","x2","x3"])}</div>
<p class="hint" style="margin-top:10px">하루·시아·모아는 20대 성인 연구원, 박사는 성인 남성입니다. 캐릭터의 나이는 겉모습이 아니라 설정으로 정합니다. 꼬마는 성인 캐릭터를 줄인 디자인이고, 이야기에 다른 나이대가 필요하면 주판봇의 타임머신 설정을 씁니다(그 나이로 설정된 캐릭터에게는 일상복과 일상의 포즈만).</p></div></section>
<section id="source"><div class="wrap"><h2>원리와 출처</h2>
<p>『いいトコどり！人物パーツの描き方』(KawaiiSensei, マイナビ出版, 2023)의 2장 손·발, 3장 전신, 4장 포즈, 5장 원근, 6장 소품과 부품을 참고해 원리를 정리했습니다(1장 얼굴은 <a href="{DETAIL_SITE}">04 디테일 편</a>에서 다뤘습니다). 손은 미톤 덩어리와 관절의 곡선으로, 발은 두 선과 상자로, 몸은 머리 단위의 비율과 가운데로, 포즈는 축과 무게로, 화면은 렌즈와 도형으로, 옷은 천이 걸린 기점으로 잡는다는 원리입니다. 책의 그림·문장·도식·구성 순서는 옮기지 않았고, 원리만 가져와 연구실 캐릭터와 직접 움직이는 실험으로 새로 만들었습니다. 책의 무기 소품 예시는 우산·빗자루·펜 같은 일상 소품으로 바꿨습니다.</p>
<p>손가락 비율의 범위, 접지율, 근육 덩어리 식, 남녀 실루엣 경계, 꼬마의 포즈 점수, 밑그림 진단 점수, 어깨 들림과 다리의 무릎·상체 식, 약동감·부드러움 점수, 손이 맞을 확률 식은 이 편이 원리를 보이려고 만든 예시 모형입니다. 머리 단위 비율과 마네킹은 Loomis(1943), 덩어리 해부는 Bridgman(1952)과 Hampton(2009), 손은 Hogarth(1988), 관절 범위는 Kapandji(2007), 렌즈와 화각은 Hecht(2017)를 참고해 쉽게 풀었습니다. AI 부분 수정과 포즈 지정은 Rombach 외(2022), Lugmayr 외(2022), Zhang 외(2023)를 참고했습니다.</p>
<p>실험 인형은 모두 페이지 안에서 직접 계산해 그립니다. 그림은 모두 {len(PROMPTS)}장(표지 12장은 16비트 RPG 픽셀풍, 본문·실습·연습·실패 그림은 애니풍)을 Genspark로 만들어 싣습니다. 지금은 그림을 받기 전이라 '그림 준비 중' 자리로 두었고, 페이지와 실험은 그림 없이도 모두 동작합니다. 그림이 들어오면 요청과 다르게 나온 곳을 설명과 '실제 결과'에 그대로 적습니다.</p></div></section>
"""
    s += kg_block("index", [P["file"] for P in PARTS] + ["practice/index.html", "practice/sheet.html"])
    s += footer()
    open(os.path.join(ROOT, "index.html"), "w").write(s)

def build_practice():
    pre = "../"
    t = f"{SERIES} 11부 — 실전 연습장"
    d = "비율 조립대(목표 체형 맞추기), 포즈 감별대(실루엣 보고 포즈 맞히기), 몸 문장 공방(AI 여섯 조각 문장), 진단 데스크(실패 원인 맞히기) 네 곳을 직접 운영하며 1~10부를 함께 연습합니다. 인쇄용 빈 부품 시트 12장도 있습니다."
    s = head(t, d, "og_11.jpg", "practice/index.html", pre)
    s += nav([("#assemble", "비율 조립대"), ("#guess", "포즈 감별대"), ("#workshop", "공방"), ("#desk", "진단 데스크"), ("#wrap", "마무리"), ("sheet.html", "빈 부품 시트")], pre)
    s += cover("cover_11", "부품 공방 연습대 · 실전 연습장", [("moa", "e19"), ("doctor", "e16"), ("fruitfly", "e09"), ("jupanbot", "e16")], pre)
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">11부 · 마지막 장</span><h1>실전 연습장</h1>
<p class="lead">네 곳의 작업대를 직접 운영합니다. <span style="color:var(--green)">초록 조작판</span>은 주어진 목표, <span style="color:var(--blue)">파랑 조작판</span>은 내 결정입니다. 미션은 직접 조작해야 판정됩니다. 다 하고 나면 <a href="sheet.html">빈 부품 시트 12장</a>에 내 캐릭터의 몸 부품을 정리해 보세요.</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section id="practice"><div class="wrap">
<div class="tabs" role="tablist"><button type="button" data-t="assemble">비율 조립대</button><button type="button" data-t="guess">포즈 감별대</button><button type="button" data-t="workshop">몸 문장 공방</button><button type="button" data-t="desk">진단 데스크</button></div>
"""
    def sc(id_, title, situ, env, me, missions, back, extra_g1=""):
        ms = "".join(f"<li>{E(m)}</li>" for m in missions)
        bk = " · ".join(f'<a href="{pre}{h}">{E(t)}</a>' for h, t in back)
        return f"""<div class="scene" id="{id_}"><h2>{E(title)}</h2><div class="box"><b>상황</b> — {E(situ)}</div>
<div class="panel"><div class="ph"><b>조작판</b><small>초록 = 목표 · 파랑 = 내 결정</small></div>
<div class="ctrl ctl-env">{env}</div><div class="ctrl ctl-me">{me}</div>
<div class="board" aria-live="polite"></div>
<div class="pair"><div class="g1">{extra_g1}</div><div class="g2"></div></div>
<div class="talk"></div>
<h4>미션</h4><ol class="missions">{ms}</ol></div>
<p class="muted">배운 곳 다시 보기: {bk}</p></div>
"""
    s += sc("assemble", "비율 조립대 — 목표 체형 맞추기", "목표 체형이 주어집니다. 등신·어깨·골반·가랑이 높이·마디 비율을 움직여 평가단이 목표 체형으로 읽게 만듭니다. 왼쪽은 내 조립(초록 선 = 머리 높이, 주황 점선 = 가랑이), 오른쪽은 목표 견본입니다.",
            '<label>목표 <select name="target"><option value="adult" selected>7등신 성인(시아)</option><option value="male">박사 체형(성인 남성)</option><option value="neutral">6.5등신 중성 실루엣(하루)</option><option value="chibi">2.5등신 꼬마(모아, 성인 캐릭터 축소)</option></select></label>',
            R6("heads", "등신", 2, 8.5, 0.5, 5) + R6("sh", "어깨너비(머리)", 1, 2.4, 0.05, 1.8) + R6("hip", "골반 너비(머리)", 1, 1.8, 0.05, 1.3) + R6("crot", "가랑이 높이(위 0 → 아래 1)", 0.35, 0.65, 0.01, 0.58) + R6("seg", "위 마디 ÷ 아래 마디", 0.7, 1.4, 0.05, 1.3),
            ["7등신 성인 맞추기 — 가랑이를 가운데로, 어깨 ÷ 골반 1.1 이하", "박사 체형 맞추기 — 어깨 ÷ 골반 1.4 이상", "목표 네 가지를 모두 한 번씩 맞추기"],
            [("01_hand.html#s1", "1부 1단계 미톤"), ("03_limb.html#s1", "3부 1단계 같은 마디"), ("04_ratio.html#s1", "4부 1단계 등신"), ("04_ratio.html#s2", "4부 2단계 어깨 ÷ 골반"), ("04_ratio.html#s3", "4부 3단계 꼬마")])
    s += sc("guess", "포즈 감별대 — 실루엣 보고 포즈 맞히기", "실루엣 인형이 무작위 포즈를 취합니다. 포즈 이름 하나를 고르세요. 축, 어깨선과 골반선, 팔다리의 방향, 힘을 차례로 봅니다.",
            '<span class="hint">환경: 포즈는 여덟 가지 가운데 무작위로 나옵니다.</span>',
            '<div class="gopts" style="width:100%"></div>',
            ["3개 연속 맞히기", "포즈 여섯 가지 이상 맞히기", "틀리지 않고 5개 맞히기"],
            [("05_atari.html#s3", "5부 3단계 어깨 들림"), ("06_pose.html#s1", "6부 1단계 S자 축"), ("06_pose.html#s2", "6부 2단계 콘트라포스토"), ("06_pose.html#s3", "6부 3단계 바깥과 안쪽")])
    s += sc("workshop", "몸 문장 공방 — 여섯 조각 문장 조립", "목표 장면과 요청 상황에 맞춰 모아의 전신 문장을 조립합니다. 여섯 조각(비율·포즈·손·발·렌즈·옷)과 인물을 채우고, 서로 부딪히는 조각과 낱말만 적은 조각을 뺍니다.",
            '<label>목표 장면 <select name="goal"><option value="mug">머그컵을 든 편안한 모아</option><option value="reach">박력 있게 손을 내민 모아</option></select></label><label>요청 상황 <select name="job"><option value="key">새 전신 한 장</option><option value="edit">손만 고치기(부분 수정)</option><option value="sheet">포즈 시트 한 장 더</option></select></label>',
            '<div class="ow" style="width:100%"></div>',
            ["점검표 7 / 7을 충돌 경고 없이 채우기", "'머그컵을 든 편안한 모아' 문장 — 7등신·콘트라포스토·두 손가락 + 새끼 받침·50mm", "'박력 있게 손을 내민 모아' 문장 — 7등신·손을 내밂·편 손바닥·광각 24mm"],
            [("09_body_ai.html#s1", "9부 1단계 여섯 조각"), ("09_body_ai.html#s2", "9부 2단계 손 문장"), ("09_body_ai.html#s3", "9부 3단계 렌즈 낱말"), ("09_body_ai.html#s4", "9부 4단계 포즈 시트")],
            '<div class="promptbox"><b>조립된 몸 문장</b><pre aria-live="polite"></pre><button type="button" class="btn copy">복사하기</button></div>')
    s += sc("desk", "진단 데스크 — 원인 맞히기", "몸 그림 실패의 증상이 하나씩 들어옵니다. 원인을 고르세요. 순서: ① 비율 → ② 관절·부품 → ③ 포즈·무게 → ④ 렌즈·구도 → ⑤ 옷·소품·고정값.",
            '<span class="hint">환경: 증상은 무작위로 들어옵니다.</span>',
            '<div style="width:100%"><p class="sym" style="font-weight:600"></p><div class="opts deskopts"></div></div>',
            ["3개 연속 정답", "8종 원인을 모두 한 번 이상 맞히기", "틀리지 않고 5개 맞히기"],
            [("10_failure_lab.html#s1", "10부 진단 순서"), ("10_failure_lab.html#fails", "10부 실패 8종")])
    s += f"""</div></section>
<section id="wrap"><div class="wrap"><h2>마무리 — 네 작업대를 하나로 묶으면</h2>
<div class="box"><p>비율 조립대에서 맞춘 등신과 너비는 공방의 '① 비율' 조각이 됩니다. 포즈 감별대에서 본 축과 두 선은 '② 포즈' 조각이 됩니다. 진단 데스크에서 틀린 원인은 대부분 앞의 세 곳 가운데 하나에서 빠진 조각입니다.</p>
<p><b>실제 그림으로 이어 가기</b> — ① <a href="sheet.html">빈 부품 시트 12장</a>에 내 캐릭터의 등신·손·발·포즈를 적습니다. ② 몸 문장 공방에서 장면마다 여섯 조각 문장을 조립해 그림 생성 AI에 넣습니다. ③ 기준 전신을 먼저 확정하고, 나머지 포즈는 그 그림을 첨부해 한 장씩 만듭니다. 손이 틀리면 손만 부분 수정합니다. ④ 나온 그림을 10부 진단 순서로 점검합니다.</p>
<p class="hint">주의할 점: 이 연습장의 기준값(허용 범위, 판정 방식)은 원리를 보이기 위한 예시입니다. 실제 사람의 몸과 도구마다 다릅니다.</p></div>
<div class="next"><a href="{pre}10_failure_lab.html">← 10부 실패 사례 실험실</a><a href="sheet.html">빈 부품 시트 12장 →</a></div></div></section>
"""
    s += kg_block("practice_index", ["practice/index.html"])
    s += footer(pre)
    open(os.path.join(ROOT, "practice", "index.html"), "w").write(s)

def build_sheet():
    pre = "../"
    t = f"{SERIES} — 빈 부품 시트 12장(인쇄용)"
    d = "한 캐릭터의 기준 전신·옆모습·포즈 네 가지·손 세 가지·발과 신발·꼬마를 적는 인쇄용 빈 시트. 견본으로 채워 볼 수도 있습니다."
    s = head(t, d, "og_11.jpg", "practice/sheet.html", pre)
    s += nav([("index.html", "실전 연습장"), (pre + "09_body_ai.html#s4", "9부 포즈 시트")], pre)
    s += f"""<header class="hero noprint"><div class="wrap"><span class="kicker">11부 · 부록</span><h1>빈 부품 시트 12장</h1>
<p class="lead">기준 전신부터 손·발·포즈·꼬마까지 열두 장을 적는 시트입니다. 그림 자리에는 같은 캐릭터의 부품을 그리고, 아래에 비율·각도와 원리를 짧게 적습니다. 위쪽에는 캐릭터의 등신과 고정값을 적습니다. 가로 A4로 인쇄됩니다.</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section id="tpl"><div class="wrap">
<div class="tbtns"><button type="button" class="btn on" data-mode="blank">빈 시트</button><button type="button" class="btn" data-mode="sample">견본으로 채우기</button><button type="button" class="btn" data-print>인쇄하기</button></div>
<div class="thead"><div><b>캐릭터</b><span data-sample="모아(20대 인턴)"></span></div><div><b>고정값</b><span data-sample="흰 프릴 머리띠 · 왼쪽 귀 위 흰 리본"></span></div><div><b>등신·체형</b><span data-sample="7등신 · 어깨 ÷ 골반 1.0"></span></div><div><b>날짜</b><span data-sample="{DATE}"></span></div></div>
<div class="tsheet"></div>
<p class="hint noprint" style="margin-top:12px">적는 요령 — 비율·각도: 등신, 마디, 관절 각도 · 원리: 그 부품을 그리는 순서 · 메모: 성격이나 장면. 다 적었으면 <a href="index.html#workshop">몸 문장 공방</a>에서 장마다 여섯 조각 문장을 조립해 보세요.</p>
</div></section>
"""
    s += f"""<footer class="noprint"><div class="wrap"><p>글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER} · 시트는 자유롭게 인쇄해 쓰셔도 됩니다. 캐릭터 이름·설정·그림은 저작권자 안상선의 허락 없이 사용할 수 없습니다.</p>
<p>{" · ".join(f'<a href="{pre}{h}">{E(tt)}</a>' for h, tt in FOOT_LINKS)} · <a href="{REPO}">저장소</a></p></div></footer>
<script src="{pre}assets/panels.js"></script>
</body></html>
"""
    open(os.path.join(ROOT, "practice", "sheet.html"), "w").write(s)

if __name__ == "__main__":
    JS = ["js_base.js", "js_practice_util.js", "js_tools.js", "js_body.js", "js_panels1.js", "js_panels2.js", "js_practice.js", "js_tail.js"]
    os.makedirs(os.path.join(ROOT, "practice"), exist_ok=True)
    open(os.path.join(ROOT, "assets", "panels.js"), "w").write("".join(open(os.path.join(ROOT, "build", f)).read() for f in JS))
    build_index()
    for P in PARTS:
        build_part(P)
    build_practice()
    build_sheet()
    import add_dolls; add_dolls.run()  # 인형으로 직접 돌려 보기
    print("built", len(PARTS) + 3, "pages")
