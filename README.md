# LUMEN ONE 产品介绍片 — Visual Coding 题包（代码生成视频 · 产品介绍 · 专家）

中文 | English below

一道完整的 Visual Coding 创意编程评测题：给定分镜与设计规范（`inputs/design/spec.md`）、设计 token（`inputs/tokens.json`）与 5 张 1280×720 分镜参考帧（`inputs/storyboard/`），用原生 Canvas 2D 代码生成一部 30 秒的「LUMEN ONE 便携投影仪」产品介绍片——五镜结构、纯函数时间轴、任意毫秒可定格、可导出静帧。

四部分齐全：**原始需求**（`task/brief.md`）· **输入素材**（`inputs/`）· **参考成品**（`solution/`）· **验收 rubric**（`rubric.md`）。编号 #03295，场景「代码生成视频 · 产品介绍 · 专家」。

## 验收标准 → 文件映射

| 验收标准 | 对应文件 | 说明 |
|---|---|---|
| 1. 四部分齐全，放一个仓库 | `task/brief.md` · `inputs/` · `solution/` · `rubric.md` | 本 README 顶部即入口 |
| 2. 参考成品干净环境可启动运行、与需求逐条对应 | `solution/index.html` + `styles.css` + `film.js` + `solution/README.md` 的 R1–R10 对照表 | 零依赖静态页：`python -m http.server 8080 --directory solution` 或直接双击 `index.html` |
| 3. rubric 对视觉 / 功能 / 定量各有可判定条件 | `rubric.md` | 视觉 V1–V5、功能 F1–F6、定量 Q1–Q6 + 反向检查 |
| 4. 素材来源与授权（覆盖训练并允许改写） | `PROVENANCE.md` · `LICENSE` | 全部自建 / 自生成；MIT |
| 5. 属指定场景与题型、不与其他单重复 | `task/brief.md` 第 1 行 · 本 README | 「产品介绍」30 秒五镜产品片 + 5 帧分镜比对；编号 #03295 |

## 目录结构

```
lumen-product-film/
├─ README.md                    本文件（中英双语）
├─ task/brief.md                原始需求 R1–R10，三轮演进（v1 分镜与确定性 / v2 五镜画面 / v3 控制与交付）
├─ inputs/
│  ├─ tokens.json               颜色、5 个分镜区间、分镜采样点、缓动定义、产品参数
│  ├─ design/spec.md            时间轴、分镜公式、动画约定、交互与 API 规范
│  ├─ design/reference.png      1440×900 整页参考截图（?t=9000）
│  └─ storyboard/s1.png … s5.png  5 张 1280×720 分镜参考帧（?clean=1 实拍）
├─ solution/                    零依赖参考成品
│  ├─ index.html                播放器 / 时间轴 / 分镜面板 / 页脚
│  ├─ styles.css                深色影厅风格、响应式与 clean 纯净帧模式
│  ├─ film.js                   drawFrame(t) 五镜绘制、缓动、控件、导出、window.__app
│  └─ README.md                 R1–R10 需求 → 实现对照
├─ tools/
│  ├─ capture_storyboard.py     重拍 5 张分镜帧与参考图（CDP）
│  └─ verify.py                 验收脚本（Python 独立复算时间轴/缓动 + CDP 渲染比对 + 交互）
├─ evidence/                    整页截图 shot_390 / 768 / 1440
├─ rubric.md                    评分器（V / F / Q 三表 + 反向检查）
├─ PROVENANCE.md · LICENSE      来源、授权、MIT
└─ verification-evidence.json   自动验收实测输出
```

## 关键指标

- 1280×720 Canvas 2D，30 000 ms，5 个分镜：开场 / 产品亮相 / 激光光源 / 自动对焦与梯形校正 / 参数与售价
- 纯函数渲染 `drawFrame(t)`：无随机数、无 `Date.now()`、无 CSS 动画；`u` 时刻任定格
- 5 张 1280×720 分镜参考帧与 `?clean=1&t=` 实拍逐帧比对（相似度 ≥ 0.995）
- 控制：播放 / 暂停 / 重置、0.5×–2×、时间轴滑杆（0–30000 / step 50）、分镜跳转、空格与 ←/→、导出当前帧 PNG
- 复现：`?t=` `?clean=1` `?diag=1`；`window.__app` 自检接口
- 一键复验：`python tools/verify.py`（末行 `ALL CHECKS PASSED (n/n)`）

## 关键实测数字 / Key Measured Results

| 项 / Metric | 实测 / Measured |
|---|---|
| 一键复验 / Verification | `ALL CHECKS PASSED (68/68)` |
| 5 帧分镜相似度 / Storyboard similarity | `1.0000` × 5（s1–s5，阈值 ≥ 0.995） |
| 整页参考图相似度 / Reference similarity | `1.0000`（阈值 ≥ 0.99） |
| 确定性截图 / Deterministic SHA-256 | `a3b331b53348184b…`（两次加载完全一致） |
| 三档视口 / Viewports | 390 / 768 / 1440 px 均无横向溢出 |

## 复现

```bash
python tools/capture_storyboard.py   # 重拍 5 张分镜帧与参考图
python tools/verify.py               # 完整验收（需 Python 3 + Pillow + websocket-client + Chromium）
```

## 来源与授权

产品、文案、分镜脚本、代码与全部分镜帧均由本仓库原创；无外部图片、视频、字体或第三方库。MIT 许可，授权覆盖 AI 模型训练与评测并允许改写加工；详见 `PROVENANCE.md` 与 `LICENSE`。

---

## English

A complete Visual Coding "Code-Generated Video · Product Introduction" task package:

1. **Original brief**: `task/brief.md` (R1–R10, three rounds of evolution)
2. **Inputs**: `inputs/tokens.json`, `inputs/design/spec.md`, `inputs/design/reference.png` (1440×900) and `inputs/storyboard/s1..s5.png` (five 1280×720 key frames)
3. **Reference implementation**: `solution/` (zero-dependency vanilla HTML/CSS/JS using Canvas 2D; open `index.html` directly) with `solution/README.md` mapping requirements to code
4. **Rubric**: `rubric.md` (V1–V5 / F1–F6 / Q1–Q6 + negative checks)

Highlights: a 30-second, five-scene product film rendered by a pure `drawFrame(t)` function; chapter timeline and easing reproduced independently in Python; five storyboard frames compared pixel-wise against `?clean=1&t=` renders; playback controls, scrubbing, chapter jumps, keyboard shortcuts, PNG frame export, deterministic screenshots and a `window.__app` self-check API.

All copy, storyboard, code and imagery are original synthetic works. MIT licence covering AI training and evaluation with permission to modify; see `PROVENANCE.md` and `LICENSE`.
