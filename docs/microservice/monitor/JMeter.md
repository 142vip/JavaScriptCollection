---
title: JMeter
permalink: /microservice/monitor/jmeter.html
---

# JMeter

## 用一张静态页面校验测试计划

先验证「请求发到了哪里、失败能不能被发现」，再考虑加压。假设自己管理的测试站在 `http://127.0.0.1:8080/index.html` 提供静态页面，直接访问返回 `200`，正文有固定标记 `demo-home`。不要拿公共站点试压。

在 JMeter 图形界面新建测试计划，保存为 `home.jmx`：

1. 添加线程组（Thread Group），线程数设为 `2`，Ramp-up 设为 `2` 秒，循环 `3` 次，出错后继续。Ramp-up 控制启动节奏，不保证两个线程同时工作。
2. 在线程组下只放一个 HTTP Request，命名为 `home`。协议填 `http`，服务器填 `127.0.0.1`，端口填 `8080`，方法选 `GET`，路径填 `/index.html`。关闭自动重定向、跟随重定向和嵌入资源下载。
3. 在请求下加两个 Response Assertion：响应码用 `Equals` 匹配 `200`；响应正文用 `Substring` 查找 `demo-home`。第二个断言能识别返回 `200` 的兜底错误页。

## 从样本反查断言

用命令行执行，结果文件用新文件，报告目录须为空或尚不存在：

```bash
jmeter -n -t home.jmx -l home.jtl -e -o home-report
```

打开 `home-report/index.html`，查看 Statistics 中的 `home` 行。计划完整执行应有 `2 × 3 = 6` 个样本，页面符合约定时失败数为零。把正文标记改为页面不存在的字符串，另换输出路径再跑，应看到 6 次失败。如果仍然全绿，先检查断言是否挂在正确的请求下。

这里的耗时来自压测端的 HTTP 样本，包含网络往返，不包含浏览器渲染。6 个样本只能验证计划，不能据此推算容量或承诺 P95。分享 JTL 和报告前，检查 URL 参数、断言失败信息及是否额外保存了请求头或响应内容。

参考：[组件参数](https://jmeter.apache.org/usermanual/component_reference.html)、[生成 HTML 报告](https://jmeter.apache.org/usermanual/generating-dashboard.html)、[JMeter 统计口径](https://jmeter.apache.org/usermanual/glossary.html)。
