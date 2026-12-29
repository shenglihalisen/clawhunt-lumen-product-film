# 参考成品实现对照 / Reference Implementation Map

| 原始需求 | 实现位置 |
|---|---|
| R1 1280×720 / 30 s / 五镜分镜 | `index.html` `<canvas id="cv" width="1280" height="720">`；`film.js` `W/H/DUR`、`CHAPTERS` |
| R2 纯函数渲染 `drawFrame(t)` 与 `sceneIndexAt(t)` | `film.js` `drawFrame()`、`sceneIndexAt()`、`drawS1..drawS5()` |
| R3 分镜淡入 / 淡出 | `drawFrame()` 中 `fin`（320 ms）与 `tail`（260 ms 背景遮罩） |
| R4 开场（字母、下划线、副标、底注） | `drawS1()` |
| R5 产品亮相（机身组滑入、光锥、卖点、胶囊） | `drawS2()` |
| R6 激光光源（径向光晕、1080P、三枚胶囊） | `drawS3()` |
| R7 梯形校正（四角插值 + 5×5 双线性网格 + 勾选行） | `drawS4()` |
| R8 参数与售价（2×2 规格卡、价格、CTA） | `drawS5()` |
| R9 控件、时间轴、分镜面板、键盘、导出、URL 参数 | `#btn-play` `#btn-reset` `#scrub` `#speedRow` `#chapterList` `#btn-export`、`keydown`、`URLSearchParams`、`window.__app` |
| R10 交付结构 / 授权 | 仓库根 `README.md`、`rubric.md`、`PROVENANCE.md`、`LICENSE`、`tools/`、`evidence/` |

## 运行

直接双击打开 `index.html`，或在 `solution/` 目录执行 `python -m http.server 8000` 后访问 `http://127.0.0.1:8000/`。
另附 URL：`?t=12000` 定格、`?clean=1` 纯净 1280×720 帧、`?diag=1` 诊断。
