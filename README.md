# MossKB 文档

基于 VitePress 1.6.4。执行 `pnpm install --frozen-lockfile` 后，使用 `pnpm docs:dev`、`pnpm docs:build` 或 `pnpm docs:preview`。

源码位于 `docs/`，产物位于 `docs/.vitepress/dist/`。构建会验证本地页面、锚点和资源链接，适用于根路径部署到 `docs.mosskb.cn`；仓库远程地址及线上部署未自动变更。

目录遵循“部 ⊃ 章 ⊃ 篇 ⊃ 节”：部、章在 `docs/.vitepress/config/sidebar-zh.json` 中组织；章使用 `zh/NN_topic/readme.md` 导读；篇标题来自 H1；节来自正文 ##/###，由 VitePress 同一解析器生成锚点，所有层级默认展开。
