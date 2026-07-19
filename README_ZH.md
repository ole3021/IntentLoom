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

IntentLoom 不通过复制更多规格说明解决上下文问题。每项事实只有一个权威位置，其他工件使用稳定引用建立关系：

| 事实 | 权威所有者 |
| --- | --- |
| 用户目标、Feature 特有规则和业务结果 | Business Feature |
| 跨 Feature 的业务术语和领域不变量 | Context |
| 语义边界与 Context 协作关系 | Context Map |
| 渠道特定的交互与呈现 | Experience Surface |
| HTTP、Event、CLI、MCP 等协议 | Delivery Contract |
| 设计选择及其原因 | Decision |
| 工件、测试与实现之间的关系 | Trace Map |

### Context、体验与交付是不同维度

- **Context** 按业务语义、规则和决定的所有权划分，不等于服务、包或部署单元。
- **Experience Surface** 描述用户通过 Web、Mobile 或运营后台等界面如何体验一个 Business Feature，不得重新定义公共业务规则。
- **Delivery Unit** 是可以独立运行、部署、安装或分发的单元，例如 Web App、API、Worker、CLI 或 MCP Server。
- **Delivery Contract** 描述 Delivery Unit 如何向调用方提供能力，不是业务能力本身。

### 架构服务于语义，而不是目录形式

IntentLoom 使用 DDD、Hexagonal Architecture 和 Ports/Adapters 的核心价值来保持业务边界与依赖方向，但不要求为了形式预建 Aggregate、Port、Event、Adapter 或空目录。结构应随已经确认的需求按需演进。

### 验证必须能追溯到意图

验收失败应能追溯到具体 Feature、Rule、Scenario 和可观察结果。实现不能为了通过测试而删除场景、弱化断言或偷偷改变业务语义；如果业务答案发生变化，应先修改并确认权威意图。

## 三个治理平面

```text
Intent Plane
├── Business Features
├── Contexts 与 Domain Design Projections
├── Experience Surfaces
├── Delivery Contracts
└── Decisions 与 Trace Maps

Runtime Plane
├── Context 实现
├── Delivery Units
├── Platform 能力
└── 分层测试

Governance Plane
├── AI Skills 与工作流
├── 结构和依赖检查
├── 追溯完整性检查
└── Drift 检测与演进工具
```

Bun Workspace 用于组织、构建和验证代码包；它不是领域边界，也不是业务语义的所有者。

## 工作流

```mermaid
flowchart TD
    A(["人描述 Business Feature"])
    B["AI 提取目标、规则、结果和实例"]
    C["AI 检查现有术语、规则和 Context"]
    D{"是否存在歧义、冲突或缺失？"}
    E["AI 提出 Open Questions 和候选方案"]
    F(["人补充并确认业务答案"])
    G["AI 提出 Context 与领域设计建议"]
    H(["人确认术语、所有权、边界和渠道差异"])
    I["生成受治理的设计、体验与契约投影"]
    J["生成 Context、Experience 和 Contract 测试"]
    K["实现最小 Vertical Slice"]
    L["运行验收、回归、类型与边界检查"]
    M["维护 Feature → Projection → Test → Implementation 追溯"]

    A --> B --> C --> D
    D -- 是 --> E --> F --> B
    D -- 否 --> G --> H --> I --> J --> K --> L --> M

    classDef human fill:#fff2cc,stroke:#b8860b,color:#332600,stroke-width:2px;
    classDef ai fill:#d9eaff,stroke:#3266a8,color:#102a43,stroke-width:2px;
    classDef decision fill:#f3e5f5,stroke:#7b1fa2,color:#311b45,stroke-width:2px;

    class A,F,H human;
    class B,C,E,G,I,J,K,L,M ai;
    class D decision;
```

当同一个 Business Feature 面向多个渠道时，公共业务规则只定义一次：

```text
Business Feature：用户认证
├── Experience Surface：Customer Web 登录体验
├── Experience Surface：Customer Mobile 登录体验
└── Delivery Contract：Authentication HTTP Contract
```

如果渠道差异会改变业务规则或业务结果，它必须回到 Business Feature 或所属 Context 由人确认；如果差异只是交互、呈现、协议或设备能力，则属于 Experience Surface 或 Delivery Contract。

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

- Intent Plane 的目录和工件格式；
- Business Feature、Context、Experience Surface 与 Delivery Unit 的精确边界；
- Bun Workspace 的代码组织和依赖方向；
- Feature、Rule、Scenario、Contract、Test 与 Implementation 的稳定标识和追溯格式；
- IntentLoom Skills、CLI、Doctor 和演进工作流。
