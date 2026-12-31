---
title: egg-redis
permalink: /server-end/framework/egg-plugin/egg-redis.html
---

# egg-redis

在 Egg 3.x 中使用 `egg-redis` 给公开文章列表加缓存，先确定缓存的最小单位。主题 7 的第一页和第二页不能共用一个键；如果列表按权限过滤，也不能直接用下面的公共缓存。

## 从单实例开始

以下片段假定应用已经依赖 `egg-redis`，本机开发环境有一个独立的 Redis 实例。插件基于 ioredis，连接由框架管理，不要在每次请求结束时关闭它。

```js
// config/plugin.js
exports.redis = { enable: true, package: 'egg-redis' }
```

```js
// config/config.local.js
exports.redis = {
  client: { host: '127.0.0.1', port: 6379, db: 0 },
}
```

在 Service 中把 `this.app.redis` 传给下面的函数。假设列表固定按发布时间倒序，每页 10 条，`load` 是本次未命中时才执行的查询，返回可序列化的公开文章数组。

```js
async function readArticles(redis, topic, page, load) {
  const key = `articles:public:v1:${topic}:${page}`
  const cached = await redis.get(key)
  if (cached !== null) {
    return JSON.parse(cached)
  }

  const rows = await load()
  await redis.set(key, JSON.stringify(rows), 'EX', 60)
  return rows
}
```

`GET` 未命中返回 `null`，而 `'[]'` 是有效的空列表。`SET ... EX 60` 将写入和设置 60 秒有效期合成一条命令，避免中途失败留下永久键。如果新增了排序或页面大小参数，键也要随之变化。

## 用查询次数验证

先在独立测试库中选一个没有缓存的主题。连续读取第 1 页两次，`load` 应只调用一次；改读第 2 页，次数变成两次。发布文章后，旧列表可能一直保留到过期。若业务要求立即可见，应在数据写入成功后处理受影响的缓存。

::: details 为什么换成多实例后 get 的结果不对？

单实例配置使用 `client`，`app.redis.get(key)` 读取键。改成 `clients` 后，`app.redis.get('cache')` 先选出配置名为 `cache` 的客户端，再由该客户端执行 `get(key)`。这两个同名方法的返回值不同。

:::

示例没有吞掉连接错误。缓存只是可选加速层时，应另行决定故障时能否回源、如何限制数据库负载。

参考：[egg-redis 单实例和多实例](https://github.com/eggjs/redis)、[Redis SET](https://redis.io/docs/latest/commands/set/) 与 [GET](https://redis.io/docs/latest/commands/get/)。
