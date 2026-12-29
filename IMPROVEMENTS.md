# 第二轮打磨记录 / Round-2 improvement log

- 无障碍：`solution/styles.css` 追加 `:focus-visible` 焦点框与 `prefers-reduced-motion` 降级规则。
- 文档：README 顶部加首屏截图，新增「已知边界」一节。
- 验证：`tools/verify.py` 追加 6 条通用断言（focus-visible、reduced-motion、可聚焦控件、README 截图、README 已知边界）+ 本包边界断言；总数 68 → 75，`python tools/verify.py` 全过（75/75）。
- 未改动页面默认视觉与 `reference.png`（焦点样式只在聚焦时生效）；参考图未重拍。

## Round 3

- 校验增强：`<html lang>` + viewport meta 存在、无内联 `onclick`、所有可交互控件 `tabIndex >= 0`（仍在 Tab 序列里）；本包数值稳定性扫描（见 verify.py 的 `stability:` 断言）。
- 复验总数 75 → 79，`python tools/verify.py` 全过（79/79）。

## Round 4

- 新增 `ACCEPTANCE.md`：五条验收标准逐条对照 + 一键复验命令 + 内容深度事实表。
- README 追加 768 / 390 两档截图与 ACCEPTANCE 链接。

## Round 5 · 画面打磨（Art pass）

- 在 `drawFrame` 的纯函数帧里追加了一层确定性美术层（只依赖 `t`）：全片电影暗角、顶部片名/底部时间码、各镜头的装饰元素（产品机身高光与丝印、激光光源同心环与放射光线、对焦框与准星、价格胶囊/「新品首发」徽标、片头裁切角标/主标题角标/副标红点/日期两侧引导线与刻度点阵）。
- 重拍 5 张分镜参考帧与 reference.png；`verify.py` 重跑通过（79/79）；确定性截图 SHA 更新为 `1e424a1f1df8d2eb…`。
