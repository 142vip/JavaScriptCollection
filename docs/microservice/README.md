---
title: 微服务
permalink: /microservice/
---

# 微服务

单体应用拆成多个服务之后，服务之间怎么调用、配置怎么统一管理、流量怎么进、日志怎么收、容器怎么编排，就成了一组共性问题。这个模块按这些主题整理常用组件和搭建步骤。

## 服务通信

- [gRPC](/microservice/grpc.html)：基于 HTTP/2 的高性能 RPC 框架
- [node-gRPC](/microservice/rpc/node-grpc.html)：Node.js 里使用 gRPC 的完整示例，含 [简单使用](/microservice/rpc/node-grpc/simple-use.html)、[集成 Express](/microservice/rpc/node-grpc/express.html)、[集成 Koa](/microservice/rpc/node-grpc/koa.html)
- 消息中间件：[RabbitMQ](/microservice/mq/rabbitmq.html)、[Kafka](/microservice/mq/kafka.html)、[RocketMQ](/microservice/mq/rocketmq.html)

## 服务治理

- [Apollo](/microservice/apollo.html)：配置中心
- [Consul](/microservice/consul.html)：服务注册与发现、健康检查
- [Nacos](/microservice/nacos.html)：配置与服务发现二合一
- [网关](/microservice/gateway.html)：统一入口、鉴权与限流
- [Istio](/microservice/istio.html)：服务网格

## 可观测性

- 日志：[Elasticsearch](/microservice/elk/elasticsearch.html)、[Logstash](/microservice/elk/logstash.html)、[Kibana](/microservice/elk/kibana.html)、[Filebeat](/microservice/elk/filebeat.html)
- 监控：[Prometheus 监控 Linux](/microservice/monitor/prometheus/linux.html)、[监控 Node 服务](/microservice/monitor/prometheus/node.html)、[Grafana 面板](/microservice/monitor/grafana/introduce.html)、[Alertmanager 推送钉钉/微信](/microservice/monitor/alertmanager/im.html)

## 容器与编排

- [Docker](/microservice/docker.html)：镜像、容器与常用命令
- [Dockerfile](/microservice/dockerfile.html)：Node 项目的镜像构建
- [Docker Compose](/microservice/docker-compose.html)：多容器编排
- [Docker 脚本备份](/microservice/docker-backup.html)：镜像导出与迁移
- [Kubernetes](/microservice/k8s.html)：集群部署与资源管理

> 微服务不是项目规模越大越该拆，先把单体的模块边界划清楚，再按团队和部署需要拆服务，收益才明显。
