---
title: Consul
permalink: /microservice/consul.html
---

# Consul

## 注册了两个实例，为什么只能查到一个？

同一个服务可以有多个实例。例如，把两个测试进程都注册为 `orders`，在同一台 Consul Agent 上分别用 `orders-1`、`orders-2` 作为服务 ID，端口为 8101 和 8102。给每个实例配置 HTTP 检查，分别访问各自端口上的 `/ready`。

在可直接访问本地 Agent、具备读取权限的环境中，对比两次查询：

```bash
curl -sS 'http://127.0.0.1:8500/v1/health/service/orders'
curl -sS 'http://127.0.0.1:8500/v1/health/service/orders?passing=true'
```

第一条会列出实例和关联检查。第二条只保留节点及服务检查全部通过的实例。让 8102 的检查端点持续返回 503，等检查结果变成 `critical`，在实例还未注销的情况下，第一条应有两项，第二条只剩 8101。

| 返回字段 | 用来判断什么 |
| --- | --- |
| `Service.ID` | 是否把两个进程误注册成了同一实例 |
| `Service.Address`、`Service.Port` | 客户端实际要连接哪里；服务地址为空时用 `Node.Address` |
| `Checks` | 失败的是节点检查还是某个服务的检查，可对照 `CheckID` 和 `Status` |

检查从 Agent 所在位置发出。即便它访问本机回环地址成功，另一台机器也不一定能访问注册的地址。最后还要从调用方所在网络试一次请求。

参考：[服务定义](https://developer.hashicorp.com/consul/docs/services/usage/define-services)、[Health API 的服务查询](https://developer.hashicorp.com/consul/api-docs/health#list-service-instances-for-service)。
