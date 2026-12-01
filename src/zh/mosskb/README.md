# MossKB 工作流

这里记录 Java MossKB 已实现功能的操作方法与实际验收范围，边开发边补充截图。尚未完成 MaxKB 全功能对齐，不能把菜单或模拟接口通过视为所有供应商效果已验收。

- [文生视频与图生视频](./video-generation.md)：模型配置、首尾帧、异步任务、认证播放下载，以及百炼北京真实验收。
- [图片生成](./image-generation.md)：Base64 或远程 URL 响应、附件保存、JPEG/WebP 预览下载与实际截图。

本文档对应 `java-mosskb` 与 `java-mosskb-ui`，参考 MaxKB v2 源码基线 `649c9b995`（2026-12-02 更新）。截图来自 dsb 实际页面，模拟素材与真实供应商结果分别标注。原有搜索 API 文档保留在中文首页。
