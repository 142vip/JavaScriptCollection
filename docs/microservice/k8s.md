---
title: k8s
permalink: /microservice/k8s.html
---

# Kubernetes：从 Service 找到实际接收请求的 Pod

部署成功，Pod 也显示 `Running`，访问 `orders:80` 却失败。排查时先把三个问题分开：Service 选中了谁、选中的 Pod 是否就绪、进程实际监听哪个端口。

假设同一命名空间里已有两个带 `app=orders` 标签的 Pod，HTTP 进程监听 `0.0.0.0:8080`。下面这个 Service 给集群内的调用方提供稳定入口：

```yaml
apiVersion: v1
kind: Service
metadata:
  name: orders
spec:
  selector:
    app: orders
  ports:
    - name: http
      port: 80
      targetPort: 8080
```

`port` 是客户端访问的端口，`targetPort` 才是转发给 Pod 的端口。声明端口不会让应用自动开始监听。

## 按转发顺序检查

在目标命名空间执行以下命令：

```bash
kubectl get service orders -o wide
kubectl get pods -l app=orders -o wide
kubectl get endpointslices -l kubernetes.io/service-name=orders -o yaml
```

正常情况下，最后一条的结果里应能找到两个 Pod 的 IP、端口 8080 和对应的 `conditions.ready: true`。地址可能分散在多个 EndpointSlice 中。

- 第二条没选出 Pod：对照 Service 的 `selector` 和 **Pod 模板**上的标签。只给 Deployment 自身加标签不够。
- 有地址但 `ready: false`：检查就绪探针和应用依赖，进程在运行不代表可以接流量。
- 地址和端口都对：从同一调用方分别请求 Pod IP 的 8080 端口和 `orders:80`。前者也失败时，先查监听地址和网络策略；只有服务名失败时，再对比 ClusterIP 和 DNS 解析结果。

延伸阅读：[Service 与端口映射](https://kubernetes.io/docs/concepts/services-networking/service/)、[Kubernetes 官方排查步骤](https://kubernetes.io/docs/tasks/debug/debug-application/debug-service/)。
