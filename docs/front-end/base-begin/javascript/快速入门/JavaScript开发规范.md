---
title: JavaScript开发规范
permalink: /front-end/base-begin/javascript/quick-start/develop-spec.html
---

# JavaScript 开发规范

这里列的是一些通用约定，覆盖命名、类型判断、函数写法、异步和错误处理。团队如果有现成的 ESLint 配置，直接按配置执行即可。

## 变量与命名

- 常量全大写下划线分隔：`MAX_RETRY_COUNT`
- 普通变量和函数用小驼峰：`userList`、`getUserInfo`
- 类名用大驼峰：`UserService`
- 布尔值加 `is`、`has`、`can` 前缀：`isVisible`、`hasPermission`
- 默认用 `const`，需要重新赋值再用 `let`，不要用 `var`

```js
const MAX_SIZE = 10
let retryCount = 0
const isLoading = false
```

## 比较与类型判断

一律用全等 `===` 和 `!==`，避免隐式类型转换带来的意外；`NaN` 不能用全等判断：

```js
const value = '1'
console.log(value === 1) // false
console.log(Number(value) === 1) // true
console.log(Number.isNaN(Number.NaN)) // true
```

基本类型用 `typeof`，数组用 `Array.isArray`，区分 `null` 和对象时注意 `typeof null === 'object'`：

```js
console.log(typeof 'text') // string
console.log(Array.isArray([])) // true
console.log(Object.prototype.toString.call(null)) // [object Null]
```

## 函数

- 函数只做一件事，超过 50 行就该考虑拆分
- 参数超过三个时用对象传参，可读性更好
- 回调优先写成箭头函数，除非需要自己的 `this`
- 避免在函数内部修改外部传入的对象

```js
function createRequest({ url, method = 'GET', timeout = 5000, headers = {} }) {
  return { url, method, timeout, headers }
}
```

## 字符串与模板

拼接变量优先用模板字符串，比 `+` 更直观：

```js
const user = { name: '小明', age: 18 }
const desc = `${user.name} 今年 ${user.age} 岁`
console.log(desc)
```

## 错误处理

不要吞掉异常，也不要只 `console.log` 了事。异步流程用 `try/catch`，能恢复的错误就在当前层处理，处理不了就继续抛出并带上上下文：

```js
async function request(url) {
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`请求 ${url} 失败，状态码 ${res.status}`)
  }
  return res.json()
}

try {
  const data = await request('/api/list')
  console.log(data)
}
catch (err) {
  console.error('加载列表失败', err)
}
```

## 异步写法

- 能用 `async/await` 就不要层层嵌套回调
- 多个互不依赖的请求用 `Promise.all` 并发
- 循环里不要 `await` 串行请求，改用 `Promise.all` 或 `for...of` 配合并发控制

```js
const urls = ['/api/a', '/api/b', '/api/c']
const results = await Promise.all(urls.map(url => fetch(url)))
console.log(results.length)
```

## 注释与代码格式

- 注释解释「为什么」，不复述「做了什么」
- 提交前统一跑一次 ESLint 和 Prettier，不靠人工对齐格式
- 删除不用的变量、导入和注释掉的废弃代码

```js
// 为什么：接口按分钟频控，提前 200ms 发起避免边界抖动
const REQUEST_INTERVAL = 60 * 1000 - 200
```

## 小结

规范的价值在于团队一致。记住几条底线：`const` 优先、全等比较、错误不吞、异步并发、命名能看懂用途。剩下的交给 Lint 工具自动校验。
