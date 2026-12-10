# MCP stdio 传输接入

MCP 节点原先只支持 Streamable HTTP 和旧版 SSE。现在同一份 `mcp_servers` 配置可以声明 `stdio` 传输：MossKB 启动配置中的本地命令，通过标准输入输出与 MCP 服务交换按行分隔的 JSON-RPC 消息。

## 配置

在 MCP 设置里增加一个服务：

```json
{
  "local": {
    "transport": "stdio",
    "command": "your_mcp_server",
    "args": ["--stdio"],
    "env": {
      "EXAMPLE_TOKEN": "value"
    }
  }
}
```

- `command` 必填，且只按可执行文件加参数列表启动，不经过 shell。
- `args` 最多 64 项，每项最多 4096 个字符。
- `env` 可选，最多 64 项，只覆盖这个子进程的环境变量。

保存和发布时会校验命令与参数；运行工作流时启动子进程，完成初始化、工具列表和工具调用，结束后关闭标准输入并终止进程。

### 协议细节

- 客户端发送 `initialize`，读取服务返回的协议版本，再发送 `notifications/initialized`。
- 请求和响应都是一行一个 JSON 对象；响应按 `id` 匹配，单条消息上限 2 MiB。
- 服务标准错误会被持续读取并丢弃，避免子进程写满管道后阻塞；当前不会把 stderr 展示到执行详情。
- 请求超时 60 秒，超时后终止本次等待；子进程在客户端关闭时先正常结束，2 秒后仍未退出才强制结束。

## 安全边界

`stdio` 会在 MossKB 后端所在机器上启动配置里的命令，权限与后端进程相同。只应配置可信的本地 MCP 服务；远端不可信服务请继续使用 HTTP 或 SSE。当前没有命令白名单、工作目录限制或容器隔离。

## 验证

新增的单元测试用本机 `java` 启动一个按行响应的假 MCP 服务，完成 `initialize`、`tools/list` 和 `tools/call`，并检查缺少 `command` 的配置被拒绝。运行：

```bash
mvn -pl mosskb-business -Dtest=WorkflowMcpTest test
```

本次结果是 4 个测试全部通过。尚未用真实第三方 stdio MCP 服务做浏览器工作流验收，也没有实现进程崩溃后的自动重启或工具列表缓存。
