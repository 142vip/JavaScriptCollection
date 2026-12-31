---
title: CSRF防范和XSS攻击
permalink: /server-end/framework/egg-tutorial/security.html
---

# CSRF防范和XSS攻击

以 Egg 3.x 同源站点的“修改文章标题”为例。浏览器用 Cookie 维持登录，页面用 EJS 渲染。提交标题和展示标题各有一道检查，不能相互替代。

| 环节 | 要防范的问题 | 应用负责的事 |
| --- | --- | --- |
| 提交修改 | 跨站请求伪造（CSRF） | 校验请求携带的 CSRF 令牌，并单独检查编辑权限 |
| 展示标题 | 跨站脚本（XSS） | 让标题作为文本显示，不被浏览器解释成页面代码 |

## 请求：把令牌放进请求头

保留 Egg 的安全中间件。在渲染编辑页的 Controller 中，用 `await ctx.render('edit.ejs', { csrfToken: ctx.csrf, title })` 把当前请求的令牌传给模板。含令牌的 HTML 不应进入公共缓存。

```html
<!-- app/view/edit.ejs -->
<meta name="csrf-token" content="<%= csrfToken %>">
<h1 id="title"><%= title %></h1>
```

在同源页面的脚本中，向已注册的修改接口发送 PATCH。这里采用 Egg 默认的 CSRF 请求头名称，若项目改过 `config.security.csrf.headerName`，两端要一致。

```js
async function updateTitle(title) {
  const token = document.querySelector('meta[name="csrf-token"]').content
  const response = await fetch('/articles/7', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', 'x-csrf-token': token },
    body: JSON.stringify({ title }),
  })
  if (!response.ok) {
    throw new Error('标题保存失败')
  }
  document.querySelector('#title').textContent = title
}
```

登录身份切换后，服务端调用 `ctx.rotateCsrfSecret()`，客户端应重新获取页面中的令牌。不要把修改操作放进 GET，也不要把令牌写进 URL 和访问日志。

## 输出：看数据最终落在哪里

EJS 的 `<%= title %>` 在 HTML 文本位置转义输出，动态更新则用 `textContent`。用标题 `A < B & C` 验证：首次加载和保存后都应显示这串完整文字。若业务允许富文本，需要专门的 HTML 清洗策略；普通文本转义也不能代替 URL 协议检查。

对受保护的路由做回归测试时，确认缺失令牌的修改被拒绝且记录没有变化；令牌有效但无编辑权限的请求也应被拒绝。

参考：[Egg 3 安全防护](https://v3.eggjs.org/zh-CN/core/security/) 和 [EJS 输出标签](https://ejs.co/#docs)。
