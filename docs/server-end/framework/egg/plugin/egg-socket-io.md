---
title: egg-socket.io
permalink: /server-end/framework/egg-plugin/egg-socket-io.html
---

# egg-socket.io

::: warning 先核对协议版本

这是维护旧 Egg 应用的例子。`egg-socket.io@4.1.6` 的[依赖清单](https://github.com/eggjs/egg-socket.io/blob/master/package.json)声明的是 `socket.io@^2.1.1`。下文按单进程、同源、Socket.IO 2.x 客户端讲解，不能根据插件的主版本直接选 4.x 客户端。新项目应先评估维护状态与[协议兼容性](https://socket.io/docs/v4/client-installation/#version-compatibility)。

:::

## 让服务器只回复当前窗口

页面发出 `preview:request`，服务端只返回文字长度。事件名不是 HTTP 路径，处理函数放在 `app/io/controller`，不是普通的 `app/controller`。

```js
// config/plugin.js
exports.io = { enable: true, package: 'egg-socket.io' }
```

```js
// config/config.default.js
exports.io = {
  namespace: {
    '/': { connectionMiddleware: [], packetMiddleware: [] },
  },
}
```

在现有 `app/router.js` 的导出函数内追加一条事件路由，保留已有的 HTTP 路由。

```js
app.io.route('preview:request', app.io.controller.preview.count)
```

```js
// app/io/controller/preview.js
module.exports = app => class PreviewController extends app.Controller {
  async count() {
    const { args, socket } = this.ctx
    const text = args[0]
    if (typeof text !== 'string' || text.length > 200) {
      socket.emit('preview:error', '请输入不超过 200 个 UTF-16 代码单元的文本')
      return
    }
    socket.emit('preview:result', { length: text.length })
  }
}
```

浏览器已加载匹配版本的客户端并提供 `io` 时，先注册监听，再发送消息。

```js
const socket = io('/')
socket.on('preview:result', result => console.log(result.length))
socket.on('preview:error', message => console.warn(message))
socket.emit('preview:request', 'Egg')
```

两个窗口都连接后，只在窗口 A 再发送一次 `'Egg'`。A 应新增一行 `3`，B 不应收到这次结果。这里的 `length` 是 JavaScript 字符串长度，不是用户看到的字形数量。

## 从单进程到多进程

连接中间件适合做握手时的身份检查，消息中间件适合做逐次校验。长连接期间权限可能变化，敏感事件还要核对当前授权。使用轮询传输时，同一会话的请求需落到同一 Worker；跨进程房间广播则需要共享适配器。这是两个不同的问题。

参考：[插件的事件路由、中间件和集群说明](https://github.com/eggjs/egg-socket.io)。
