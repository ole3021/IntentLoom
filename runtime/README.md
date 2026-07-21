# Runtime

`@intentloom/runtime` 负责加载、校验和执行 IntentLoom 的声明式定义。Artifact
模板位于 [`governance/templates/`](../governance/templates/)，Workflow 位于
[`workflows/`](../workflows/)；Runtime 不硬编码 `user-intent`、
`intent-specification` 或任何业务阶段。

当前执行链路：

```text
YAML definition
  -> YAML.parse
  -> Zod structural validation
  -> semantic validation
  -> WorkflowEngine
  -> AgentExecutor
  -> ArtifactRepository
```

Agent Prompt Package 的加载链路：

```text
agents/<agent-id>/agent.yaml
  -> Zod manifest validation
  -> referenced Markdown loaded as opaque text
  -> Identity / Constraints / Instructions / Examples / Knowledge
  -> current Workflow / Artifacts / user input
  -> composed model prompt
```

## 组件

- `src/artifacts/`：统一 Artifact schema、loader、语义校验和 repository contract。
- `src/workflows/`：Workflow schema、loader、引用与可达性校验，以及顺序执行引擎。
- `src/agents/`：Agent Manifest schema、Prompt Package loader、prompt composer，以及 Workflow Engine 与 Agent 实现之间的替换边界。
- `src/shared/`：通用 YAML loader 和校验错误格式化。

Artifact 内容使用按类型分组的 `sections`：

```yaml
sections:
  goal:
    - id: goal-001
      text: 一个目标
  acceptance:
    - id: acceptance-001
      text: 一个验收结果
```

statement 只包含 `id`、`text` 和可选 `attributes`，不重复声明 `type`。Zod
负责字段、类型、枚举与严格对象结构。独立的语义验证负责：

- Artifact statement ID 的跨 section 唯一性及 `<section>-<sequence>` 一致性；
- Stage 与 terminal state ID 唯一性；
- `next` 目标、Artifact 引用和 Workflow 输出类型；
- Stage 可达性、循环以及对尚未产生的 Stage output 的引用。

Workflow Engine 会再次验证输入和 Agent 输出 Artifact，校验声明类型，保存 Stage
输出，并在 success、failure 或 suspended 状态停止。它不理解 Agent 内部使用了哪些
Skill，也不负责 Compiler、AST、条件分支、并行、恢复或持久化数据库。

Agent loader 只解析 `agent.yaml`，不会解释 Markdown 的标题、段落或语义。它会拒绝
绝对路径、越过 `agents/` 根目录的引用、缺失文档，以及目录名与
`metadata.name` 不一致的 Package。

## 校验

```sh
bun run --cwd runtime check
```
