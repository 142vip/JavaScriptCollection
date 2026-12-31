---
title: 监控Node服务
permalink: /microservice/monitor/prometheus/node.html
---

# 监控Node服务

## 给 Node.js 请求加一个计数器

主机上的 Node Exporter 不知道应用处理了多少请求。下面用 [prom-client](https://github.com/prometheus/client_js) 在进程内定义 `demo_page_requests_total`，只数到达首页分支的 GET 请求。已有 `prom-client` 依赖时，可将示例作为独立的 `server.mjs` 运行：

```js
import { createServer } from 'node:http'
import { Counter, Registry } from 'prom-client'

const registry = new Registry()
const requests = new Counter({
  name: 'demo_page_requests_total',
  help: 'GET requests received at the demo root',
  registers: [registry],
})

createServer(async (req, res) => {
  if (req.url === '/metrics') {
    res.setHeader('Content-Type', registry.contentType)
    const metrics = await registry.metrics()
    res.end(metrics)
    return
  }

  if (req.method === 'GET' && req.url === '/') {
    requests.inc()
    res.end('ok')
    return
  }

  res.writeHead(404)
  res.end()
}).listen(3001, '127.0.0.1')
```

另开终端做一次对照。新进程没有其他流量时，最后两次读取都应看到 `demo_page_requests_total 1`：

```bash
curl -fsS http://127.0.0.1:3001/ -o /dev/null
curl -fsS http://127.0.0.1:3001/metrics
curl -fsS http://127.0.0.1:3001/metrics
```

## 把累计次数换成每秒请求数

让同机 Prometheus 以 `job_name: node-app` 抓取 `127.0.0.1:3001/metrics`，例如每 15 秒一次。等第一次抓取完成后再访问首页，至少再等一次抓取，然后查询：

```text
sum(rate(demo_page_requests_total{job="node-app"}[5m]))
```

[rate](https://prometheus.io/docs/prometheus/latest/querying/functions/#rate) 根据窗口内的多个采样点估计每秒速率，能处理观察到的计数器重置。首次抓取前发生的那次访问只形成基线。这里统计的是请求到达，不保证响应已送达。

多进程部署时，每个进程各有一份计数器。若请求随机落到不同进程，同一个抓取地址就可能读到不同的累计值。应分别抓取再求和，或使用客户端的集群汇总机制。不要把原始 URL、用户标识或请求参数当作标签。
