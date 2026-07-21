# Artifact Templates

本目录保存 [`.internal/CORE.md`](../../.internal/CORE.md) 生命周期所需的 Artifact
YAML 模板。所有模板都符合 `@intentloom/runtime` 的统一 Artifact Schema：

```yaml
sections:
  <statement-type>:
    - id: <statement-type>-001
      text: <statement>
      attributes: {}
```

statement 的类型由 section 名称表达，不在 statement 内重复 `type`。复制模板后必须：

1. 替换 `metadata.id` 和所有 `replace-with-*` 占位内容；
2. 固定所消费 Artifact 的 revision，并用稳定引用填写 lineage/trace attributes；
3. 删除不适用的可选 section，不用虚构的“无”statement 占位；
4. 解决 `question` 和所有 error finding 后，才能把 `status` 改为 `confirmed`；
5. 已确认 Artifact 不覆盖修改，通过新 version/revision 和 Trace 表达演进。

## CORE 生命周期

| 阶段 | 输入 | 输出模板 |
| --- | --- | --- |
| Intent Capture | `user-intent` | `intent-specification` |
| Business Design | `intent-specification` | `business-specification` |
| Technical Design | `business-specification` + Intent technical preferences | `technical-specification` |
| Planning | `technical-specification` | `delivery-plan` |
| Test Design | Technical Specification + Delivery Plan | `test-specification` |
| RED | Test Specification | `red-evidence` |
| Implementation | Technical Specification + Plan + Tests + RED | `implementation-change-set` |
| GREEN | Tests + Implementation Change Set | `green-evidence` |
| Refactor | GREEN + Implementation Change Set | `refactored-change-set` |
| Validation | 全部 Delivery Artifact | `validation-result`, `context-implementation`, `trace`, `evidence` |
| Assembly | Context Implementation | `deployable-application` |
| Governance | Deployable Application + Trace + Evidence | `delivery-record` |

`delivery-record` 通过 `decision-record` section 关联 ADR、RFC 和其他长期决定；ADR/RFC
本身不伪装成当前 Workflow 的输出 Artifact。
