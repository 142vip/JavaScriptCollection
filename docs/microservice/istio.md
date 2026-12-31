---
title: Istio
permalink: /microservice/istio.html
---

# Istio

## 把一成查询流量交给新版本

订单服务在同一命名空间下有两个版本，都被 `orders` 这个 Kubernetes Service 选中。想让新版先接收约 10% 的 HTTP 请求，没必要把两个版本的 Pod 数量调成 9 比 1。Istio 可以按请求分流，副本数则按各自的容量安排。

以下示例假设调用方和服务都已接入支持七层路由的网格，使用同一命名空间，端口协议识别为 HTTP。先用 `DestinationRule` 将 Pod 的 `version` 标签映射成两个子集，再用 `VirtualService` 分配权重。

```yaml
apiVersion: networking.istio.io/v1
kind: DestinationRule
metadata:
  name: orders
spec:
  host: orders
  subsets:
    - name: stable
      labels: {version: v1}
    - name: canary
      labels: {version: v2}
---
apiVersion: networking.istio.io/v1
kind: VirtualService
metadata:
  name: orders
spec:
  hosts: [orders]
  http:
    - route:
        - destination: {host: orders, subset: stable}
          weight: 90
        - destination: {host: orders, subset: canary}
          weight: 10
```

### 怎么判断分流生效？

让两个版本在测试响应里带上版本号，从网格内的调用方经服务名连续发起一批查询，分别统计版本和错误率。上面的规则没有按路径筛选，会影响匹配该主机的所有 HTTP 请求，适合专用的查询服务。

十次请求不一定恰好一次命中新版，同一个用户也可能先后看到两个版本。若新版始终没有成功响应，先核对 `version: v2` 是否匹配到就绪的后端。回退时先把权重改成 100 和 0，确认流量转走，再缩掉新版副本。

参阅 [Istio 流量迁移实验](https://istio.io/latest/docs/tasks/traffic-management/traffic-shifting/)和 [DestinationRule 子集定义](https://istio.io/latest/docs/reference/config/networking/destination-rule/)。
