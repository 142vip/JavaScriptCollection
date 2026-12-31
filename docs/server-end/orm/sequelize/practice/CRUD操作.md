---
title: CRUD操作
permalink: /server-end/orm/sequelize/db-crud.html
---

# CRUD操作

`CRUD`操作是对于数据库的数据执行创建、更新、查询、删除的四种基本操作

## 创建数据

可以利用`create()`方法和`bulkCreate()`方法创建一条或多条数据

### 单条

使用Sequelize框架提供的`create()`方法来实现数据插入，每次最多插入一条，例如：

```js
// 插入1条数据
await User.create({ name: '142vip.cn' })
```

### 批量

Sequelize框架提供`bulkCreate()`方法来支持数据批量操作，`bulkCreate()`方法和`create()`
方法用法非常类似，只不过`bulkCreate()`方法接收的是数组，实现多条数据的插入，例如：

```js
// 批量插入2条数据
await User.bulkCreate([
  { name: '142vip.cn' },
  { name: 'demo-user' }
])
```

## 更新数据

### 按条件更新

```js
await User.update({
  age: 18
}, {
  where: {
    name: '142vip.cn'
  }
})
```

### 递增&递减

```js
// 递增，对满足条件的记录的 age 字段加5
await User.increment({ age: 5 }, { where: { id: 1 } })

// 递减，对满足条件的记录的 age 字段减5
await User.increment({ age: -5 }, { where: { id: 1 } })
```

## 删除数据

按照条件删除信息

```js
// 按条件删除用户
await User.destroy({
  where: {
    name: 'demo-user'
  }
})
```

如果需要删除表中所有的数据，可以利用`truncate`参数，例如：

```js
// 删除表中所有数据
await User.destroy({
  truncate: true
})
```

## 查询操作

### 分页

每页 10 条，取第 3 页要跳过前 20 条。先明确排序，再使用 `offset`，否则数据库不保证每次返回相同的顺序。

```js
const page = 3
const limit = 10
const { count, rows } = await User.findAndCountAll({
  order: [['id', 'ASC']],
  offset: (page - 1) * limit,
  limit,
})
```

未分组时，`count` 是符合条件的总记录数，`rows.length` 才是本页条数。数据频繁插入或删除时，按偏移量翻页可能重复或遗漏记录，可以改为从上一页最后一个 ID 继续查询。

### 排序

年龄相同时，再按唯一的 `id` 升序排列。若排序来自页面，只允许事先约定好的字段和方向。

```js
await User.findAll({ order: [['age', 'DESC'], ['id', 'ASC']] })
```

### 分组

每个年龄有多少位用户？让数据库按年龄分组，再统计每组的主键数。这里假设 `id` 是非空主键。

```js
const { fn, col } = require('sequelize')

await User.findAll({
  attributes: ['age', [fn('COUNT', col('id')), 'total']],
  group: ['age'],
  raw: true,
})
```

### 最大、最小值

```js
const oldest = await User.max('age')
const youngest = await User.min('age')
```

最值只返回字段值。若要查年龄最大的人，还要按这个年龄查询，考虑多人并列的情况。

### 求和

```js
const totalAge = await User.sum('age')
```

`SUM` 忽略空值。没有可计算的年龄时，数据库返回的空值和年龄之和为零含义不同。

### 计数

```js
const allUsers = await User.count()
const knownAges = await User.count({ col: 'age' })
```

假设三行记录的年龄是 18、20 和 `NULL`，前者返回 3，后者返回 2。要算有年龄记录的用户的平均年龄，应使用 2 作分母。

参考：[Sequelize v6 模型查询](https://sequelize.org/docs/v6/core-concepts/model-querying-basics/)。
