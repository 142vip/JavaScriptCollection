---
title: Node.js 读写 MongoDB
permalink: /server-end/database/mongo/node-crud.html
---

# Node.js 读写 MongoDB

在空的练习项目中安装官方驱动。连接地址由本机环境变量 `MONGODB_URI` 提供，使用只对练习库有权限的账号。

::: code-tabs#package-manager

@tab pnpm
```bash
pnpm add mongodb
```

@tab npm
```bash
npm install mongodb
```

:::

以下是一次性脚本 `progress.mjs`。新增时保存驱动返回的编号，后面的操作只针对本次插入的文档。

```js
import process from 'node:process'
import { MongoClient } from 'mongodb'

if (!process.env.MONGODB_URI)
  throw new Error('未设置 MONGODB_URI')

const client = new MongoClient(process.env.MONGODB_URI)
try {
  const progress = client.db('jsc_lab').collection('progress_demo')
  const { insertedId } = await progress.insertOne({ page: 12 })
  const filter = { _id: insertedId }
  await progress.updateOne(filter, { $max: { page: 32 } })
  const row = await progress.findOne(filter)
  console.log(row?.page) // 32
  await progress.deleteOne(filter)
}
finally {
  await client.close()
}
```

运行 `node progress.mjs`。如果把这段改成常驻 HTTP 服务，在进程内复用 `MongoClient`，关服时再关闭连接池。每次请求都创建并关闭客户端，会反复建立连接。

[MongoClient 与连接管理](https://www.mongodb.com/docs/drivers/node/current/connect/mongoclient/)
