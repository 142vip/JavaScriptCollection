---
title: Prettier
permalink: /develop-skill/code-style/prettier.html
---

# Prettier

Prettier 是代码格式化工具，只管格式不管语义：缩进、引号、换行、分号都按统一规则重排。它和 ESLint 分工明确，ESLint 管代码质量和风格规则，Prettier 管排版，两者需要配合而不是互相替代。

## 基础使用

::: code-tabs#package-manager

@tab pnpm

```bash
pnpm add -D prettier

# 格式化指定文件
npx prettier src/index.js --write

# 检查是否已格式化，CI 中常用
npx prettier . --check

# 格式化整个项目
npx prettier . --write
```

@tab npm

```bash
npm install -D prettier

# 格式化指定文件
npx prettier src/index.js --write

# 检查是否已格式化，CI 中常用
npx prettier . --check

# 格式化整个项目
npx prettier . --write
```

:::

项目根目录加一条 npm script 更方便：

```json
{
  "scripts": {
    "format": "prettier . --write",
    "format:check": "prettier . --check"
  }
}
```

## 配置文件

`package.json` 的 `prettier` 字段或根目录 `.prettierrc` 都可以，常用配置项不多：

```json
{
  "semi": false,
  "singleQuote": true,
  "trailingComma": "all",
  "printWidth": 100,
  "arrowParens": "avoid",
  "endOfLine": "lf"
}
```

Markdown、Vue、TypeScript 文件 Prettier 原生支持，不需要额外装插件。想忽略某些文件或代码片段，用 `.prettierignore` 和注释：

```js
// prettier-ignore
const matrix = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
]
console.log(matrix)
```

## 与 ESLint 配合

如果 ESLint 里开了格式类规则，和 Prettier 会打架，常见做法是关掉 ESLint 中的格式规则，格式交给 Prettier：

::: code-tabs#package-manager

@tab pnpm

```bash
pnpm add -D eslint-config-prettier
```

@tab npm

```bash
npm install -D eslint-config-prettier
```

:::

在 `eslint.config.js` 的配置数组最后追加 `eslint-config-prettier` 即可。或者干脆用一体化方案，新项目可以考虑 `@antfu/eslint-config`、Biome 这类工具，一个命令同时处理检查和格式化。

## 编辑器集成

在 VS Code 里设为默认格式化工具，并开启保存时格式化：

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode"
}
```

团队协作时把 `.vscode/settings.json` 提交到仓库，可以减少「每个人格式不一样」导致的无效 diff。配合 husky 和 lint-staged 在提交前自动格式化，效果更好。

## 小结

- Prettier 只做格式化，不做代码质量检查
- 项目里只维护一份 `.prettierrc`，不要混用编辑器默认设置
- 关掉 ESLint 的格式规则，避免两边互相改来改去
- 保存时格式化 + 预提交校验，是成本最低的团队统一方式

> 官方文档：<https://prettier.io/docs/>
