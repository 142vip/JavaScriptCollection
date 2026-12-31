---
title: Webpack
permalink: /develop-skill/build-tools/webpack.html
---

# Webpack

Webpack 是前端最经典的打包工具，把 JS、CSS、图片、字体都当作模块，通过 loader 转换、plugin 扩展，最后输出浏览器能直接用的静态资源。虽然 Vite 在新项目里更流行，但存量项目、复杂构建场景和面试里 Webpack 依然绕不开。

## 最小配置

项目根目录的 `webpack.config.js` 至少要有入口和输出：

::: code-tabs#package-manager

@tab pnpm

```bash
pnpm add -D webpack webpack-cli
npx webpack --config webpack.config.js
```

@tab npm

```bash
npm install -D webpack webpack-cli
npx webpack --config webpack.config.js
```

:::

```js
const path = require('node:path')

module.exports = {
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].[contenthash].js',
    clean: true,
  },
  module: {
    rules: [
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
      {
        test: /\.(png|jpe?g|svg)$/i,
        type: 'asset',
        parser: {
          dataUrlCondition: { maxSize: 8 * 1024 },
        },
      },
    ],
  },
}
```

文件名带 `[contenthash]` 是为了长期缓存，内容没变文件名就不变，`clean: true` 在每次构建前清空输出目录。

## 开发服务器与 HTML

```js
const HtmlWebpackPlugin = require('html-webpack-plugin')

module.exports = {
  devServer: {
    port: 8080,
    hot: true,
    historyApiFallback: true,
    proxy: [
      {
        context: ['/api'],
        target: 'http://127.0.0.1:3000',
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './public/index.html',
    }),
  ],
}
```

`historyApiFallback` 解决单页应用刷新 404 的问题，`proxy` 用于开发环境跨域。

## Loader 与插件

- **babel-loader**：把新语法转成兼容旧浏览器的代码
- **ts-loader** 或 **swc-loader**：处理 TypeScript
- **vue-loader**：处理 `.vue` 单文件组件
- **MiniCssExtractPlugin**：生产环境把 CSS 抽成独立文件
- **DefinePlugin**：注入全局常量，比如 `process.env.NODE_ENV`
- **SplitChunksPlugin**：拆分公共依赖，避免每个入口都重复打包

```js
const MiniCssExtractPlugin = require('mini-css-extract-plugin')
const webpack = require('webpack')

module.exports = {
  module: {
    rules: [
      {
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, 'css-loader'],
      },
    ],
  },
  optimization: {
    splitChunks: {
      chunks: 'all',
    },
  },
  plugins: [
    new MiniCssExtractPlugin({ filename: '[name].[contenthash].css' }),
    new webpack.DefinePlugin({
      __APP_VERSION__: JSON.stringify('1.0.0'),
    }),
  ],
}
```

## 构建优化

- 用 `speed-measure-webpack-plugin` 或 `--profile` 找到耗时环节，不要凭感觉优化
- 用 `cache: { type: 'filesystem' }` 开启持久化缓存，二次构建速度提升明显
- 大依赖按需拆分，可以配合 `webpack-bundle-analyzer` 看体积分布
- 生产模式自动开启 tree shaking，前提是用 ES 模块写法、`package.json` 标记 `sideEffects`

## 小结

- 核心概念只有四个：入口、输出、loader、plugin
- loader 处理「非 JS 文件怎么变成模块」，plugin 处理「构建流程中的扩展」
- 输出文件名带 hash、开发环境开 source map、生产环境压缩和拆包
- 新项目优先 Vite，维护老项目或需要深度定制时再用 Webpack

> 官方文档：<https://webpack.js.org/>
