---
title: Egg生命周期
permalink: /server-end/framework/egg-tutorial/lifecycle.html
---

# Egg生命周期

假设应用启动时要读取一份栏目清单。清单缺失时，所有请求都无法正确分类。第一次请求来了才读文件，会让首位用户承担初始化成本；放在启动完成之后，又可能出现服务已经接单、清单还没准备好的情况。

## 选对启动时机

Egg 3.x 可以在项目根目录的 `app.js` 导出一个启动类。下表按一个应用 Worker 的正常启动与关闭顺序列出常用钩子。

| 钩子 | 此时适合做什么 |
| --- | --- |
| `configWillLoad` | 在配置最终确定前做同步调整 |
| `configDidLoad` | 检查已加载的配置，如必填项是否齐全 |
| `didLoad` | 应用文件加载后，初始化自定义组件 |
| `willReady` | 等待提供服务前必须完成的工作 |
| `didReady` | 应用已就绪，安排不阻塞就绪的工作 |
| `serverDidReady` | HTTP 服务已监听，需要访问 `app.server` 时再用它 |
| `beforeClose` | 正常关闭前释放应用自己创建的资源 |

## 让缺失的清单阻止启动

```js
// app.js
const { readFile } = require('node:fs/promises')
const path = require('node:path')

module.exports = class AppBootHook {
  constructor(app) {
    this.app = app
  }

  async willReady() {
    const file = path.join(this.app.baseDir, 'config', 'topics.json')
    const content = await readFile(file, 'utf8')
    const topics = JSON.parse(content)
    if (!Array.isArray(topics) || !topics.length
      || !topics.every(item => typeof item === 'string' && item.trim())) {
      throw new Error('栏目清单必须是非空字符串数组')
    }
    this.app.topics = Object.freeze(topics)
  }
}
```

在 `config/topics.json` 写入 `["Node.js","Egg"]`，就绪后可从 `ctx.app.topics` 读取两项。改成 `[]` 后再启动，预期在就绪前报告清单格式错误，而非带着空配置继续运行。

`app.js` 会随每个应用 Worker 执行。启动两个 Worker 就有两份清单，修改磁盘文件也不会自动刷新内存。不要用这个钩子保证整套集群只发一次通知或只执行一次迁移。`beforeClose` 也不能保证在进程被强行终止时执行。

参考：[Egg 3 启动自定义](https://v3.eggjs.org/zh-CN/basics/app-start/) 和 [Loader 生命周期](https://v3.eggjs.org/advanced/loader/)。
