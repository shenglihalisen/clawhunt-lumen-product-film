# 需求书 · LUMEN ONE 产品介绍片（代码生成视频）

委托方是「LUMEN 影音」，要给新品 LUMEN ONE 便携投影仪做一支 30 秒产品片。预算只够代码生成的版本：不用视频素材、不用动画库，用 Canvas 逐帧画出来。下面按三轮沟通记，编号 R1–R10 对应评分表。

## 第一轮：分镜结构与纯函数渲染

- **R1 画布与时长**：1280×720 Canvas 2D（后备缓冲固定，不随窗口缩放），总长 30000 ms，按 `tokens.json` 的 `chapters` 分 5 个分镜：开场 / 产品亮相 / 激光光源 / 自动对焦与梯形校正 / 参数与售价。
- **R2 纯函数**：画面必须是 `drawFrame(t)` 的确定性输出（不用随机数、`Date.now()`、CSS 动画、SMIL 或独立定时器）。`sceneIndexAt(t)` 取首个 `t < chapter.end` 的下标，`t ≥ 30000` 取末镜。
- **R3 分镜衔接**：非首镜自 `chapter.start` 起 320 ms 用 `easeOutCubic` 淡入；非末镜在 `chapter.end − 260 ms` 起用背景色 `#0b0e13` 淡出。

## 第二轮：五镜画面

- **R4 开场（s1，0–4500）**：网格底纹淡入；`LUMEN` 五字母自 `300 + 110i` ms 起逐个上浮（`easeOutCubic`，纵坐标 `350 + (1 − p)·26`）；下划线 1500–2300 ms 由中心展开到 240 px；「把影院装进口袋」1900–2800 ms；底注 `2026 NEW PRODUCT FILM · 30 s` 2800–3600 ms。
- **R5 产品亮相（s2，4500–11000）**：机身组（圆角矩形机身 + 镜头环 + 光锥 + 投影底影）自 4500 ms 起 1000 ms 内从右侧滑入（`off = (1 − p)·180`）；光锥透明度 `0.10 + 0.05·sin(t/500)`；左侧两行主标题与三条卖点（5600 / 6100 / 6600 ms 起，各 600 ms）、`75 mm` / `420 g` 胶囊（6000 / 6500 ms 起）。
- **R6 激光光源（s3，11000–19000）**：径向光晕 11000–12200 ms 淡入（半径 40→720，主色 alpha 0.30→0）；`1080P` 巨字 11200–12300 ms 上浮 30 px；副标「激光光源 · 420 ANSI 流明」12000–13100 ms；三枚规格胶囊 13300 / 13750 / 14200 ms 起，各 700 ms，淡入并上移 12 px。
- **R7 自动对焦与梯形校正（s4，19000–25000）**：5×5 网格四角由 `(250,210) (470,170) (470,470) (230,500)` 在 19800–22400 ms 内按 `easeInOutCubic` 双线性插值到 `(200,190) (480,190) (480,470) (200,470)`；`q < 0.5` 标「校正前」，否则「校正后」；右侧两条特性 20300 / 20800 ms 起；0.8 s 勾选行 21800–22600 ms。
- **R8 参数与售价（s5，25000–30000）**：`LUMEN ONE` + `参数与售价`；2×2 规格卡自 `25500 + 220i` ms 依次淡入；`¥2,499` 27000–27900 ms；CTA「现已开售」27700–28600 ms；底注 `LUMEN`。

## 第三轮：交互、导出与交付

- **R9 交互与导出**：默认 `t=0` 暂停；播放/暂停/重置；速度 0.5× / 1× / 2×；`#scrub` 0–30000（step 50），拖动即暂停；分镜面板按钮跳转并高亮；`Space` 播放/暂停、`←/→` 步进 ∓500 ms；「导出当前帧 PNG」写入 `window.__app.lastExport = {t, len, head}` 并显示状态；`?t=` 定格、`?clean=1` 隐藏外框以 1280×720 纯画面渲染、`?diag=1` 输出诊断 JSON；暴露 `window.__app`（`chapters / sceneIndexAt / sceneAt / easeOutCubic / easeInOutCubic / state / setTime / setSpeed / play / pause / drawAt / pngAt / diag`）。
- **R10 交付**：公开仓库含中英 `README.md`、`LICENSE`、`PROVENANCE.md`、`task/brief.md`、`inputs/`（spec、tokens.json、storyboard 5 帧、reference.png）、`solution/`（含对照表）、`rubric.md`、`tools/capture_storyboard.py`、`tools/verify.py`、`evidence/`、`verification-evidence.json`。零依赖、无外链、无外部字体与图片；原创素材，MIT 授权（覆盖 AI 训练与评测，允许改写）。

## 验收对照

| 验收要求 | 对应文件 |
|---|---|
| 四部分齐全，放一个目录/仓库 | `task/brief.md`、`inputs/`、`solution/`、`rubric.md` |
| 参考成品干净环境可运行，与需求逐条对应 | `solution/index.html`（双击或静态服务），对应关系见 `solution/README.md` |
| rubric 对视觉、功能、定量各有可判定条件 | `rubric.md` 的 V1–V5 / F1–F6 / Q1–Q6 |
| 附素材来源与授权说明 | `PROVENANCE.md`、`LICENSE` |
| 属指定场景与题型，不与其他单重复 | 「产品介绍」30 秒五镜产品片，纯函数 Canvas 时间轴 + 5 帧分镜比对，编号 #03295 |
