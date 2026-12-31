---
title: GitHub CI
permalink: /develop-skill/code-manager/github-ci.html
---

# GitHub CI

## 推送了提交，为什么构建显示 Skipped？

看本站的 `.github/workflows/CI.yaml`，需要分两层判断：`on` 决定哪些事件能触发工作流，`jobs.Base-Build.if` 再决定「基础编译构建」这个作业要不要执行。只看 Actions 列表里出现了一行记录，不足以说明站点已经编译过。

| 事件 | 匹配工作流入口 | 满足基础构建条件 |
| --- | --- | --- |
| 在本站上游仓库新建指向 `next` 的 PR | 是 | 是 |
| 给上述 PR 的源分支追加提交 | 是，由 PR 的 `synchronize` 事件触发 | 是 |
| 新建指向其他分支的 PR | 否 | 不会进入该作业 |
| 单独看推送到 `next` 的 `push` 事件 | 是 | 否，事件不是 `pull_request` |
| [手动触发](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow) `workflow_dispatch` | 是，工作流文件需在默认分支上 | 否，事件不是 `pull_request` |

[PR 的分支过滤](https://docs.github.com/zh/actions/reference/workflows-and-actions/events-that-trigger-workflows#pull_request)检查的是**目标分支**，并不要求开发分支也叫 `next`。[作业条件](https://docs.github.com/zh/actions/how-tos/write-workflows/choose-when-workflows-run/control-jobs-with-conditions)还限定了仓库：在 Fork 内部发起 PR 与从 Fork 向上游提 PR 不同。上表只说明配置是否匹配，实际执行还可能受审批、冲突等因素影响。

## 哪一步失败了？

当前作业在 Ubuntu 上检出完整历史，准备 Node.js `25.9.0` 和 pnpm `9.15.0`，再依次运行下列步骤。版本是这份工作流的设置，不是所有 VuePress 项目的最低要求。

| 日志里的步骤 | 实际命令 | 先查看什么 |
| --- | --- | --- |
| Install Dependencies | `./scripts/ci` | 若报锁文件过期，对照本次修改涉及的 `package.json` 和 `pnpm-lock.yaml` |
| Build Site | `pnpm build` | 从第一条编译错误找源文件，检查代码围栏、导入路径和文件名大小写 |
| Build Site With Proxy | `pnpm build:proxy` | 对照普通构建，检查依赖 `NEED_PROXY` 和站点前缀的逻辑 |

安装脚本使用 [`--frozen-lockfile`](https://pnpm.io/cli/install#--frozen-lockfile)。依赖声明与锁文件不一致时，应先查清差异，而不是在 CI 中取消锁文件检查。

### 构建通过后，还要检查什么？

- **没有证明 ESLint 通过。** 当前工作流里的 `Code LintFix` 步骤已注释。若只改了本页，可以在已安装依赖的仓库根目录单独检查：

  ```bash
  node_modules/.bin/eslint docs/develop-skill/code-manager/github-ci.md --max-warnings 0
  ```
- **没有证明部署成功。** 第二次构建将站点前缀改成 `/JavaScriptCollection/`，仍写入 `.vuepress/dist`。它检验的是另一种配置能否编译，不会替你访问线上页面。发布由单独的 `CD.yaml` 负责。

需要从零写工作流时，可对照 [GitHub Actions](/develop-skill/code-manager/github-actions.html)；排查本站资源地址则看 [VuePress 的两种构建路径](/front-end/vuepress/vuepress-tutorial.html)。
