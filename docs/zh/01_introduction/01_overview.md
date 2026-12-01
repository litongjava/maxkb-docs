# 项目与验收范围

MossKB 包含 Java 后端 `java-mosskb` 与前端 `java-mosskb-ui`。文档随已完成的功能更新，不代表 MaxKB 全功能已对齐。

## 如何阅读验收记录

### 模拟接口验证

固定素材用于检查协议、附件权限、页面展示和下载，不能证明真实模型效果。

### 真实供应商验证

实际调用仅证明文中指定模型、参数与输入的结果，不扩大为所有供应商和模型均通过。

## 当前参考基线

MaxKB v2 源码基线为 `649c9b995`，更新日期 2026-12-02。知识库工作流、完整工具体系、企业功能等仍有缺口。

## 文档构建

在 `mosskb-docs` 目录执行 `pnpm install --frozen-lockfile`、`pnpm docs:build`。构建产物位于 `docs/.vitepress/dist`，采用根路径，可用于 `docs.mosskb.cn`；当前只生成本地产物，未部署或更改远程仓库。

构建同时检查内部页面、标题锚点和资源链接。`pnpm docs:dev` 启动本地开发，`pnpm docs:preview` 预览构建产物。
