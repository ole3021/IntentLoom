# IntentLoom

人类确认业务意图，AI 将它编织进软件，并在系统持续演进时维护其语义、实现与验证的一致性。

> IntentLoom 目前处于概念与项目结构设计阶段，目录规范、工件格式和工具接口仍在演进。

## 为什么需要 IntentLoom

AI 已经可以快速生成代码，但长期演进的业务系统真正困难的不是代码产量，而是持续回答并保留这些问题：

- 用户真正希望达成什么？
- 哪些业务规则已经由人确认？
- 一个术语和一条规则由哪个 Context 解释和拥有？
- Web、Mobile、API 等渠道差异是否改变了业务含义？
- 测试和实现是否仍然忠实于原始意图？
- 多次会话、多模型和多人协作后，为什么做出某项决定是否仍可追溯？

IntentLoom 是面向长期演进业务系统的、仓库原生的领域语义与架构治理层。它让人负责业务含义和最终边界，让 AI 在可追溯、可验证的约束内发现问题、提出设计、生成测试并完成实现。

## 核心原则

### Feature-first，渐进发现领域

工作默认从人能够描述的 Business Feature 开始，而不是要求人预先完成完整领域建模。AI 可以从 Feature 中提取概念、规则、结果和实例，并提出 Context 与领域模型建议，但不能替人决定业务事实。

Context 边界、业务术语、规则所有权和最终领域模型必须由人确认。领域模型随着 Feature 增加而逐步形成、修正或拆分。

### 每个事实只有一个权威所有者

IntentLoom 不通过复制更多规格说明解决上下文问题。每项事实只有一个权威位置，其他 Artifact 和文件通过稳定 ID、Revision 与 Digest 建立关系。具体保存位置见下文“IntentLoom 会保存什么”。

### Context、App 与 Contract 是不同维度

- **Context** 按业务语义、规则和决定的所有权划分，不等于服务、包或部署单元。
- **App** 是可独立运行、安装或分发的入口，例如 Web Console、API、Worker、CLI 或 Skills Package；它组装能力但不重新定义业务规则。
- **Contract** 描述 App 或 Context 如何向调用方提供能力，不是业务能力本身。

### 架构服务于语义，而不是目录形式

IntentLoom 使用 DDD、Hexagonal Architecture 和 Ports/Adapters 的核心价值来保持业务边界与依赖方向，但不要求为了形式预建 Aggregate、Port、Event、Adapter 或空目录。结构应随已经确认的需求按需演进。

### 验证必须能追溯到意图

验收失败应能追溯到具体 Feature、Rule、Scenario 和可观察结果。实现不能为了通过测试而删除场景、弱化断言或偷偷改变业务语义；如果业务答案发生变化，应先修改并确认权威意图。

## IntentLoom 会保存什么

IntentLoom 不依赖聊天记录保存项目上下文。需求、设计、实现和验证结果都会形成可引用的 Artifact 或项目文件。

| 内容 | 用途 | 保存位置 |
| --- | --- | --- |
| 用户原始表达与明确技术偏好 | 保留用户实际提出的目标、约束、附件和偏好 | `.intentloom/artifacts/user-intent/<artifact-id>/r<revision>.json` |
| 业务目标、规则、范围和验收结果 | 说明系统在业务上必须实现什么 | `contexts/<context>/specs/<capability>/business-specification.md` |
| 业务术语、不变量和模型所有权 | 说明业务概念的含义以及由哪个 Context 负责 | `contexts/<context>/README.md`、`contexts/<context>/glossary.md` 和 `contexts/<context>/src/domain/` |
| API、Event、CLI、MCP 和 Port 契约 | 说明 Context 或 App 如何向外提供能力 | `contexts/<context>/contracts/` |
| 领域与技术设计 | 说明业务需求如何映射到领域模型、架构和技术实现 | `contexts/<context>/specs/<capability>/technical-specification/` |
| 长期设计决定及原因 | 记录为什么选择某种架构、边界或兼容策略 | `governance/adrs/` 或 `contexts/<context>/decisions/` |
| Requirement、实现、测试和证据之间的关系 | 支持从需求追踪到代码，也支持从代码反查原始需求 | `.intentloom/trace/`；正式交付后归档到 `governance/delivery-records/` |

其中：

