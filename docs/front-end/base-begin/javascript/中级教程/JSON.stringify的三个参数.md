---
title: JSON.stringify()的三个参数
permalink: /front-end/base-begin/javascript/intermediate/json-stringify.html
---

# JSON.stringify() 的三个参数

`JSON.stringify(value, replacer, space)` 平时只用第一个参数，其余两个在调试、存储和接口对接时其实很有用。

## 基本用法

```js
const data = {
  name: 'JavaScriptCollection',
  version: 2,
  tags: ['JavaScript', 'VuePress'],
}

console.log(JSON.stringify(data))
// {"name":"JavaScriptCollection","version":2,"tags":["JavaScript","VuePress"]}
```

## 第二个参数：replacer

`replacer` 可以是数组或函数。传数组时只保留指定的 key；传函数时每个节点都会经过它，返回值决定最终输出：

```js
const user = {
  id: 1,
  name: '储凡',
  password: '123456',
  profile: { city: '北京', createdAt: new Date('2026-01-01') },
}

// 数组形式：只保留白名单字段
console.log(JSON.stringify(user, ['id', 'name']))

// 函数形式：剔除敏感字段，日期转时间戳
const safe = JSON.stringify(user, (key, value) => {
  if (key === 'password') {
    return undefined
  }
  if (value instanceof Date) {
    return value.getTime()
  }
  return value
})
console.log(safe)
```

函数形式里返回 `undefined` 的字段会被直接忽略；数组中的元素返回 `undefined` 则会变成 `null`。

## 第三个参数：space

`space` 控制缩进，传数字是空格数，传字符串用该字符串缩进（最多取前 10 个字符）：

```js
const config = { port: 7100, host: 'localhost', proxy: { '/api': 'http://127.0.0.1:3000' } }

console.log(JSON.stringify(config, null, 2))
```

调试时打印 2 个空格缩进的 JSON 比一行挤在一起好读得多，写配置文件时可以直接复制输出。

## toJSON 与常见坑

对象如果实现了 `toJSON()`，`stringify` 会优先调用它。`Date` 默认的 `toJSON` 就是转成 ISO 字符串：

```js
const node = {
  value: 42,
  toJSON() {
    return { v: this.value }
  },
}
console.log(JSON.stringify(node)) // {"v":42}

console.log(JSON.stringify({ a: undefined, b: () => {}, c: Symbol('x'), d: NaN }))
// {"d":null}
```

几个常见问题：

- `undefined`、函数、`Symbol` 作为对象属性会被丢弃，作为数组元素变成 `null`
- 循环引用的对象直接抛错，需要自己断开引用或使用库处理
- `BigInt` 不能序列化，需要先转成字符串
- 数字 `NaN`、`Infinity` 会变成 `null`
- 不要拿它做深拷贝，`Date`、`RegExp`、`Map`、`Set` 都会丢信息，用 `structuredClone()`

## 小结

- `replacer` 数组做字段白名单，函数做字段过滤和值转换
- `space` 控制缩进，调试和生成配置文件时很好用
- 序列化前注意函数、`undefined`、循环引用和特殊对象
- 深拷贝用 `structuredClone`，序列化只用来转 JSON
