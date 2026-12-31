**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 구조 먼저 그리기 연구실 14 · 몸 부품 편

**손과 발에서 포즈와 렌즈까지.** 연구실이 하루 동안 부품 공방이 됩니다. 손을 미톤으로, 발을 두 선과 상자로, 팔다리를 같은 마디와 근육 덩어리로 만들고, 머리 몇 개로 키를 쌓아 꼬마까지 줄인 뒤, 밑그림·포즈·렌즈·구도·옷 주름과 소품을 실험하고, 여섯 조각 문장으로 AI에게 몸을 건네는 연구실 해설입니다.

- 사이트: https://adminmrobo.github.io/drawing_lab_14/
- 글 · 안상선 ((주)M-Robo 대표) · [저자 소개](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_14/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_14/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_14/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_14/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_14/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_14/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_14/index.vi.html) |
<!-- /i18n:langtable -->

## 구성

| 관 | 부 | 파일 | 모델 | 단계 |
|---|---|---|---|---|
| 1관 몸 부품 | 1부 손 | `01_hand.html` | 하루 | 미톤 · 관절 줄 · 주먹 · 쥐는 손가락 수 |
| | 2부 발과 신발 | `02_foot.html` | 모아 | 두 선 · 복사뼈 · 신발 상자 · 땅에 닿는 면 |
| | 3부 팔과 다리 | `03_limb.html` | 박사 | 같은 마디 · 뼈 · 근육 덩어리 · 육각 몸통 |
| 2관 몸 전체 | 4부 비율과 꼬마 | `04_ratio.html` | 시아 | 등신 · 어깨 ÷ 골반 · 꼬마 등신 · 꼬마 얼굴 |
| | 5부 밑그림과 관절 범위 | `05_atari.html` | 하루 | 진단표 · 네 가지 밑그림 · 팔 · 다리 |
| | 6부 포즈 | `06_pose.html` | 시아(앉기는 모아) | S자 축 · 콘트라포스토 · 바깥과 안쪽 · 앉기 |
| 3관 화면과 AI | 7부 렌즈와 구도 | `07_camera.html` | 모아 | 렌즈 배율 · 화각 · 삼분할 · 도형 구도 |
| | 8부 옷 주름과 소품 | `08_cloth.html` | 모아·시아·박사 | 늘어짐과 당김 · 스커트 · 프릴 · 소품 |
| | 9부 몸 문장과 AI | `09_body_ai.html` | 모두 | 여섯 조각 · 손 문장 · 렌즈 낱말 · 포즈 시트 |
| | 10부 실패 실험실 | `10_failure_lab.html` | 전원 | 진단 순서 + 실패 8종 + 어려 보이는 쏠림 |
| | 11부 실전 연습장 | `practice/index.html` · `practice/sheet.html` | 전원 | 비율 조립대 · 포즈 감별대 · 몸 문장 공방 · 진단 데스크 · 빈 부품 시트 12장 |

## 원리와 출처

『いいトコどり！人物パーツの描き方』(KawaiiSensei, マイナビ出版, 2023) 2~6장(p.48~141)의 원리만 참고했습니다(1장 얼굴은 04 디테일 편). 책의 그림·문장·도식·구성 순서는 옮기지 않았고, 무기 소품은 일상 소품으로 바꿨습니다. 수식 모형과 숫자는 모두 설명용 예시값입니다.

등장인물은 모두 성인입니다(하루·시아·모아 20대, 박사 성인 남성). 나이는 겉모습이 아니라 설정으로 정하고, 꼬마는 성인 캐릭터의 축소 디자인입니다. 그림 수위는 프로젝트 공통 수위 기준(19세 성인물 미만)을 따르며, 다른 나이대가 필요한 장면은 주판봇의 타임머신 설정으로 그 나이로 바꾸고 일상복·일상 포즈만 씁니다.

