# 多模态工作流导读

先在模型管理中配置相应类型，再创建高级编排应用，连接开始节点与所需的多模态节点。

## 生成能力

- [文生视频与图生视频](./01_video_generation.md)：模型参数、首尾帧、异步任务、认证播放下载及真实验收。
- [视频生成任务重启恢复](./08_video_task_recovery.md)：任务落库、心跳、后台接管与写回原问答记录。
- [图片生成](./02_image_generation.md)：Base64/URL 响应、格式识别、私有附件及 JPEG/WebP 页面验收。

## 验收说明

[图片与视频理解](./03_visual_understanding.md)记录百炼真实调用、用量、执行详情，以及视频运动细节漏判的限制。

[重排节点真实供应商验收](./04_rerank_real.md)记录百炼 `gte-rerank-v2` 的原生协议、实际相关度与执行详情。

[图片生成节点真实供应商验收](./05_image_generation_real.md)记录百炼 `wanx2.1-t2i-turbo` 的异步任务、附件保存与实际出图。

[语音合成与识别节点真实供应商验收](./06_speech_real.md)记录百炼 `qwen3-tts-flash` 合成 WAV、`qwen3-asr-flash` 识别同一段音频的完整往返。

[MCP stdio 传输接入](./07_mcp_stdio.md)记录本地命令配置、按行 JSON-RPC 协议、安全边界和单元测试结果。

每篇分别列出模拟与真实结果。截图来自 dsb 实际运行页面，未验收项目保持明确标注。
