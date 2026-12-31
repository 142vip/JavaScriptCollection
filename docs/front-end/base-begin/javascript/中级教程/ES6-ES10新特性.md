---
title: ES6、ES7、ES8、ES9、ES10的新特性
permalink: /front-end/base-begin/javascript/intermediate/es6-es10-feature.html
---

# ES6、ES7、ES8、ES9、ES10的新特性

本文按版本汇总 ES6 到 ES10 的核心特性，每个版本只列最常用的变化，详细语法和示例见各版本专题页。

## ES6（ECMAScript 2015）

2015 年发布的一次大规模修订，奠定了现代 JavaScript 的写法：

- `let` / `const` 块级作用域
- 箭头函数、默认参数、剩余参数、展开运算符
- 模板字符串、解构赋值
- 类 `class`、继承 `extends`
- `Promise`、`Symbol`、`Map` / `Set`、`Proxy` / `Reflect`
- `for...of` 与迭代器、`Generator`
- 原生模块 `import` / `export`

详见：[ES6 特性一览](/server-end/es-version/#ecmascript-2015-es6)

## ES7（ECMAScript 2016）

- `Array.prototype.includes()`：判断数组是否包含某个元素
- 幂运算符 `**` 与 `**=`，等价于 `Math.pow`

详见：[ES7 特性一览](/server-end/es-version/#ecmascript-2016-es7)

## ES8（ECMAScript 2017）

- `async` / `await`：用同步写法写异步流程
- `Object.values()` / `Object.entries()` / `Object.getOwnPropertyDescriptors()`
- `String.prototype.padStart()` / `padEnd()`
- 函数参数尾逗号
- `SharedArrayBuffer` 与 `Atomics`

详见：[ES8 特性一览](/server-end/es-version/#ecmascript-2017-es8)

## ES9（ECMAScript 2018）

- 异步迭代：`for await...of`
- `Promise.prototype.finally()`
- 对象展开与剩余属性 `{ ...obj }`
- 正则增强：命名捕获组、后行断言、`s` 修饰符、Unicode 属性转义 `\p{...}`

详见：[ES9 特性一览](/server-end/es-version/#ecmascript-2018-es9)

## ES10（ECMAScript 2019）

- `Array.prototype.flat()` / `flatMap()`
- `Object.fromEntries()`
- `String.prototype.trimStart()` / `trimEnd()`
- 可选 `catch` 绑定 `catch {}`
- `Symbol.prototype.description`、`Array.prototype.sort` 稳定排序
- JSON 超集（`JSON.parse` 支持 U+2028 / U+2029）

详见：[ES10 特性一览](/server-end/es-version/#ecmascript-2019-es10)
