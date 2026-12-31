---
title: RESTful接口
permalink: /server-end/base/restful.html
---

# RESTful 接口

REST 是一种接口设计风格，核心是把「资源」放在 URL 上，用 HTTP 方法表达对资源的操作。理解这层约定后，接口命名、状态码、幂等性这些问题就都有了统一答案。

## 资源与 HTTP 方法

| 方法 | 语义 | 示例 | 幂等 |
| --- | --- | --- | --- |
| GET | 查询资源 | `GET /users/1` | 是 |
| POST | 创建资源 | `POST /users` | 否 |
| PUT | 全量更新资源 | `PUT /users/1` | 是 |
| PATCH | 部分更新 | `PATCH /users/1` | 否（通常） |
| DELETE | 删除资源 | `DELETE /users/1` | 是 |

URL 用名词复数，不要出现动词，层级关系用路径表达，比如 `GET /users/1/orders` 表示用户 1 的订单列表。查询条件、分页、排序放在 query 里。

## 统一返回结构

接口返回的 JSON 建议保持统一，前端处理错误时不用针对接口写特例：

```json
{
  "code": 0,
  "message": "ok",
  "data": {
    "id": 1,
    "name": "储凡"
  }
}
```

`code` 为 `0` 表示业务成功，非 0 对应具体错误码；HTTP 状态码仍按语义返回，资源不存在用 404，参数错误用 400，无权限用 403，不要把任何错误都包在 200 里。

## Express 示例

```js
const express = require('express')

const app = express()
app.use(express.json())

const users = [{ id: 1, name: '储凡' }]

app.get('/users', (req, res) => {
  const { keyword = '' } = req.query
  const list = users.filter(user => user.name.includes(keyword))
  res.json({ code: 0, message: 'ok', data: list })
})

app.get('/users/:id', (req, res) => {
  const user = users.find(item => item.id === Number(req.params.id))
  if (!user) {
    return res.status(404).json({ code: 404, message: '用户不存在', data: null })
  }
  return res.json({ code: 0, message: 'ok', data: user })
})
```

## 版本与分页

接口不可避免要改，版本号放在路径里最直观：`/api/v1/users`，新版本并行一段时间再下线旧版。分页参数统一成 `page` 和 `pageSize`，返回里带 `total`，不要把分页信息塞进 HTTP 头。

## 小结

- URL 定位资源，方法表达动作，名词复数不加动词
- HTTP 状态码表示请求结果，业务码表示业务结果，两者不要混
- 列表接口统一分页参数和返回结构，方便前端复用
- 幂等接口（GET、PUT、DELETE）重试安全，POST 需要防重
