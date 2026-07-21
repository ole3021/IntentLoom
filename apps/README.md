# Application Map

IntentLoom 当前包含两个独立的 npm 交付产物。

| Delivery | npm Package | 形态 | 目标消费者 | 公开表面 |
| --- | --- | --- | --- | --- |
| [CLI](cli/DELIVERY.md) | `@intentloom/cli` | Runtime App | 在终端中使用 IntentLoom 的开发者和自动化流程 | `intentloom` 命令 |
| [Skills](skills/DELIVERY.md) | `@intentloom/skills` | Distribution App | 需要安装或分发 IntentLoom Skills 的项目和工具 | Skills 文件与 Manifest |

两个 App 独立版本和发布。Skills App 不提供命令，CLI App 不复制 Skills 内容。
