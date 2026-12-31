---
title: 托管平台
permalink: /develop-skill/code-manager/code-platform.html
---

# 托管平台

## 把修复提交到正确的分支

假设上游项目约定把文档修复合入 `next`。你在自己的仓库里开了 `docs/fix-link` 分支，修好一条链接，并已把该分支推送到托管平台。此时上游的 `next` 还没有改变，需要发起一次合并请求，让维护者查看差异。

| 平台 | 发起评审的入口 | 变更来自哪里 | 要合到哪里 |
| --- | --- | --- | --- |
| [GitHub](https://docs.github.com/zh/pull-requests/how-tos/create-pull-requests/creating-a-pull-request) | Pull Request（PR） | head 仓库的 compare 分支 | base 仓库的 base 分支 |
| [GitLab](https://docs.gitlab.com/user/project/merge_requests/creating_merge_requests/) | Merge Request（MR） | Source branch | Target branch |
| [Gitee](https://help.gitee.com/repository/branch/merge) | 创建 Pull Request | 源分支 | 目标分支 |

这个例子里，源分支始终是 `docs/fix-link`，目标分支始终是上游的 `next`。如果双方仓库都有 `next`，还要核对**仓库归属**。选成自己 Fork 里的 `next`，即便请求合并成功，也只更新了自己的副本。

### 同仓库分支还是 Fork？

有权限创建项目分支时，可以在同一仓库发起评审。没有上游写权限且项目允许 [Fork 协作](https://help.gitee.com/base/开发协作/Fork%2BPullRequest模式)时，先在平台创建派生仓库，再把它克隆到本地。Fork 是平台上的仓库副本，clone 是把仓库取到本地，两者不互相替代。

### 只改一行，为什么显示几十个文件？

假设当前分支就是 `docs/fix-link`，并且已把上游仓库配置为名叫 `upstream` 的[远程仓库](https://git-scm.com/book/zh/v2/Git-基础-远程仓库的使用)：

```bash
git remote
git branch --show-current
git fetch upstream
git diff --stat upstream/next...HEAD
```

[三个点的比较](https://git-scm.com/docs/git-diff)从双方的合并基点看当前提交引入了哪些变化。如果本来只修了一处链接，预期只列出对应文件。结果不符时，先检查分支是不是从错误的基础分支切出来的。如果本地只有一个文件而网页列出几十个，再核对网页选的仓库、目标分支与源分支最新提交。

这个命令比较的是提交，不包含未提交的修改。若网页上完全没有变化，先用 [`git status --short`](https://git-scm.com/docs/git-status) 查找尚未提交的文件。工作区干净也不代表远端已更新，还要把 `git rev-parse HEAD` 输出的提交编号与网页上源分支的最新提交对照。
