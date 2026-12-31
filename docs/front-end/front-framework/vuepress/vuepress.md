---
title: Vuepress
permalink: /front-end/front-framework/vuepress.html
---

# Vuepress

Vue 驱动的静态网站生成器，定位是文档型网站：用 Markdown 写内容，用 Vue 组件补充交互，构建结果是一份纯静态文件，可以直接放到任意静态托管上。核心特点：简洁至上、高性能、Vue 驱动。当前主版本是 VuePress 2，底层使用 Vite 构建和 Vue 3 渲染；同门的 VitePress 更轻量，适合纯文档站。

## 快速上手

```bash
# 安装（VuePress 2 仍发布在 next 标签）
pnpm add -D vuepress@next @vuepress/client@next vue

# 新建一个 Markdown 页面
mkdir docs
echo '# Hello VuePress' > docs/README.md

# 启动开发服务器
pnpm vuepress dev docs

# 构建静态文件
pnpm vuepress build docs
```

开发服务器默认运行在 `http://localhost:8080`，修改 Markdown 后页面自动热更新；构建产物输出到 `docs/.vuepress/dist`。

## 使用主题

主题决定了站点的布局、样式和增强能力，配置写在 `docs/.vuepress/config.ts` 中：

```ts
import { defaultTheme, defineUserConfig } from 'vuepress'

export default defineUserConfig({
  theme: defaultTheme({
    navbar: [
      { text: '首页', link: '/' },
    ],
  }),
})
```

### 默认主题

不指定 `theme` 时使用内置的默认主题，适合快速搭一个文档站。具体配置项见官方文档：<https://v2.vuepress.vuejs.org/zh/reference/default-theme/config.html>

### VuePress Theme Hope

社区主题 `vuepress-theme-hope` 在默认主题基础上增强了大量能力：代码选项卡、提示容器、数学公式、思维导图、博客、搜索、评论等，本网站就是基于它搭建的。

```bash
pnpm add -D vuepress-theme-hope
```

```ts
import { defineUserConfig } from 'vuepress'
import { hopeTheme } from 'vuepress-theme-hope'

export default defineUserConfig({
  theme: hopeTheme({
    navbar: [{ text: '首页', link: '/' }],
    sidebar: { '/': ['README.md'] },
  }),
})
```

主题文档：<https://theme-hope.vuejs.press/zh/>

## 网站部署

### GitHub Pages

#### 脚本手动部署

本地构建后把 `dist` 目录推到 `gh-pages` 分支：

```sh
#!/usr/bin/env sh
set -e

# 构建静态文件
pnpm vuepress build docs

cd docs/.vuepress/dist
git init
git add -A
git commit -m 'deploy'

# 发布到 https://<USERNAME>.github.io/<REPO>
git push -f git@github.com:<USERNAME>/<REPO>.git main:gh-pages

cd -
```

#### GitHub Actions 自动部署

推送代码后由流水线自动构建并部署到 GitHub Pages，仓库设置里把 Pages 的来源改为 **GitHub Actions**：

```yaml
name: Deploy

on:
  push:
    branches:
      - main
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  deploy:
    runs-on: ubuntu-24.04
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Checkout
        uses: actions/checkout@v5
        with:
          fetch-depth: 0

      - name: Setup pnpm
        uses: pnpm/action-setup@v5
        with:
          version: 9.15.0

      - name: Setup Node.js
        uses: actions/setup-node@v5
        with:
          node-version: 24
          cache: pnpm

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Build
        run: pnpm build

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v4
        with:
          path: docs/.vuepress/dist

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v5
```

要点：

- `permissions` 中的 `pages: write` 和 `id-token: write` 是官方部署 Action 必需的权限。
- `fetch-depth: 0` 拉取完整提交历史，主题的「最近更新」时间依赖 git 日志。
- `upload-pages-artifact` 与 `deploy-pages` 组合是当前官方推荐方式，替代了早期的 `gh-pages` 分支推送。

## 参考资料

- VuePress 2 文档：<https://v2.vuepress.vuejs.org/zh/guide/getting-started.html>
- VuePress 部署指南：<https://v2.vuepress.vuejs.org/zh/guide/deployment.html>
- Hope 主题文档：<https://theme-hope.vuejs.press/zh/>
