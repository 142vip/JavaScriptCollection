---
title: Promise对象的使用
permalink: /front-end/base-begin/javascript/base/promise-use.html
---

# Promise 对象的使用

异步操作没有 Promise 之前只能靠回调，一层套一层就写成了回调地狱。Promise 把异步结果包装成一个对象，用 `.then()` 拿成功结果，用 `.catch()` 统一处理失败，链式调用的写法更接近同步代码的思路。

## 三种状态

Promise 实例只有三种状态：`pending`（进行中）、`fulfilled`（已成功）、`rejected`（已失败）。状态一旦从 `pending` 变成其他两种，就不会再改变：

```js
const promise = new Promise((resolve, reject) => {
  const success = true
  if (!success) {
    reject(new Error('失败的原因'))
    return
  }
  resolve('成功的数据')
})

promise
  .then((value) => {
    console.log('拿到结果：', value)
  })
  .catch((error) => {
    console.error('出错了：', error.message)
  })
  .finally(() => {
    console.log('无论成功失败都会执行')
  })
```

`resolve` 和 `reject` 只会生效第一个被调用的。在 executor 里抛出的异常，等价于调用了 `reject`。

## 链式调用

`.then()` 返回的是一个新的 Promise，返回值会传给下一个 `.then()`，如果返回的是 Promise 还会等待它完成：

```js
function getUser(id) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id, name: '储凡' }), 100)
  })
}

function getOrders(userId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve([`订单-${userId}`]), 100)
  })
}

getUser(1)
  .then(user => getOrders(user.id))
  .then(orders => console.log(orders))
  .catch(error => console.error(error))
```

链式调用的错误会一直往下冒泡，直到遇到 `.catch()`，所以只要在最后加一个 `catch` 就能兜住整条链路的异常。

## 静态方法

几个常用的静态方法对比着记：

```js
const p1 = Promise.resolve('成功')
const p2 = Promise.reject(new Error('失败'))
const delay = ms => new Promise(resolve => setTimeout(resolve, ms))

console.log(p1, p2)

// 全部成功才成功，任意一个失败立刻失败
Promise.all([delay(100).then(() => 'A'), delay(200).then(() => 'B')])
  .then(list => console.log('all:', list))

// 等待全部结束，无论成功还是失败，返回结果对象数组
Promise.allSettled([p1, p2])
  .then(results => console.log('allSettled:', results.map(item => item.status)))

// 哪一个先成功就用哪一个
Promise.race([delay(300).then(() => '慢'), delay(100).then(() => '快')])
  .then(result => console.log('race:', result))

// 返回第一个成功的结果，全部失败才失败
Promise.any([Promise.reject(new Error('a')), p1])
  .then(result => console.log('any:', result))
```

请求互不依赖时用 `Promise.all` 并发，不要写成串行等待；接口对部分失败不敏感时用 `allSettled`。

## 封装请求与超时

实际项目里，把 `fetch` 包一层，统一加超时和错误处理：

```js
function request(url, { timeout = 5000, ...options } = {}) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeout)

  return fetch(url, { ...options, signal: controller.signal })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`请求失败：${response.status}`)
      }
      return response.json()
    })
    .finally(() => clearTimeout(timer))
}

request('/api/users').then((data) => {
  console.log(data)
}).catch((error) => {
  console.error(error.message)
})
```

## 小结

- `then` 里返回普通值或 Promise 都可以，返回 Promise 会继续等待
- 错误处理放在链尾统一 `catch`，不要每层都写
- 并发用 `all` / `allSettled`，超时用 `AbortController`
- 异步逻辑复杂时改用 `async/await`，Promise 是它的底层基础，两者可以混用
