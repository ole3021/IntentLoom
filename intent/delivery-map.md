# Delivery Map

IntentLoom 当前包含两个独立的 npm 交付产物。

| Delivery | npm Package | 形态 | 目标消费者 | 公开表面 |
| --- | --- | --- | --- | --- |
| [CLI](deliveries/cli/delivery.md) | `@intentloom/cli` | Runtime Delivery | 在终端中使用 IntentLoom 的开发者和自动化流程 | `intentloom` 命令 |
| [Skills](deliveries/skills/delivery.md) | `@intentloom/skills` | Distribution Delivery | 需要安装或分发 IntentLoom Skills 的项目和工具 | Skills 文件与 Manifest |

两个 Delivery 独立版本和发布。Skills Delivery 不提供命令，CLI Delivery 不复制 Skills 内容。
