---
title: modules模块
permalink: /front-end/base-begin/javascript/base/modules.html
---

# modules 模块

早期网页没有模块概念，所有脚本共享全局作用域，变量冲突是常事。ES6 的模块系统把每个文件变成一个独立作用域，用 `export` 导出、`import` 引入，现在浏览器、Node.js 和打包工具都原生支持。

## 基本语法

一个文件就是一个模块，里面的变量默认都是私有的，只有导出的内容才能被其他文件使用。

先看怎么导出：

```js
// math.js

// 命名导出，可以导出多个
export const PI = 3.14159
export function add(a, b) {
  return a + b
}

// 默认导出，一个模块只能有一个
export default function multiply(a, b) {
  return a * b
}
```

再看怎么引入：

```js
// index.js

// 命名导入，名字必须和导出一致
import multiply, { add, PI } from './math.js'

console.log(add(1, 2)) // 3
console.log(multiply(3, 4)) // 12
console.log(PI) // 3.14159
```

命名导出用花括号，默认导出不用花括号，两者可以混用。导入时想改名可以用 `as`：`import { add as sum } from './math.js'`。

## 批量导入与重命名导出

```js
// 把全部命名导出收集成一个对象
import * as math from './math.js'

console.log(math.add(1, 1))

// utils/index.js 转发导出
export { add, PI as pi } from './math.js'
```

`export { x } from './file'` 只是转发，不会在当前模块里创建 `x` 变量，做统一出口文件时很常用。

## 模块的几个特性

- 模块代码默认是严格模式，不用写 `'use strict'`
- 顶层 `this` 是 `undefined`，不是 `window`
- 模块只会执行一次，多次导入拿到的是同一个实例
- 导入的绑定是只读的，不能重新赋值，但对象内部属性可以修改

```js
// main.js：config.js 导出了 const config = { env: 'dev' }
import { config as appConfig } from './config.js'

// 修改的是对象属性，不是重新赋值导入的绑定
appConfig.env = 'prod'
console.log(appConfig)
```

第二条要注意：导出的是「值的引用」，当模块里的变量变化时，导入方看到的值也会跟着变。

## 动态导入

有些模块只有在特定时机才需要，比如弹窗组件、图表库，可以用 `import()` 动态加载，返回 Promise：

```js
async function openReport() {
  const { default: Report } = await import('./report.js')
  return new Report()
}

openReport().then(report => console.log(report))
```

动态导入会单独打一个代码块，首屏不用加载，是路由懒加载的标准做法。

## 浏览器与 Node.js 中的使用

浏览器的 `<script>` 标签加上 `type="module"`，或者用 Vite、Webpack 这类打包工具；Node.js 里在 `package.json` 设置 `"type": "module"` 就可以直接使用 ESM，旧项目常见的 `require` / `module.exports` 是 CommonJS 写法，两者在 Node.js 中可以互相引用，但默认导入导出的形式略有差异。

## 小结

- 一个文件一个模块，命名导出管多个，默认导出管一个
- 导入的绑定是只读引用，不要修改导入的变量本身
- 路由、大组件用动态 `import()` 按需加载
- CommonJS 是历史遗留写法，新项目统一用 ESM
