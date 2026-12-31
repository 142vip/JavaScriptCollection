---
title: Docker-Compose
permalink: /microservice/docker-compose.html
---

# Docker-Compose

## 基本介绍

Compose 用一份 `compose.yaml` 描述一组服务、网络和挂载。比如调试前端静态页面时，只想让本机浏览器访问容器内的 NGINX，可以把下面的文件放在含有 `public/index.html` 的项目根目录：

```yaml
services:
  web:
    image: nginx:alpine
    ports:
      - '127.0.0.1:8080:80'
    volumes:
      - ./public:/usr/share/nginx/html:ro
```

使用当前的 Compose 插件，在该目录运行：

```bash
docker compose config -q
docker compose up -d
docker compose ps
curl http://127.0.0.1:8080/
docker compose down
```

`config -q` 只校验配置，不能保证端口空闲。服务就绪后，`curl` 应返回本地首页内容。同一个 Compose 默认网络内的其他服务则访问 `http://web:80/`，不用绕到宿主机的 8080 端口。`down` 默认会停止并移除项目容器及默认网络，不会删除宿主机上的 `public` 目录。

> 下方是早期独立版 `docker-compose` 的历史安装记录，不建议执行其中的下载命令。新环境请按[官方安装说明](https://docs.docker.com/compose/install/)操作，用 `docker compose version` 检查。另见 [Compose 服务寻址](https://docs.docker.com/compose/how-tos/networking/)和 [down 的清理范围](https://docs.docker.com/reference/cli/docker/compose/down/)。

## 安装

```bash
## 文件下载 可能下载有点慢
curl -L https://github.com/docker/compose/releases/download/1.21.2/docker-compose-uname -s-uname -m -o /usr/local/bin/docker-compose

## 【推荐】下载慢，可以尝试：
curl -L https://get.daocloud.io/docker/compose/releases/download/1.24.1/docker-compose-uname -s-uname -m > /usr/local/bin/docker-compose

## 配置docker-compose执行权限
chmod +x /usr/local/bin/docker-compose

## 查看版本
docker-compose version
安装完成后，就可以查看docker-compose版本信息
[root@172-16-203-143 ~]# docker-compose version
docker-compose version 1.24.1, build 4667896b
docker-py version: 3.7.3
CPython version: 3.6.8
OpenSSL version: OpenSSL 1.1.0j  20 Nov 2018
另外，docker-compose的操作和docker非常类似，可以简单记忆：
## 服务启动，默认Dockerfile  -d:后台启动，不加为前台启动
docker-compose up -d

## 服务down 相当于kill
docker-compose down
```
