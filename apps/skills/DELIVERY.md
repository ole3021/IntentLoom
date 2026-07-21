# IntentLoom Skills Delivery

## 目标消费者

- 需要安装、读取或再分发 IntentLoom Skills 的项目和工具。
- 需要通过 Manifest 发现 IntentLoom Skills 的 Agent 集成。

## 交付价值

通过公开 npm 包 `@intentloom/skills` 分发仓库根 `skills/` 中已确认的 Skills。

## 交付形态

- npm Public Package：`@intentloom/skills`
- Distribution Delivery：Skills 文件与机器可读 Manifest
- 不提供命令或运行进程

## 当前责任

- 以仓库根 `skills/` 为唯一可编辑 Skill 真源。
- 构建时验证每个 Skill 都具有 `SKILL.md`。
- 将 Skills 复制到发布目录。
- 生成包含 Skill ID、路径和入口的稳定 Manifest。

## 当前非责任

- 不定义或修改 Skill 内容。
- 不提供 CLI 或 `bin`。
- 不在 Delivery 内维护第二份可编辑 Skills。

## 验证方式

- Bun 单元测试验证构建、复制、Manifest 和非法 Skill 拒绝行为。
- npm Tarball 检查验证发布内容不包含源码测试和临时文件。
