---
title: Promise对象
permalink: /front-end/base-begin/javascript/intermediate/promise.html
---

# Promise 对象

前面的 Promise 基础用法能解决大部分业务场景，这篇往底层走一步：Promise 的状态机是怎么流转的，手写一个简化版 Promise，理解 `then` 链和错误穿透到底靠什么实现。

## 状态机与 thenable

Promise 内部有三个状态和两个队列，`pending` 时调用 `then` 会把回调存进队列，状态改变后依次取出执行。只要对象上有 `then` 方法，就可以被 Promise 当作 thenable 处理：

```js
const thenable = {
  then(resolve) {
    resolve('thenable 的结果')
  },
}

Promise.resolve(thenable).then(value => console.log(value))
```

这也是 `await` 能等待任意返回 Promise 的库的原因，它只认 `then` 方法，不认具体构造函数。

## 手写简化版 Promise

自己写一遍，很多细节一下子就清楚了：异步回调要靠微任务调度，`then` 返回新实例才能链式调用，`resolve` 一个 Promise 会导致状态传递：

```js
class MyPromise {
  #status = 'pending'
  #value = undefined
  #callbacks = []

  constructor(executor) {
    const resolve = value => this.#settle('fulfilled', value)
    const reject = reason => this.#settle('rejected', reason)

    try {
      executor(resolve, reject)
    }
    catch (error) {
      reject(error)
    }
  }

  #settle(status, value) {
    if (this.#status !== 'pending') {
      return
    }
    this.#status = status
    this.#value = value
    this.#callbacks.forEach(fn => queueMicrotask(fn))
  }

  then(onFulfilled, onRejected) {
    return new MyPromise((resolve, reject) => {
      const run = () => {
        try {
          if (this.#status === 'fulfilled') {
            resolve(onFulfilled ? onFulfilled(this.#value) : this.#value)
          }
          else if (this.#status === 'rejected') {
            onRejected ? resolve(onRejected(this.#value)) : reject(this.#value)
          }
        }
        catch (error) {
          reject(error)
        }
      }

      if (this.#status === 'pending') {
        this.#callbacks.push(run)
      }
      else {
        queueMicrotask(run)
      }
    })
  }

  catch(onRejected) {
    return this.then(null, onRejected)
  }
}

new MyPromise(resolve => setTimeout(() => resolve(1), 100))
  .then(value => value + 1)
  .then(value => console.log('链式结果：', value))
```

这个实现省略了 `finally`、`Promise.resolve` 对已有 Promise 直接返回、resolve 另一个 Promise 时等待它完成等细节，但主干逻辑完整，面试时能讲清楚每一步就够用了。

## 错误穿透与中断

`then` 里抛出的异常会被后续的 `catch` 接住；反过来，一旦进入 `catch` 分支，后面的 `then` 默认会跳过失败状态，直到再次抛出异常：

```js
Promise.resolve(1)
  .then(() => {
    throw new Error('第一步失败')
  })
  .then(() => {
    console.log('不会执行')
    return 2
  })
  .catch((error) => {
    console.log('捕获：', error.message)
    return 3 // 返回普通值，链路恢复正常
  })
  .then(value => console.log('恢复后：', value))
```

如果想提前中断整条链路，返回一个永远 pending 的 Promise 即可，后面的 `then` 和 `catch` 都不会触发。

## 小结

- Promise 不是把回调消灭了，而是把回调统一管理，状态只能改一次
- `then` 每次都返回新实例，返回值决定下一个状态，抛错走失败分支
- 微任务调度是 Promise 异步执行的基础，这与事件循环直接相关
- 手写实现的重点是状态流转和 `then` 链，不必死记 API 数量