- `.intentloom/` 保存一次工作流运行产生的 Artifact、状态和证据，通常不提交 Git。
- `contexts/` 保存已经确认、需要随项目长期维护的业务与技术基线。
- `governance/` 保存项目规则、设计决定和正式交付记录。
- `<context>`、`<capability>`、`<artifact-id>` 等名称是实际项目值的占位符。

## 如何使用 IntentLoom

使用者不需要手动选择 Agent 或逐个调用 Skill。所有请求都从 Intent Agent 进入，再由 Workflow 路由到负责当前阶段的 Agent Package。IntentLoom 会根据当前 Artifact 和 Workflow 状态决定下一步，并在需要业务判断时请求确认。

一次完整交付通常包括：

| 阶段 | 你需要做什么 | IntentLoom 会做什么 | 产生的结果 |
| --- | --- | --- | --- |
| 1. 描述目标 | 用自然语言说明目标、约束、已有文件和技术偏好 | 保存原始输入并识别缺失信息 | User Intent |
| 2. 确认需求表达 | 回答会影响范围或验收结果的问题 | 将自然语言整理为完整、无歧义的需求 | Intent Specification |
| 3. 确认业务规则 | 确认业务目标、范围、规则和验收标准 | 形成不包含领域模型和技术方案的业务规格 | Business Specification |
| 4. 审查技术设计 | 确认 Context 边界、关键设计和技术选择 | 生成领域设计与技术设计，但不写代码 | Technical Specification |
| 5. 执行交付 | 决定是否开始实现，必要时处理设计变更 | 编写测试、实现功能、重构并验证 | Context Implementation |
| 6. 验证应用 | 检查应用是否符合预期 | 组装 Context、构建并验证可运行应用 | Deployable Application |
| 7. 接受交付 | 查看最终结果或处理未通过项 | 审计 Trace、Evidence、ADR、RFC 和所有 Gate | Delivery Record |

如果某个阶段发现信息不足、设计冲突或验证失败，Workflow 会暂停或返回允许的阶段，不会通过修改需求、弱化测试或覆盖历史 Artifact 来继续推进。

## Delivery 阶段如何工作

技术设计确认后，IntentLoom 会进入一个可验证、可回滚的交付流程：

1. **Planning**：把 Technical Specification 拆成最小、可验证的实现计划。
2. **Test Design**：为每个 Business Requirement 设计对应的测试场景。
3. **RED**：先运行测试并证明它因为目标行为尚未实现而失败。
4. **Implementation**：只实现当前计划范围内的功能。
5. **GREEN**：运行目标测试及必要回归，证明实现满足规格。
6. **Refactor**：在行为保持不变的前提下改善代码结构。
7. **Validation**：检查规格、实现、测试、Contract、Trace 和 Evidence 是否一致。

使用者通常不需要逐步操作这些内部阶段，但可以查看每一步产生的 Artifact 和 Evidence，也可以在需要人工判断时暂停、确认或要求修改。

最终 Trace 会建立以下双向关系：

```text
User Intent
↕
Business Requirement
↕
Use Case / Port
↕
Implementation
↕
Test
↕
Evidence
```

因此，既可以从一项业务需求找到对应实现和测试，也可以从一处代码变更反查它来自哪个需求、设计决定和用户输入。

## IntentLoom 不是什么

- 不是让 AI 无约束地生成更多代码的提示词集合。
- 不是要求项目一开始就完成全部 DDD 建模的重型方法论。
- 不是用 Markdown 复制代码和测试已经表达的信息。
- 不是把 Context 强制映射成微服务或 Bun Workspace Package。
- 不是用生成物替代人的业务判断和最终确认。

## 覆盖范围

IntentLoom 连接并治理三个相互关联的领域：

- **Spec-driven Development**：把已确认的业务意图转化为可阅读、可引用的权威工件。
- **AI Development Workflow**：规定 AI 如何发现问题、请求确认、生成投影、验证并实现最小垂直切片。
- **AI Engineering Governance**：检查所有权、依赖方向、追溯完整性以及实现与意图之间的 Drift。

## 当前进展

项目正在确定以下 V1 基线：

- Agent、Skill、Workflow 与 Governance 四层架构；
- 经过 Schema 校验的 Artifact 格式与运行时存储；
- App、Context、Runtime Component 与可复用 Package 的精确边界；
- Bun Workspace 的代码组织和依赖方向；
- Feature、Rule、Scenario、Contract、Test 与 Implementation 的稳定标识和追溯格式；
- IntentLoom Skills、CLI、Governance Gate 和生命周期 Workflow。
