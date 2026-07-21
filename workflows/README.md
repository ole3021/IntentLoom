# Workflows

`workflows/` 保存与 `@intentloom/runtime` Workflow Engine 兼容的声明式 YAML。
当前定义直接来自 [`.internal/CORE.md`](../.internal/CORE.md)：

- `intent-to-application.workflow.yaml`：Intent Capture、Business Design、
  Technical Design、Delivery、Assembly、Governance 六阶段主生命周期；
- `delivery.workflow.yaml`：Planning、Test Design、RED、Implementation、GREEN、
  Refactor、Validation 七阶段交付生命周期。

当前 Engine 只支持通过 `next` 表达的线性执行，不支持嵌套 Workflow、条件分支、
重试或恢复。主流程的 Delivery Stage 由 `delivery-agent` 执行，详细输入输出由
`delivery.workflow.yaml` 定义；`failed` 和 `suspended` 由 Agent execution result
直接返回，不在 YAML 中声明不可执行的伪分支。

每个 Stage 的 `agent` 必须解析到 [`agents/`](../agents/) 中同名的 Prompt
Package。Planning 由 `planning-agent` 负责，其余 Delivery 子阶段由
`delivery-agent` 负责。
