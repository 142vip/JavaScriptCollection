---
title: 持续集成、持续交付
permalink: /develop-skill/code-manager/ci-cd.html
---

# 持续集成、持续交付

CI（持续集成）负责每次提交后的自动检查与构建，CD（持续交付/部署）负责把构建产物发布出去。示例仓库 `example/docs-site` 使用 GitHub Actions，实际使用时换成自己的仓库名。工作流文件在 `.github/workflows/` 下。

## 实践要点

- **锁定工具版本**：`package.json` 的 `packageManager`、工作流里的 `NODE_VERSION`、`PNPM_VERSION` 三处保持一致，避免本地和 CI 行为不一致。
- **缓存依赖**：`actions/setup-node` 开启 `cache: pnpm`，配合 `pnpm install --frozen-lockfile` 保证锁文件不被悄悄改写。
- **最小权限**：在 `permissions` 中只声明需要的权限，例如部署 Pages 只需要 `contents: read`、`pages: write`、`id-token: write`。
- **完整提交历史**：主题的「最近更新时间」依赖 git 日志，`checkout` 需要 `fetch-depth: 0`。
- **区分主库和 fork**：用 `if: github.repository == 'xxx/yyy'` 限制只在主库执行部署，fork 的 PR 只跑检查。

## 持续集成

对应 `.github/workflows/CI.yaml`，PR 或推送到 `next` 分支时触发：

```yaml
name: CI
on:
  pull_request:
    branches:
      - next
  push:
    branches:
      - next
  workflow_dispatch:

env:
  NODE_VERSION: 25.9.0
  PNPM_VERSION: 9.15.0

jobs:
  Base-Build:
    name: 基础编译构建
    runs-on: ubuntu-24.04
    if: github.repository == 'example/docs-site' && github.event_name == 'pull_request'
    permissions:
      actions: read
      pull-requests: read

    steps:
      - name: Checkout Code
        uses: actions/checkout@v5
        with:
          persist-credentials: false
          fetch-depth: 0

      - name: PNPM Install
        uses: pnpm/action-setup@v5
        with:
          version: ${{ env.PNPM_VERSION }}

      - name: Install Node.js
        uses: actions/setup-node@v5
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: pnpm

      - name: Install Dependencies
        run: |
          ./scripts/ci

      - name: Build Site
        run: pnpm build

      - name: Build Site With Proxy
        run: pnpm build:proxy
```

## 持续交付

对应 `.github/workflows/CD.yaml`，推送到 `next` 分支后自动部署到 GitHub Pages，并在提交信息以 `chore(release):` 开头时创建 GitHub Release：

```yaml
name: CD
on:
  push:
    branches:
      - next
  workflow_dispatch:

env:
  NODE_VERSION: 25.9.0
  PNPM_VERSION: 9.15.0

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  deploy-github:
    name: 部署到 GitHub Pages
    runs-on: ubuntu-24.04
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    if: github.repository == 'example/docs-site'
    steps:
      - name: Checkout Code
        uses: actions/checkout@v5
        with:
          persist-credentials: false
          fetch-depth: 0

      - name: PNPM Install
        uses: pnpm/action-setup@v5
        with:
          version: ${{ env.PNPM_VERSION }}

      - name: Install Node.js
        uses: actions/setup-node@v5
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: pnpm

      - name: Install Dependencies
        run: ./scripts/ci

      - name: Build with VuePress
        run: pnpm build:proxy

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v4
        with:
          path: .vuepress/dist

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v5
```

GitHub Pages 部署使用官方三件套：`upload-pages-artifact` 上传 `dist` 产物，`deploy-pages` 发布，仓库 Pages 设置里来源选 **GitHub Actions**。早期的 `actions/create-release` 已归档，发版改用 CLI `gh release create` 或第三方 Action。

## 参考资料

- GitHub Actions 文档：<https://docs.github.com/zh/actions>
- GitHub Pages 自定义工作流：<https://docs.github.com/zh/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages>
- VuePress 部署指南：<https://v2.vuepress.vuejs.org/zh/guide/deployment.html>
