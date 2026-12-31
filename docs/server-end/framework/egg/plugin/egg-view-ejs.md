---
title: egg-view-ejs
permalink: /server-end/framework/egg-plugin/egg-view-ejs.html
---

# egg-view-ejs

同一个文章列表接口，返回 JSON 时由浏览器组装页面，返回 HTML 时则可由 Egg 在服务端完成渲染。以 Egg 3.x、已引入 `egg-view-ejs` 的 CommonJS 应用为例，先让框架知道用谁处理 `.ejs` 文件。

## 插件名、扩展名与模板路径

```js
// config/plugin.js
exports.ejs = { enable: true, package: 'egg-view-ejs' }
```

```js
// config/config.default.js
exports.view = {
  mapping: { '.ejs': 'ejs' },
}
```

上面的 `ejs` 是引擎名。已有其他模板引擎时，合并 `mapping`，不要覆盖原映射。下面在 Controller 中指定完整文件名，路径相对于默认的 `app/view`。

```js
// app/controller/archive.js
const { Controller } = require('egg')

module.exports = class ArchiveController extends Controller {
  async index() {
    await this.ctx.render('archive/index.ejs', {
      heading: '文章归档',
      titles: ['Node.js & Egg', '理解 Promise'],
    })
  }
}
```

在 `app/view/archive/index.ejs` 处理空列表，避免页面只剩一个标题。

```html
<h1><%= heading %></h1>
<% if (titles.length) { %>
  <ul>
    <% for (const title of titles) { %>
      <li><%= title %></li>
    <% } %>
  </ul>
<% } else { %>
  <p>还没有文章</p>
<% } %>
```

## 看源码还是看页面？

`<% %>` 只执行逻辑，`<%= %>` 将值转义后输出。查看响应源码，第一项中的 `&` 应写成 `&amp;`；在页面上仍显示为 `Node.js & Egg`。把 `titles` 改成 `[]`，应只看到标题和空状态。用户输入的标题不能直接作为模板源码或原始 HTML 输出。

`ctx.render` 已经设置响应体，不要再把它的返回值赋给 `ctx.body`。若只想取得 HTML 字符串供后续组合，用 `await ctx.renderView('archive/index.ejs', locals)`，其中 `locals` 仍须提供模板用到的两个字段。

参考：[egg-view-ejs 配置与渲染](https://github.com/eggjs/egg-view-ejs)、[Egg 3 视图接口](https://v3.eggjs.org/zh-CN/core/view/) 和 [EJS 标签说明](https://ejs.co/#docs)。
