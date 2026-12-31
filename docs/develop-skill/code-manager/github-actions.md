---
title: GitHub Actions
permalink: /develop-skill/code-manager/github-actions.html
---

# GitHub Actions

GitHub Actions 是 GitHub 自带的 CI/CD 服务，在仓库的 `.github/workflows/` 目录写 YAML 文件，就能在 push、PR、定时任务等事件发生时自动跑测试、构建镜像、部署站点。公开仓库免费，私有仓库每月有一定免费额度。

## 基本结构

一个 workflow 由触发事件、任务（job）、步骤（step）组成，步骤里可以直接用 shell 命令，也可以用社区提供的 action：

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: 检出代码
        uses: actions/checkout@v4

      - name: 安装 pnpm
        uses: pnpm/action-setup@v4
        with:
          version: 10

      - name: 安装 Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm

      - name: 安装依赖
        run: pnpm install --frozen-lockfile

      - name: 代码检查
        run: pnpm lint

      - name: 构建
        run: pnpm build
```

`--frozen-lockfile` 保证按锁文件安装，依赖版本发生意外变化时会直接失败。

## 缓存与矩阵构建

`actions/setup-node` 的 `cache: pnpm` 已经会缓存依赖目录。需要同时测多个 Node 版本时用 `strategy.matrix`：

```yaml
jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node-version: [20, 22]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: ${{ matrix.node-version }}
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm test
```

## 部署静态站点

文档站、前端项目构建完成后，用 `deploy-pages` 发布到 GitHub Pages，或者用 `peaceiris/actions-gh-pages` 推送到 `gh-pages` 分支：

```yaml
name: Deploy Docs

on:
  push:
    branches: [main]

permissions:
  contents: write

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with:
          version: 10
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm build
      - name: 发布到 gh-pages
        uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## 密钥与常见问题

- 敏感信息放仓库的 Settings → Secrets and variables → Actions，用 `${{ secrets.NAME }}` 引用，不要写进 YAML
- `GITHUB_TOKEN` 自动生成，需要在 workflow 里声明 `permissions`，权限遵循最小原则
- 需要跨仓库推送时用 Personal Access Token 代替默认 token
- 任务失败先看日志里失败的那一步，注意环境变量和分支名配置

## 小结

- workflow 文件放在 `.github/workflows/`，命名和结构保持清晰
- 用官方 action 加锁版本号（如 `@v4`），避免上游变更导致构建失败
- 缓存依赖、矩阵测试、权限最小化，是写 workflow 的三个基本习惯
- 部署任务和检查任务拆成不同 job，失败范围更清晰

> 官方文档：<https://docs.github.com/zh/actions>
