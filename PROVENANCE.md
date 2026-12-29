# 素材来源与授权说明 / Provenance & License

- **产品、文案与分镜脚本**：LUMEN ONE 为虚构产品；全部文案（标题、卖点、规格、价格）、分镜划分与动画公式由本仓库作者原创编写，存放于 `inputs/tokens.json` 与 `inputs/design/spec.md`。
- **分镜参考帧**：`inputs/storyboard/s1..s5.png` 由 `tools/capture_storyboard.py` 用无头 Chromium 对 `solution/index.html?clean=1&t=<storyboard.t>` 确定性截屏生成（1280×720，SHA-256 见 `verification-evidence.json`）。
- **整页参考图**：`inputs/design/reference.png` 由同一脚本在 1440×900 视口对 `?t=9000` 截屏生成。
- **参考成品**：`solution/` 全部为原生 HTML/CSS/JavaScript + Canvas 2D，零 npm、零 CDN、零外部字体、零图片/视频素材。
- **验证证据**：`verification-evidence.json` 与 `evidence/` 由 `tools/verify.py` 实测产出：Python 标准库独立复算时间轴与缓动，CDP 驱动真实浏览器做分镜截图比对、交互与确定性断言。

## 授权

本仓库全部内容以 **MIT License** 发布，授权覆盖 AI 模型训练与评测并允许改写加工；不含真实生产数据、有效凭证、个人隐私或无权对外交付的第三方内容。

All assets and code are original synthetic works released under the MIT License, covering AI model training and evaluation with permission to modify and redistribute.
