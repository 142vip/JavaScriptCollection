---
title: MVC分层
permalink: /server-end/framework/express-tutorial/mvc.html
---

# MVC分层

同一份库存数据，需要在网页上显示“有货”，又要让移动端拿到可判断的布尔值。若两条路由各写一次 `stock > 0`，等有了预留库存，改一处漏一处就会出现两个答案。

## 从一条库存规则划分职责

这里用内存数据代替数据库，页面使用 Pug。示例需要 `express` 和 `pug`，以下代码放在项目根目录的 `app.cjs`。

```js
const express = require('express')

const app = express()
app.set('view engine', 'pug')

const inventory = new Map([['42', { stock: 3, reserved: 3 }]])

function findAvailability(id) {
  const item = inventory.get(id)
  if (!item)
    return null

  return { id, available: item.stock > item.reserved }
}

app.get('/books/:id', (req, res) => {
  const book = findAvailability(req.params.id)
  if (!book)
    return res.sendStatus(404)

  if (req.query.format === 'json')
    return res.json(book)

  res.render('book', { book })
})

app.listen(3000)
```

视图文件 `views/book.pug` 只负责展示：

```pug
h1 图书 #{book.id}
p= book.available ? '有货' : '暂时无货'
```

从项目根目录执行 `node app.cjs`。打开 `/books/42` 会看到“暂时无货”，访问 `/books/42?format=json` 得到 `{"id":"42","available":false}`。把预留数改为 2 后重启，两种输出应当一起变化。

这里的模型判断是否还有可用库存，控制器把“查无此书”转成 404 并选择输出方式，视图只决定如何措辞。即使以后把内存查询换成数据库查询，模板也不需要知道库存表的列名。

参考：[Express 模板引擎与视图目录](https://expressjs.com/en/guide/using-template-engines.html)。
