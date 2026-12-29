# LUMEN ONE · 30 秒产品介绍片（Canvas 2D 逐帧）

![首屏截图](evidence/shot_1440.png)

![768px](evidence/shot_768.png) · ![390px](evidence/shot_390.png)


给虚构的「LUMEN ONE 便携投影仪」做的一支 30 秒产品片。没有视频素材，也没有动画库——整支片子是 `drawFrame(t)` 在 1280×720 画布上一帧一帧画出来的。给定 `t`（毫秒）一定得到同一帧，所以能定格、能抽帧、能逐帧比对。

## 怎么播

双击 `solution/index.html`，或者 `cd solution && python -m http.server 8000`。

- `?t=12000`：定格到 12 秒，不自动播放
- `?clean=1`：只看画面，1280×720 原尺寸（分镜参考帧就是这么截的）
- `?diag=1`：页脚输出诊断 JSON

## 里面有什么

- `task/brief.md` —— 需求书（三轮：分镜与确定性 → 五镜画面 → 控制与交付）
- `inputs/tokens.json` —— 颜色、5 个分镜的起止时间、分镜采样点、缓动定义
- `inputs/design/spec.md` —— 每个分镜的动画参数；`inputs/design/reference.png` 是 1440×900 整页截图
- `inputs/storyboard/s1..s5.png` —— 5 张 1280×720 分镜参考帧
- `solution/` —— `index.html` + `styles.css` + `film.js`（原生 JS，Canvas 2D，无依赖）
- `rubric.md`、`tools/verify.py`

## 五镜

| # | 时间 | 内容 |
|---|---|---|
| 1 | 0–4.5 s | 网格底纹，LUMEN 五个字母逐个上浮，横线展开 |
| 2 | 4.5–11 s | 机身、镜头环、光锥从右滑入，三条卖点依次出现 |
| 3 | 11–19 s | 径向光晕 + 「1080P」大字 + 三枚规格胶囊 |
| 4 | 19–25 s | 5×5 梯形网格由斜校正成正（双线性插值），右侧两条特性 |
| 5 | 25–30 s | 2×2 规格卡、¥2,499、现已开售，末尾淡回背景 |

## 实测

| 项 | 结果 |
|---|---|
| `python tools/verify.py` | 79/79 |
| 5 张分镜帧 vs `?clean=1&t=` 实拍 | 相似度全部 1.0000 |
| 时间轴 / 缓动 Python 复算 | `sceneIndexAt` 11 个采样点一致；缓动差 < 1e-9 |
| `?clean=1&t=14000` 两次加载 | 截图 SHA 一致（1e424a1f1df8d2eb…） |
| 390 / 768 / 1440 视口 | 无横向滚动 |

## 说明

- 画面只依赖 `t`：不用随机数、`Date.now()`、CSS 动画或定时器。`sceneIndexAt(t)` 按 tokens 的区间取镜，`t ≥ 30000` 停末镜。
- 缓动只有两条：easeOutCubic 和 easeInOutCubic，参数写在 spec 里。
- 分镜之间：320 ms 淡入，260 ms 背景遮罩淡出。
- `?clean=1` 会把外框全藏掉、画布固定 1280×720，方便截帧。

> 逐条验收自查：[ACCEPTANCE.md](ACCEPTANCE.md)

## 已知边界

- 分镜参考帧只取每镜一个采样时刻（s1–s5 各 1 帧），不是逐帧录像。
- 字体使用系统字体栈，不同系统字形可能略有差异。
- 导出当前帧为 PNG；未做视频编码导出。

## 授权

MIT。片中文字、分镜、代码、参考帧均为原创；LUMEN ONE 是虚构产品。详见 `PROVENANCE.md`。

---

**English.** LUMEN ONE is a 30-second product film for a fictional pocket projector, drawn frame by frame on a 1280×720 Canvas 2D by one pure `drawFrame(t)` function — five scenes, no randomness, nothing time-dependent outside `t`. `?t=` freezes any millisecond, `?clean=1` gives the raw 1280×720 frame, and `python tools/verify.py` compares the five storyboard stills pixel-wise (79/79). MIT.