- 인형으로 직접 돌려 보기: 3·4·5·6·7·8부 끝에 그 부의 자세나 표정을 한 일곱 인형을 두고 [캐릭터 엔진](https://adminmrobo.github.io/drawing_lab_engine_part01/)의 같은 장면으로 연결합니다(한국어판과 여섯 외국어판). 자료 `build/dolls.json`, 그림 `assets/dolls/`, 넣는 코드 `build/add_dolls.py`

## 빌드와 점검

```
python3 build/build.py            # 페이지 + assets/panels.js
python3 build/check_numbers.py    # 본문 숫자 검산
python3 build/make_og.py          # 공유 미리보기
python3 build/make_requests.py    # 그림 요청 꾸러미(docs/*.zip)
python3 build/check_pages.py      # 390px·1280px 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py   # 연습장 미션 판정 (로컬 서버 8765)
```

그림 154장(표지 12 · 본문 36 · 직접 만들기 36 · 연습 과제 54 · 실패와 고친 그림 16)은 Genspark로 만들어 `assets/img/{이름}.webp`로 넣습니다. 그림이 없으면 '그림 준비 중' 자리가 보이며, 페이지와 실험은 그림 없이도 동작합니다.

---

<a id="en"></a>

# Structure-first drawing lab 14 · Body parts part

**From hands and feet to pose and lens.** For one day the lab becomes a parts workshop. Make hands as mittens, feet from two lines and a box, limbs from equal segments and muscle masses, stack a few head units to build height and reduce it to chibi, then experiment with underdrawing, poses, lenses, composition, clothing folds and props, and finally hand the body to AI as six-piece sentences — a lab commentary.

- Site: https://adminmrobo.github.io/drawing_lab_14/index.en.html
- Text · Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Language

This series is available in the original Korean and six foreign-language editions.

- How to choose: Use the 🌐 language selector in the top menu bar or the 🌐 banner at the bottom right. Your chosen language is remembered by the browser.
- Automatic switching: On your first visit to a Korean page, if your browser language is a supported language, the page moves to that language edition. If you enter through a translation URL, it opens as is.
- Adding `?lang=en` to the end of the address opens that language directly.
- Language edition files take the form `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View now |
|---|---|---|
| 한국어 | `index.html` | [View now](https://adminmrobo.github.io/drawing_lab_14/index.html) |
| English | `index.en.html` | [View now](https://adminmrobo.github.io/drawing_lab_14/index.en.html) |
| 中文 | `index.zh.html` | [View now](https://adminmrobo.github.io/drawing_lab_14/index.zh.html) |
| 日本語 | `index.ja.html` | [View here](https://adminmrobo.github.io/drawing_lab_14/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View here](https://adminmrobo.github.io/drawing_lab_14/index.uz.html) |
| Русский | `index.ru.html` | [View here](https://adminmrobo.github.io/drawing_lab_14/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View here](https://adminmrobo.github.io/drawing_lab_14/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Gallery | Part | Files | Model | Step |
|---|---|---|---|---|
| Part 1 Body parts | Part 1 Hand | `01_hand.html` | Haru | Mitten · joint lines · fist · number of fingers that curl |
| | Part 2 Feet and shoes | `02_foot.html` | Moa | Two lines · ankle bone · shoebox · contact surface on the ground |
| | Part 3 Arms and legs | `03_limb.html` | Doctor | Same segment · bone · muscle mass · hexagonal torso |
| Gallery 2 Full body | Part 4 Proportion and kid form | `04_ratio.html` | Sia | Head count · shoulder ÷ hip · kid head count · kid face |
| | Part 5 Sketch and joint range | `05_atari.html` | Haru | Diagnosis sheet · four kinds of sketch · arms · legs |
| | Part 6 Pose | `06_pose.html` | Sia (Moa for sitting) | S-curve axis · contrapposto · outside and inside · sitting |
| Gallery 3 Screen and AI | Part 7 Lens and composition | `07_camera.html` | Moa | Lens magnification · angle of view · rule of thirds · shape composition |
| | Part 8 Clothing folds and props | `08_cloth.html` | Moa · Sia · Doctor | Sag and pull · skirt · frill · props |
| | Part 9 Body sentences and AI | `09_body_ai.html` | All | Six pieces · hand sentences · lens words · pose sheet |
| | Part 10 Failure lab | `10_failure_lab.html` | All | Diagnostic order + 8 failures + the pull that makes it look younger |
| | Part 11 Practice desk | `practice/index.html` · `practice/sheet.html` | All | Proportion assembly stand · pose judging stand · body sentence workshop · diagnosis desk · 12 blank part sheets |

## Principles and sources

Only the principles from chapters 2 to 6 (pp. 48 to 141) of 『いいトコどり！人物パーツの描き方』(KawaiiSensei, Mynavi Publishing, 2023) were used as reference (chapter 1, the face, is covered in the 04 detail section). The book's illustrations, sentences, diagrams and order of presentation were not reused; weapon props were replaced with everyday props. All formula models and numbers are example values for explanation.

All characters are adults (Haru, Sia, and Moa in their 20s; the Doctor, an adult man). Age is set by setting, not appearance; chibi versions are shrunken designs of adult characters. Image content follows the project-wide content standard (under 19 adult content), and scenes requiring other age groups are changed to that age using AbaBot's time-machine setting, using only everyday clothes and everyday poses.

## Build and checks

```
python3 build/build.py            # 페이지 + assets/panels.js
python3 build/check_numbers.py    # 본문 숫자 검산
python3 build/make_og.py          # 공유 미리보기
python3 build/make_requests.py    # 그림 요청 꾸러미(docs/*.zip)
python3 build/check_pages.py      # 390px·1280px 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py   # 연습장 미션 판정 (로컬 서버 8765)
```

154 images (12 covers · 36 main · 36 do-it-yourself · 54 practice tasks · 16 failure and fixed pictures) are made with Genspark and placed as `assets/img/{name}.webp`. Where an image is missing, a 'picture coming soon' placeholder appears; pages and experiments still work without images.

---

<a id="zh"></a>

# 先画结构 研究室14 · 身体部件篇

**从手与脚到姿势与镜头。** 研究室这一天变成部件工坊。手画成米通，脚画成两条线与方块，四肢画成等长节段与肌肉块，用几个头高堆出身高、缩成Q版，然后实验草稿、姿势、镜头、构图、衣褶与道具，并用六片句子把身体交给AI的研究室讲解。

- 网站：https://adminmrobo.github.io/drawing_lab_14/index.zh.html
- 文 · 安相善（(株)M-Robo 代表） · [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 语言

本系列有韩语原版与6种外语版。

- 选择方法：点击页面顶部菜单的🌐语言选择框，或右下角的🌐横幅进行选择。所选语言会被浏览器记住。
- 自动切换：首次访问韩语页面时，若浏览器语言为支持的语言，会切换到该语言版本。通过译文地址访问时则直接打开。
- 在网址末尾加上`?lang=en`这样的参数，可直接以该语言打开。
- 语言版文件名格式为`名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_14/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_14/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_14/index.zh.html) |
| 日本語 | `index.ja.html` | [立即查看](https://adminmrobo.github.io/drawing_lab_14/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [立即查看](https://adminmrobo.github.io/drawing_lab_14/index.uz.html) |
| Русский | `index.ru.html` | [立即查看](https://adminmrobo.github.io/drawing_lab_14/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [立即查看](https://adminmrobo.github.io/drawing_lab_14/index.vi.html) |
<!-- /i18n:langtable -->

## 构成

| 馆 | 部 | 文件 | 模型 | 步骤 |
|---|---|---|---|---|
| 第1馆 身体部件 | 第1部 手 | `01_hand.html` | Haru | 米通 · 关节线 · 拳头 · 握拳手指数 |
| | 第2部 脚与鞋 | `02_foot.html` | 茉雅 | 双线 · 踝骨 · 鞋盒 · 着地面 |
| | 第3部 手臂与腿 | `03_limb.html` | 博士 | 同一节段 · 骨骼 · 肌肉团 · 六角形躯干 |
| 第2馆 全身 | 第4部 比例与小型体 | `04_ratio.html` | 西娅 | 头身比 · 肩 ÷ 骨盆 · 小型头身比 · 小型脸 |
| | 第5部 草图与关节活动范围 | `05_atari.html` | Haru | 诊断表 · 四种草图 · 手臂 · 腿 |
| | 第6部 姿势 | `06_pose.html` | 西娅（坐姿为茉雅） | S形轴 · 重心转移 · 外侧与内侧 · 坐姿 |
| 第3馆 画面与AI | 第7部 镜头与构图 | `07_camera.html` | 茉雅 | 镜头倍率 · 视角 · 三分法 · 几何构图 |
| | 第8部 衣褶与道具 | `08_cloth.html` | 茉雅·西娅·博士 | 松弛与拉扯 · 裙子 · 荷叶边 · 道具 |
| | 第9部 身体语句与AI | `09_body_ai.html` | 全部 | 六张拼图 · 手部语句 · 镜头用语 · 姿势表 |
| | 第10部 失败实验室 | `10_failure_lab.html` | 全员 | 诊断顺序 + 8种失败 + 显得年幼的偏差 |
| | 第11部 实战练习场 | `practice/index.html` · `practice/sheet.html` | 全员 | 比例组装台 · 姿势鉴别台 · 身体语句工坊 · 诊断工作台 · 12张空白部件表 |

## 原理与出处

参考了《いいトコどり！人物パーツの描き方》(KawaiiSensei, マイナビ出版, 2023) 第2至6章（p.48~141）的原理。书中的图画、文字、图示与章节顺序均未照搬，武器道具也已改为日常道具。公式模型与数字均为说明用的示例值。

所有出场角色均为成年人（Haru、西娅、茉雅为20多岁，博士为成年男性）。年龄由设定决定而非外貌，小型体是成年角色的缩小设计。画面尺度遵循项目统一的尺度标准（19岁成人向以下），需要其他年龄段的场景，由主算盘宝的时光机设定切换到该年龄，且只使用日常服装与日常姿势。

## 构建与检查

```
python3 build/build.py            # 페이지 + assets/panels.js
python3 build/check_numbers.py    # 본문 숫자 검산
python3 build/make_og.py          # 공유 미리보기
python3 build/make_requests.py    # 그림 요청 꾸러미(docs/*.zip)
python3 build/check_pages.py      # 390px·1280px 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py   # 연습장 미션 판정 (로컬 서버 8765)
```

154张图（封面12 · 正文36 · 动手制作36 · 练习题54 · 失败与修正16）用Genspark制作后放入 `assets/img/{名称}.webp`。没有图片时会显示“图片准备中”占位，页面与实验在无图片时也可正常运行。

---

<a id="ja"></a>

# 構造からまず描く 研究室14・身体の部品編

**手と足からポーズとレンズまで。** 研究室が一日の間、部品工房になります。手をミトンで、足を二本の線と箱で、手足を同じ節と筋肉の塊で作り、頭の数で身長を積んでちびキャラまで縮め、診断・ポーズ・レンズ・構図・服のしわと小物を試し、六つの断片の文でAIに身体を渡す研究室の解説です。

- サイト：https://adminmrobo.github.io/drawing_lab_14/index.ja.html
- 文・安相善（(株)M-Robo 代表）· [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 言語

このシリーズは韓国語の原本と外国語版6つで読めます。

- 選び方：画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ったとき、ブラウザの言語が対応言語であればその言語版に移動します。翻訳版のアドレスで開いた場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語で直接開きます。
- 言語版のファイルは `名前.言語コード.html` の形式です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_14/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_14/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_14/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_14/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_14/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_14/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_14/index.vi.html) |
<!-- /i18n:langtable -->

## 構成

| 館 | 部 | ファイル | モデル | 段階 |
|---|---|---|---|---|
| 1館 体のパーツ | 1部 手 | `01_hand.html` | ハル | ミトン · 関節の線 · こぶし · 握る指の数 |
| | 2部 足と靴 | `02_foot.html` | モア | 二本の線 · くるぶし · 靴箱 · 地面に触れる面 |
| | 3部 腕と脚 | `03_limb.html` | 博士 | 同じ節 · 骨 · 筋肉のかたまり · 六角形の胴 |
| 2館 体全体 | 4部 比率とちびキャラ | `04_ratio.html` | シア | 頭身 · 肩 ÷ 骨盤 · ちびの頭身 · ちびの顔 |
| | 5部 下描きと関節の可動域 | `05_atari.html` | ハル | 診断表 · 四つの下描き · 腕 · 脚 |
| | 6部 ポーズ | `06_pose.html` | シア（座りはモア） | S字の軸 · コントラポスト · 外と内 · 座り |
| 3館 画面とAI | 7部 レンズと構図 | `07_camera.html` | モア | レンズの倍率 · 画角 · 三分割 · 図形の構図 |
| | 8部 服のしわと小物 | `08_cloth.html` | モア・シア・博士 | たるみと引っ張り · スカート · フリル · 小物 |
| | 9部 体の文章とAI | `09_body_ai.html` | 全員 | 六つの欠片 · 手の文章 · レンズの言葉 · ポーズシート |
| | 10部 失敗の実験室 | `10_failure_lab.html` | 全員 | 診断の順番 + 失敗8種 + 幼く見える偏り |
| | 11部 実戦練習帳 | `practice/index.html` · `practice/sheet.html` | 全員 | 比率の組み立て台 · ポーズの鑑別台 · 体の文章の工房 · 診断デスク · 空の部品シート12枚 |

## 原理と出典

『いいトコどり！人物パーツの描き方』(KawaiiSensei, マイナビ出版, 2023) 2〜6章(p.48〜141)の原理のみ参考にしました（1章の顔は04ディテール編）。本の絵・文章・図式・構成順序は写していません。武器の小物は日常の小物に置き換えました。数式モデルと数字はすべて説明用の例示値です。

登場人物はすべて成人です（ハル・シア・モア20代、博士は成人男性）。年齢は見た目ではなく設定で決め、ちびキャラは成人キャラの縮小デザインです。絵の表現度はプロジェクト共通基準（19歳未満不可の成人向け基準）に従い、別の年齢層が必要な場面はアバボットのタイムマシン設定でその年齢に変え、普段着・普段のポーズだけを使います。

## ビルドと点検

```
python3 build/build.py            # 페이지 + assets/panels.js
python3 build/check_numbers.py    # 본문 숫자 검산
python3 build/make_og.py          # 공유 미리보기
python3 build/make_requests.py    # 그림 요청 꾸러미(docs/*.zip)
python3 build/check_pages.py      # 390px·1280px 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py   # 연습장 미션 판정 (로컬 서버 8765)
```

絵154枚（表紙12 · 本文36 · 直接作る36 · 練習課題54 · 失敗と直した絵16）はGensparkで作り、`assets/img/{名前}.webp`に入れます。絵がないと「絵を準備中」の場所が表示され、ページと実験は絵がなくても動きます。

---

<a id="uz"></a>

# Laboratoriya 14 · Tana qismlari bo‘limi

**Qo‘ldan poza va linzagacha.** Laboratoriya bir kun davomida qismlar ustaxonasiga aylanadi. Qo‘lni mitonga, oyoqni ikki chiziq va quti bilan, qo‘l-oyoqlarni bir xil bo‘g‘im va mushak massasi bilan yasab, bir necha bosh bilan bo‘yni yig‘ib, kichkina qilib soddalashtiring, so‘ng tayanch chizmasi, poza, linza, kadr, kiyim burmalari va buyumlarni sinab ko‘ring hamda olti bo‘lak matn bilan AI ga tanani uzatish usulini o‘rganing — laboratoriya sharhi.

- Sayt: https://adminmrobo.github.io/drawing_lab_14/index.uz.html
- Muallif: Ahn Sangsun ((M-Robo kompaniyasi rahbari)) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Til

Bu seriya koreys tilidagi asl nusxa va 6 ta tarjimada o‘qilishi mumkin.

- Tanlash usuli: sahifaning yuqori menyusidagi 🌐 til tanlovi yoki pastki o‘ng burchakdagi 🌐 banner orqali tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreys tilidagi sahifaga birinchi marta kirganda, brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha tildagi nusxaga o‘tiladi. Tarjima manziliga kirilsa, o‘sha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Tarjima fayli `nom.til-kodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_14/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_14/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/drawing_lab_14/index.zh.html) |
| 日本語 | `index.ja.html` | [Shu yerda ko‘rish](https://adminmrobo.github.io/drawing_lab_14/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Shu yerda ko‘rish](https://adminmrobo.github.io/drawing_lab_14/index.uz.html) |
| Русский | `index.ru.html` | [Shu yerda ko‘rish](https://adminmrobo.github.io/drawing_lab_14/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Shu yerda ko‘rish](https://adminmrobo.github.io/drawing_lab_14/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilishi

| Bo‘lim | Qism | Fayllar | Model | Bosqich |
|---|---|---|---|---|
| 1-bo‘lim tana qismlari | 1-qism qo‘l | `01_hand.html` | Haru | Mitten · bo‘g‘im chiziqlari · mushtdagi · bukilgan barmoqlar soni |
| | 2-qism oyoq va poyabzal | `02_foot.html` | Moa | Ikki chiziq · tovon suyagi · poyabzal qutisi · yerga tegadigan yuza |
| | 3-qism qo‘l va oyoq | `03_limb.html` | Doktor | Bir xil bo‘g‘im · suyak · mushak massasi · oltiburchak tana |
| 2-bo‘lim butun tana | 4-qism nisbat va mitti | `04_ratio.html` | Sia | Bosh uzunligi · yelka ÷ bel · mitti bosh uzunligi · mitti yuz |
| | 5-qism qoralama va harakat diapazoni | `05_atari.html` | Haru | Tashxis jadvali · to‘rt xil qoralama · qo‘l · oyoq |
| | 6-qism poza | `06_pose.html` | Sia (o‘tirish — Moa) | S-o‘q · kontrapost · tashqi va ichki · o‘tirish |
| 3-bo‘lim kadr va AI | 7-qism obyektiv va kompozitsiya | `07_camera.html` | Moa | Obyektiv kattaligi · ko‘rish burchagi · uchdan bir qoidasi · shakl kompozitsiyasi |
| | 8-qism kiyim burmalari va buyumlar | `08_cloth.html` | Moa · Sia · Doktor | Osilish va tortilish · yubka · fırfır · buyumlar |
| | 9-qism tana jumlasi va AI | `09_body_ai.html` | Hammasi | Olti bo‘lak · qo‘l jumlasi · obyektiv so‘zlari · poza varag‘i |
| | 10-qism xato laboratoriyasi | `10_failure_lab.html` | Hammasi | Tashxis tartibi + 8 xil xato + yosh ko‘rinishiga moyillik |
| | 11-qism amaliy mashq daftari | `practice/index.html` · `practice/sheet.html` | Hammasi | Nisbat yig‘ish stoli · poza tekshiruvi · tana jumlasi ustaxonasi · tashxis stoli · 12 ta bo‘sh qism varag‘i |

## Tamoyil va manba

『いいトコどり！人物パーツの描き方』(KawaiiSensei, マイナビ出版, 2023) kitobining 2–6-boblaridagi (p.48–141) tamoyillarga asoslanadi (1-bob yuz — 04 tafsilot qismida). Kitobning rasmlari, matni, chizmalari va tuzilish tartibi ko‘chirilmagan; qurol buyumlari kundalik buyumlarga almashtirilgan. Barcha formula modellari va raqamlar tushuntirish uchun namunaviy qiymatlardir.

Barcha qahramonlar kattalar (Haru, Sia, Moa — 20 yosh; Doktor — katta yoshli erkak). Yosh tashqi ko‘rinish bilan emas, sozlama bilan belgilanadi; mitti — kattalar qahramonining kichraytirilgan dizayni. Rasm darajasi loyihaning umumiy me’yori (19 yoshdan kichik bo‘lmagan kattalar mazmuni) bo‘yicha; boshqa yosh kerak bo‘lgan sahnalarda AbaBot vaqt mashinasi sozlamasi bilan o‘sha yoshga o‘tkaziladi va faqat kundalik kiyim va kundalik pozalar ishlatiladi.

## Qurish va tekshiruv

```
python3 build/build.py            # 페이지 + assets/panels.js
python3 build/check_numbers.py    # 본문 숫자 검산
python3 build/make_og.py          # 공유 미리보기
python3 build/make_requests.py    # 그림 요청 꾸러미(docs/*.zip)
python3 build/check_pages.py      # 390px·1280px 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py   # 연습장 미션 판정 (로컬 서버 8765)
```

154 ta rasm (muqova 12 · asosiy matn 36 · o‘zing yasa 36 · mashq vazifalari 54 · xato va tuzatilgan rasmlar 16) Genspark yordamida yaratilib, `assets/img/{nom}.webp` ga joylashtiriladi. Rasm bo‘lmasa «rasm tayyorlanmoqda» joyi ko‘rinadi; sahifalar va tajribalar rasmsiz ham ishlaydi.

---

<a id="ru"></a>

# Сначала рисуем структуру · Лаборатория 14 · Детали тела

**От кисти и стопы до позы и объектива.** Лаборатория на день становится мастерской деталей. Кисть — мягким блоком, стопа — двумя линиями и коробкой, конечности — одинаковыми сегментами и мышечными массами, рост — из головы-единицы, уменьшаем до «малыша», затем эксперименты с каркасом, позой, объективом, композицией, складками одежды и реквизитом, и передача тела ИИ через шесть фрагментов текста — всё это лабораторный разбор.

- Сайт: https://adminmrobo.github.io/drawing_lab_14/index.ru.html
- Текст · Ан Сангсун (генеральный директор M-Robo) · [об авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Языки

Эту серию можно читать на корейском оригинале и в шести переводах.

- Как выбрать: в верхнем меню выберите окошко 🌐 Язык или откройте баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, откроется перевод. Если вы открыли адрес перевода, он откроется как есть.
- Чтобы открыть сразу на нужном языке, добавьте к адресу `?lang=en` и т. п.
- Файлы переводов называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Языки | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_14/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_14/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_14/index.zh.html) |
| 日本語 | `index.ja.html` | [Смотреть сразу](https://adminmrobo.github.io/drawing_lab_14/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Смотреть сразу](https://adminmrobo.github.io/drawing_lab_14/index.uz.html) |
| Русский | `index.ru.html` | [Смотреть сразу](https://adminmrobo.github.io/drawing_lab_14/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Смотреть сразу](https://adminmrobo.github.io/drawing_lab_14/index.vi.html) |
<!-- /i18n:langtable -->

## Состав

| Глава | Часть | Файлы | Модель | Этап |
|---|---|---|---|---|
| Часть 1. Части тела | Часть 1. Рука | `01_hand.html` | Хару | Миттон · линии суставов · кулак · число пальцев для сжатия |
| | Часть 2. Ступня и обувь | `02_foot.html` | Моа | Две линии · лодыжка · коробка обуви · поверхность касания пола |
| | Часть 3. Руки и ноги | `03_limb.html` | Доктор | Одинаковые сегменты · кости · комки мышц · шестигранный торс |
| Глава 2. Всё тело | Часть 4. Пропорции и малыш | `04_ratio.html` | Сия | Количество голов · плечи ÷ таз · малыш в головах · лицо малыша |
| | Часть 5. Набросок и диапазон суставов | `05_atari.html` | Хару | Таблица диагностики · четыре наброска · рука · нога |
| | Часть 6. Поза | `06_pose.html` | Сия (сидеть — Моа) | S-образная ось · контрапост · наружу и внутрь · сидя |
| Глава 3. Кадр и ИИ | Часть 7. Объектив и композиция | `07_camera.html` | Моа | Кратность объектива · угол обзора · правило третей · геометрическая композиция |
| | Часть 8. Складки одежды и реквизит | `08_cloth.html` | Моа · Сия · Доктор | Провисание и натяжение · юбка · оборки · реквизит |
| | Часть 9. Язык тела и ИИ | `09_body_ai.html` | Все | Шесть фрагментов · языки рук · слова объектива · лист поз |
| | Часть 10. Лаборатория ошибок | `10_failure_lab.html` | Все | Порядок диагностики + 8 ошибок + перекос в сторону «моложе» |
| | Часть 11. Практикум | `practice/index.html` · `practice/sheet.html` | Все | Сборка пропорций · разбор позы · мастерская языка тела · диагностический стол · 12 пустых листов деталей |

## Принципы и источники

Использованы только принципы из глав 2–6 (стр. 48–141) книги «いいトコどり！人物パーツの描き方» (KawaiiSensei, Mynavi Publishing, 2023); глава 1 о лице — в выпуске 04 «Детали». Рисунки, формулировки, схемы и порядок глав из книги не переносились, оружейный реквизит заменён бытовым. Все формулы и числа — учебные примерные значения.

Все персонажи — взрослые (Хару, Сия, Моа — в возрасте 20 лет; Доктор — взрослый мужчина). Возраст задаётся в настройках, а не внешностью; малыш — уменьшенный дизайн взрослого персонажа. Уровень откровенности соответствует общему стандарту проекта (до 19+), а сцены, требующие другого возраста, оформляются через машину времени АбаБота: возраст меняется, используются только повседневная одежда и обычные позы.

## Сборка и проверка

```
python3 build/build.py            # 페이지 + assets/panels.js
python3 build/check_numbers.py    # 본문 숫자 검산
python3 build/make_og.py          # 공유 미리보기
python3 build/make_requests.py    # 그림 요청 꾸러미(docs/*.zip)
python3 build/check_pages.py      # 390px·1280px 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py   # 연습장 미션 판정 (로컬 서버 8765)
```

Всего 154 иллюстрации (обложки 12 · основной текст 36 · самостоятельная работа 36 · упражнения 54 · ошибки и исправления 16) создаются в Genspark и кладутся в `assets/img/{имя}.webp`. Если картинки нет, видна заглушка «Иллюстрация готовится»; страницы и эксперименты работают и без картинок.

---

<a id="vi"></a>

# Vẽ cấu trúc trước · Phòng thí nghiệm 14 · Phần bộ phận cơ thể

**Từ tay và chân đến dáng và ống kính.** Phòng thí nghiệm trở thành xưởng bộ phận trong một ngày. Làm tay thành khối tròn, bàn chân thành hai đường và hộp, tay chân thành các đốt bằng nhau và khối cơ; xếp chiều cao bằng vài đầu để thu nhỏ thành chibi; thí nghiệm phác thảo, dáng, ống kính, bố cục, nếp áo và đạo cụ; rồi trao cơ thể cho AI bằng sáu mảnh câu lệnh — đây là phần giải thích của phòng thí nghiệm.

- Trang: https://adminmrobo.github.io/drawing_lab_14/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn trong hộp 🌐 Ngôn ngữ trên menu đầu trang, hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được ghi nhớ trên trình duyệt.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tên tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_14/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_14/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_14/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_14/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_14/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_14/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_14/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc

| Quan | Phần | Tệp | Mô hình | Bước |
|---|---|---|---|---|
| Phần 1 Các bộ phận thân | Phần 1 Bàn tay | `01_hand.html` | Haru | Mi-tôn · Đường khớp · Nắm tay · Số ngón co lại |
| | Phần 2 Bàn chân và giày | `02_foot.html` | Moa | Hai đường thẳng · Mắt cá · Hộp giày · Mặt chạm đất |
| | Phần 3 Tay và chân | `03_limb.html` | Tiến sĩ | Cùng một đốt · Xương · Khối cơ · Thân lục giác |
| Quan 2 Toàn thân | Phần 4 Tỉ lệ và người lùn | `04_ratio.html` | Sia | Số đầu thân · Vai ÷ hông · Số đầu thân người lùn · Mặt người lùn |
| | Phần 5 Phác thảo và phạm vi khớp | `05_atari.html` | Haru | Bảng chẩn đoán · Bốn kiểu phác thảo · Tay · Chân |
| | Phần 6 Dáng | `06_pose.html` | Sia (ngồi là Moa) | Trục hình chữ S · Contrapposto · Bên ngoài và bên trong · Ngồi |
| Quan 3 Khung hình và AI | Phần 7 Ống kính và bố cục | `07_camera.html` | Moa | Độ phóng đại ống kính · Góc nhìn · Chia ba · Bố cục hình khối |
| | Phần 8 Nếp áo và đạo cụ | `08_cloth.html` | Moa · Sia · Tiến sĩ | Chùng và kéo · Váy · Diềm xếp · Đạo cụ |
| | Phần 9 Câu văn cơ thể và AI | `09_body_ai.html` | Tất cả | Sáu mảnh · Câu văn bàn tay · Từ vựng ống kính · Bảng dáng |
| | Phần 10 Phòng thí nghiệm thất bại | `10_failure_lab.html` | Tất cả | Thứ tự chẩn đoán + 8 kiểu thất bại + nghiêng về trông nhỏ |
| | Phần 11 Phòng luyện thực chiến | `practice/index.html` · `practice/sheet.html` | Tất cả | Bàn lắp tỉ lệ · Bàn phân biệt dáng · Xưởng câu văn cơ thể · Bàn chẩn đoán · 12 tờ bộ phận trống |

## Nguyên lý và nguồn

Chỉ tham khảo nguyên lý từ chương 2~6 (tr. 48~141) của 『いいトコどり！人物パーツの描き方』(KawaiiSensei, Mynavi Publishing, 2023) (chương 1 về khuôn mặt xem ở phần 04 Chi tiết). Không sao chép tranh, câu văn, sơ đồ hay thứ tự của sách; đạo cụ vũ khí đã đổi thành đạo cụ đời thường. Mọi mô hình công thức và con số đều là giá trị ví dụ để giải thích.

Tất cả nhân vật đều là người trưởng thành (Haru·Sia·Moa ở tuổi 20, Tiến sĩ là nam giới trưởng thành). Tuổi được đặt theo thiết lập chứ không theo vẻ ngoài; nhân vật lùn là bản thu nhỏ thiết kế của nhân vật trưởng thành. Mức độ hình ảnh tuân theo tiêu chuẩn chung của dự án (dưới 19 tuổi cho nội dung người lớn); các cảnh cần độ tuổi khác sẽ đổi sang tuổi đó bằng thiết lập du hành thời gian của AbaBot và chỉ dùng trang phục và dáng sinh hoạt thường ngày.

## Build và kiểm tra

```
python3 build/build.py            # 페이지 + assets/panels.js
python3 build/check_numbers.py    # 본문 숫자 검산
python3 build/make_og.py          # 공유 미리보기
python3 build/make_requests.py    # 그림 요청 꾸러미(docs/*.zip)
python3 build/check_pages.py      # 390px·1280px 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py   # 연습장 미션 판정 (로컬 서버 8765)
```

154 bức tranh (bìa 12 · nội dung 36 · tự làm 36 · bài tập 54 · thất bại và bản sửa 16) được tạo bằng Genspark và đặt vào `assets/img/{tên}.webp`. Khi chưa có tranh, sẽ hiện ô 'Đang chuẩn bị tranh'; trang và thí nghiệm vẫn hoạt động không cần tranh.
