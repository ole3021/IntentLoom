# IntentLoom CLI Delivery

## 目标消费者

- 希望在本地终端调用 IntentLoom 的开发者。
- 需要在脚本或 CI 中执行 IntentLoom 命令的自动化流程。

## 交付价值

通过公开 npm 包 `@intentloom/cli` 提供稳定的 `intentloom` 命令入口。

## 交付形态

- npm Public Package：`@intentloom/cli`
- Runtime Delivery：Node.js 兼容的 ESM 命令行程序
- 可执行命令：`intentloom`

## 当前责任

- 接收命令行参数。
- 输出 `working in process.`。
- 以成功状态结束。

## 当前非责任

- 不执行 Feature、Context、Delivery 或 Trace 工作流。
- 不安装或分发 Skills。
- 不提供未加 Scope 的 `intentloom` npm 包。

## 验证方式

- Bun 单元测试验证输出与退出状态。
- npm Tarball 安装测试验证 `intentloom` 可执行入口。
