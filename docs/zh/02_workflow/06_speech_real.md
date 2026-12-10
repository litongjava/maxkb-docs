# 语音合成与识别节点真实供应商验收

语音合成节点把文本变成音频并保存为会话附件，语音识别节点读取音频附件并返回文字。以下记录来自 2026-12-10 百炼北京 `qwen3-tts-flash` 与 `qwen3-asr-flash` 的实际工作流运行，不是模拟接口或固定素材。

## 配置

在「系统 → 模型」中分别创建两个百炼模型：

- 语音合成：模型类型 `TTS`，模型 ID `qwen3-tts-flash`。
- 语音识别：模型类型 `STT`，模型 ID `qwen3-asr-flash`。
- 两者 API 域名都使用 `https://dashscope.aliyuncs.com/api/v1`。
- 保存时系统按模型类型实际合成一段测试语音或识别一段静音 WAV，失败会直接阻止保存。

创建工作流应用：

- 语音合成应用连接「开始 → 语音合成 → 回复」，朗读文本引用开始节点的用户问题，回复节点引用语音合成节点的返回内容。
- 语音识别应用连接「开始 → 语音识别 → 回复」，音频来源选择开始节点的 `audio` 附件，并在应用基本信息中允许上传音频文件。
- 两个节点都在参数中设置音色。合成节点默认音色为 `Cherry`，中文文本会自动使用 `language_type=Chinese`。

### 协议差异

百炼的 OpenAI 兼容地址没有 `/audio/speech` 和 `/audio/transcriptions` 路由，直接调用会返回 404。MossKB 在供应商为百炼时改用原生多模态接口 `/api/v1/services/aigc/multimodal-generation/generation`：

- 合成请求在 `input.text` 中传文本，返回 `output.audio.url` 或 `output.audio.data`，再下载并校验 WAV、MP3 或 M4A 文件头。
- 识别请求把音频转成 Data URI 放进 `input.messages`，从 `output.choices[0].message.content` 读取文本。
- 其他供应商仍使用 OpenAI 兼容的语音接口。

## 验收结果

在语音合成对话页输入「你好，这是百炼语音合成验收。」，页面返回可播放的音频控件，文件保存为 `generated-audio.wav`，大小为 **134,444 字节**，响应类型 `audio/wav`，文件头为 `RIFF/WAVE`。执行详情中语音合成节点耗时 **1.00 秒**。

![百炼真实语音合成结果](/assets/workflow-real-tts.png)

### 执行详情

![语音合成执行详情](/assets/workflow-real-tts-details.png)

把这段生成的 WAV 上传到语音识别应用，发送「请识别这段音频」，页面返回「你好，这是百炼语音合成验收。」，与合成时的原文完全一致。执行详情中语音识别节点耗时 **0.62 秒**。

![百炼真实语音识别结果](/assets/workflow-real-stt.png)

### 执行详情

![语音识别执行详情](/assets/workflow-real-stt-details.png)

这次验收同时验证了合成产物能被识别节点直接读取，覆盖 WAV 格式识别、附件上传、会话权限和文本回显。

## 验收依据

- 语音模型保存时的连接校验实际调用了百炼接口。
- 合成音频的字节数、响应类型和文件头从下载后的附件读取；页面耗时从执行详情读取。
- 识别文本与合成原文逐字比对一致。
- 本次只覆盖百炼 `qwen3-tts-flash` 与 `qwen3-asr-flash` 的单次中文往返，不能据此推断其他音色、其他语言、长音频、并发调用或跨团队模型授权均已通过。
