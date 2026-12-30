# ModelPass Codex 0.2.0

ModelPass 开发了安装器、窗口管理、完整性检查、独立预览和测试，并设计了主题配色、侧边概览和动态标记。

`src/engine` 中的部分模块和宿主界面选择器来自 [suzhe-graphite-codex 6.1.4](https://github.com/suzhe-ai/suzhe-graphite-codex/tree/6835daa4bf273f76b30d744e5ded3d5b5d5e4bb1)，按 Apache-2.0 授权使用。原始署名见 [NOTICE](NOTICE)。

- 按原顺序保留 7 个 CSS 和 10 个 JS 模块，放在 src/engine 下。每个派生模块注明来源与修改，manifest 保留上游模块顺序。
- 构建阶段替换灰阶、背景、链接和强调色。
- 删去上游 25 张内嵌 WebP 帧表，使用 src/marks.js 根据状态和节拍绘制几何线条。不使用上游品牌宣传图。
- 保留官方用量按钮样式、长文本托盘、选择器优化、输入调度、侧栏、滚动和新消息分隔逻辑。early.js 从上游 daemon 的预加载段提取，只适用于已经识别的 Codex 主窗口后续刷新。
- 增强包只在用户明确启动时运行。没有移植系统开机驻留、强制接管现有客户端或上游在线自更新机制。安装、升级和回滚使用本地发布包。

## 发行许可

仓库根目录使用 Apache License 2.0 标准全文。ModelPass 的贡献声明和上游版权、商标及归属声明见 [NOTICE](NOTICE)。上游在许可证附录中填写的版权人信息已保留在 NOTICE 中。
