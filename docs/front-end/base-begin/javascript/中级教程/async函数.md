---
title: async函数
permalink: /front-end/base-begin/javascript/intermediate/async-function.html
---

# async 函数

`async/await` 是基于 Promise 的语法糖，把异步代码写得像同步代码一样。函数前加 `async`，返回值自动包装成 Promise；里面加 `await`，会暂停当前函数的执行，等 Promise 结束后再继续。

## 基本用法

```js
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

async function fetchUser(id) {
  await delay(200)
  return { id, name: '储凡' }
}

async function main() {
  const user = await fetchUser(1)
  console.log(user)
}

main()
```

`async` 函数里 return 普通值，外部拿到的是 `Promise.resolve(值)`；没有 return 则返回 `Promise.resolve(undefined)`。

## 错误处理

`await` 一个 rejected 的 Promise，等价于在同步代码里 `throw`，用 `try/catch` 捕获：

```js
async function loadUser(id) {
  try {
    const res = await fetch(`/api/users/${id}`)
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`)
    }
    return await res.json()
  }
  catch (error) {
    console.error('加载失败：', error.message)
    return null
  }
}

loadUser(1).then(data => console.log(data))
```

注意：异步函数里的 `try/catch` 只对同步抛错和 `await` 的 Promise 有效，没有 `await` 的回调函数里抛的错是捕获不到的。

## 串行与并行

默认按顺序 `await` 是串行，有依赖关系时必须这样写；互不依赖的请求要并行，否则总耗时是简单相加：

```js
async function getDashboardData() {
  // 串行：第二个请求要等第一个完成
  const user = await fetch('/api/user').then(res => res.json())

  // 并行：三个请求同时发出，await 时一起等
  const [list, count, notice] = await Promise.all([
    fetch('/api/list').then(res => res.json()),
    fetch('/api/count').then(res => res.json()),
    fetch('/api/notice').then(res => res.json()),
  ])

  return { user, list, count, notice }
}
```

如果需要部分失败不影响整体，把 `Promise.all` 换成 `Promise.allSettled`，再根据 `item.status` 判断。

## 循环里的 await

`forEach` 不会等待异步回调，在循环里逐个请求要用 `for...of`：

```js
async function syncFiles(files) {
  for (const file of files) {
    // 前一个处理完再处理下一个
    await delay(100)
    console.log('处理：', file)
  }
}

async function fetchAll(urls) {
  // 并发处理
  const results = await Promise.all(urls.map(url => fetch(url)))
  return results.map(res => res.status)
}

syncFiles(['a.txt', 'b.txt']).then(() => fetchAll(['/a', '/b']).then(console.log))
```

## 顶层 await

在 ES 模块中可以直接在顶层使用 `await`，比如初始化配置、动态导入，但只在 `type="module"` 或打包工具环境里有效，CommonJS 脚本里不行。

## 小结

- `async` 函数一定返回 Promise，`await` 只能出现在 `async` 函数或模块顶层
- 没有依赖关系的请求用 `Promise.all` 并发
- 循环等待用 `for...of`，不要用 `forEach`
- 错误用 `try/catch` 统一处理，调用方也可以继续 `.catch`
