---
title: Cookie的基本使用
permalink: /server-end/framework/egg-tutorial/cookie.html
---

# Cookie的基本使用

文章列表提供“紧凑”和“宽松”两种布局。若服务端负责生成首屏 HTML，浏览器下次访问时带上布局偏好，就能直接返回对应页面，无需先显示默认布局再切换。

## 写在响应里，读自下一次请求

下面使用 Egg 3.x 的 `ctx.cookies`，假设站点通过 HTTPS 提供服务，应用已经配置稳定的 `config.keys`。在通过 CSRF 校验的偏好设置接口中写入：

```js
const options = {
  path: '/',
  maxAge: 7 * 24 * 60 * 60 * 1000,
  signed: true,
  httpOnly: true,
  secure: true,
  sameSite: 'lax',
}

function saveLayout(ctx) {
  const layout = ctx.request.body?.layout
  if (layout !== 'compact' && layout !== 'normal') {
    ctx.throw(400, '不支持的布局')
  }
  ctx.cookies.set('layout', layout, options)
  ctx.body = { layout }
}
```

这里 `maxAge` 的单位是毫秒。`signed` 用于校验完整性，不负责隐藏偏好值。`httpOnly` 限制页面脚本直接读取这个 Cookie；浏览器仍能在符合条件的请求中发送它。

列表接口只承认自己支持的值。旧版本留下的值、过期的 Cookie 或无法通过签名校验的值，都按默认布局处理。

```js
const saved = ctx.cookies.get('layout', { signed: true })
const layout = saved === 'compact' ? 'compact' : 'normal'
ctx.body = { layout }
```

## 浏览器里查哪两处

1. 保存偏好后，在网络面板看响应头 `Set-Cookie`。若浏览器拒收，先核对 HTTPS 和域名，不要只看 `document.cookie`。
2. 再次访问列表，检查请求头 `Cookie` 是否携带该偏好。设置时若限定了路径，其他路径可能根本收不到。
3. 重置偏好时调用 `ctx.cookies.set('layout', null, { path: '/', signed: true })`。删除时路径和域应与原来一致，下一次访问应回到 `normal`。

参考：[Egg 3 Cookie 接口](https://v3.eggjs.org/zh-CN/core/cookie-and-session/) 和 [MDN 的 Set-Cookie 属性说明](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Reference/Headers/Set-Cookie)。
