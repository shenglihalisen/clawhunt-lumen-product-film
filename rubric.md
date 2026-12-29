# 验收 Rubric · LUMEN ONE 产品介绍片（代码生成视频）

> 每项均为可判定「是 / 否」的达标条件；复验命令 `python tools/verify.py`。

## 视觉 V1–V5

| ID | 判定条件 | 验证位置 |
|---|---|---|
| V1 | 画布后备缓冲恒为 1280×720；页面默认 `t=0` 暂停，画面为 s1 开场网格 | `verify.py` canvas / default state checks |
| V2 | 五张分镜关键帧（s1–s5）以 `?clean=1&t=<storyboard.t>` 渲染，截图与 `inputs/storyboard/s*.png` 相似度 ≥ 0.995 | `verify.py` storyboard similarity checks |
| V3 | `?clean=1` 隐藏页头 / 控件 / 侧栏 / 页脚，画布以 1280×720 铺满视口 | `verify.py` clean-mode check |
| V4 | 1440×900 整页截图与 `inputs/design/reference.png`（`?t=9000`）相似度 ≥ 0.99；三档视口 390/768/1440 无横向溢出 | `verify.py` reference / viewport checks |
| V5 | 暗色主题层次清晰：正文 `#eef3ff`、强调 `#5fe3c0` / `#f5c26b`、描边 `#22314f`（见 tokens.json） | `inputs/tokens.json`、`evidence/shot_1440.png` 目检 |

## 功能 F1–F6

| ID | 判定条件 | 验证位置 |
|---|---|---|
| F1 | 点击播放后 0.6 s 内 `playing=true` 且 `t > 150`；按钮文案变为「暂停」；再点后 `t` 停止增长 | `verify.py` play / pause checks |
| F2 | `#btn-reset` 使 `t=0` 且暂停；`#scrub` 设为 12000 → `t=12000` 暂停，`#nowScene` 为 `S3 · 激光光源`，时间码 `12.00 / 30.00 s`，第 3 个分镜按钮 active | `verify.py` scrub / label / active-chapter checks |
| F3 | 分镜按钮 `data-start="25000"` 点击后 `t=25000`；速度按钮设 2×；`←` 键步进 −500 ms；`Space` 开/关播放 | `verify.py` chapter / speed / keyboard checks |
| F4 | 「导出当前帧 PNG」生成 `data:image/png` data URL（> 20k 字符）并写入 `__app.lastExport`，`#status` 含「已导出帧」 | `verify.py` export check |
| F5 | 控制台错误 0；资源全部来自 `127.0.0.1`；无 `package.json` / `node_modules` / 外部资源目录 | `verify.py` console / resource / offline checks |
| F6 | `?t=30000` 停在末帧、`?t=99999` 截断到 30000、`?diag=1` 输出可解析 JSON（含 `t, playing, speed, scene, sceneId, clean, scrollWidth, innerWidth, errors`） | `verify.py` clamp / diag checks |

## 定量 Q1–Q6

| ID | 判定条件 | 验证位置 |
|---|---|---|
| Q1 | `window.__app.chapters()` 与 `inputs/tokens.json` 的 `chapters` 深度相等；5 镜连续、0→30000 无空隙 | `verify.py` chapters check |
| Q2 | `sceneIndexAt(t)` 与 Python 独立复算在 11 个采样/边界时刻（0, 4499, 4500, …, 29999, 30000）完全一致 | `verify.py` sceneIndexAt check |
| Q3 | `easeOutCubic` / `easeInOutCubic` 在 7 个采样点与 Python 复算差 < 1e-9 | `verify.py` easing check |
| Q4 | 确定性：`?clean=1&t=14000` 两次独立加载的截图 SHA-256 完全相同；5 张分镜截图互不相同 | `verify.py` determinism checks |
| Q5 | 时长与截断边界正确：`DURATION = 30000`，`t=30000` 归属第 5 镜（下标 4） | `verify.py` boundary checks |
| Q6 | `python tools/verify.py` 末行 `ALL CHECKS PASSED (n/n)` | `verification-evidence.json` |

## 反向检查

- 若任一帧使用随机数、`Date.now()`、CSS 动画或非确定性字体回退导致两次渲染不一致，判否。
- 若分镜区间与 `inputs/tokens.json` 不一致或存在空隙/重叠，判否。
- 若页面依赖外链字体、CDN、图片或视频素材，判否。
- 若分镜参考帧与参考成品截图不一致，或复验脚本以硬编码假断言代替真实渲染比对，判否。
