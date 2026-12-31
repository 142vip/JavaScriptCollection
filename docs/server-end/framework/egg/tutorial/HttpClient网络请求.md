---
title: HttpClient网络请求
permalink: /server-end/framework/egg-tutorial/httpclient.html
---

# HttpClient网络请求

商品页只需要知道某本书是否有货。假设项目已有一个库存接口，约定成功时返回 `{"available":true}`。在 Egg 3.x 的 Service 中用 `this.ctx.curl` 调用它，先判断响应是否符合约定，再把结果交给 Controller。

## 把缺货与查询失败分开

下面的 `inventoryUrl` 是应用自定义配置，需指向受信任的 HTTPS 查询地址；`sku` 是已经校验过的商品编号。不要把前端提交的完整 URL 交给客户端。

```js
// app/service/inventory.js
const { Service } = require('egg')

module.exports = class InventoryService extends Service {
  async isAvailable(sku) {
    const { ctx } = this
    const result = await ctx.curl(this.config.inventoryUrl, {
      method: 'GET',
      data: { sku },
      dataType: 'json',
      timeout: [1000, 2000],
      followRedirect: false,
    })

    if (result.status !== 200 || typeof result.data?.available !== 'boolean') {
      ctx.throw(502, '库存服务响应异常')
    }
    return result.data.available
  }
}
```

这里的 `data` 作为 GET 查询参数发送；`dataType` 指定如何解析**响应**。改为发送 JSON 正文时，应另看 `contentType` 选项。超时数组的单位是毫秒，分别约束连接和响应阶段，并不保证整个业务在两秒内结束。

## 用本地替身验证

| 替身的行为 | 应看到的结果 |
| --- | --- |
| 200，返回 `{"available":false}` | 方法正常返回 `false`，可以显示“缺货” |
| 200，返回 `{"available":"false"}` | 类型不符，抛出 502，不能用 `Boolean` 转换字符串 |
| 503，返回合法 JSON | 即使正文带有库存字段也不采用 |
| 连接超时或 JSON 解析失败 | `await` 可能直接抛错，交给上层错误处理，不能当成缺货 |

对允许降级的展示接口，可以单独显示“库存暂不可用”。扣减库存这类写操作则不能照搬读请求的重试策略，响应超时不代表对方没有执行。

参考：[Egg HttpClient 请求选项与异常](https://v3.eggjs.org/core/httpclient/)。
