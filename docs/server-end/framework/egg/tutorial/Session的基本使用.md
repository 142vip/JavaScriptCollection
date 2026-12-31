---
title: Session的基本使用
permalink: /server-end/framework/egg-tutorial/session.html
---

# Session的基本使用

用户登录后，下一次请求怎样知道他是谁？在 Egg 3.x 的默认配置下，`ctx.session` 的内容加密后保存在浏览器 Cookie 中。应用收到请求后还原会话，代码看起来像在操作普通对象。**默认并没有一张服务端会话表。**

## 登录、读取与退出

下面是三个处理环节的片段。`account` 必须是认证服务已经核实的账户，而不是从请求体直接取出的对象。

```js
// 登录成功，替换之前的匿名会话
function finishLogin(ctx, account) {
  ctx.session = { accountId: account.id }
  ctx.rotateCsrfSecret()
  ctx.body = { loggedIn: true }
}

// 查询当前登录状态
function current(ctx) {
  const accountId = ctx.session?.accountId
  if (accountId == null) {
    ctx.throw(401, '请先登录')
  }
  ctx.body = { accountId }
}

// 在受 CSRF 保护的退出接口中执行
function logout(ctx) {
  ctx.session = null
  ctx.body = { loggedIn: false }
}
```

登录时刷新了 CSRF 令牌，页面后续提交也要用新值。`current` 只能说明会话中有账户标识。执行修改权限等敏感操作前，仍要核实账户当前状态和资源权限。

## 用两个浏览器窗口验证

用普通窗口登录，再用独立的隐私窗口访问当前账户接口。前者应读到登录状态，后者应收到 401。普通窗口退出后刷新，也应收到 401。同一浏览器的两个普通标签页通常共用 Cookie，不适合模拟两个独立访客。

::: details 为什么退出当前窗口不能替代全端注销？

`ctx.session = null` 让当前客户端清除会话，不会通知其他设备。需要集中撤销登录时，可以使用插件支持的外部 `app.sessionStore`，让浏览器只持有会话标识，服务端维护可撤销的记录。要注销某账户的全部设备，还需要能找到或统一判定该账户的所有会话失效。

:::

会话只保留必要字段，不要塞入完整账户资料、密码或整份购物车。过期时间由 `config.session.maxAge` 等选项控制，不能假设每次读取都会自动续期。多实例部署还要确保各实例使用一致的密钥配置。

参考：[Egg 3 会话与有效期](https://v3.eggjs.org/zh-CN/core/cookie-and-session/) 和 [Session 外部存储接口](https://github.com/eggjs/session)。
