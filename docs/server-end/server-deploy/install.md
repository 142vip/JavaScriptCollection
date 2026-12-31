---
title: 安装
permalink: /server-end/server-deploy/install.html
---

# 服务部署基础安装

把 Node.js 服务放到服务器上跑，最少要准备 Node.js 运行时和进程守护工具。这里整理 PM2、Docker 和 Docker Compose 的安装与基本用法。

## Node.js 运行时

服务器上推荐用 nvm 管理版本，装完后记得配置 npm 镜像源：

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
source ~/.bashrc
nvm install 22
nvm use 22
node -v
```

用系统包管理器安装也可以，但版本往往偏旧，升级麻烦。生产环境建议锁定 LTS 版本，并在项目里提交 `.nvmrc`。

## PM2

PM2 是 Node.js 进程守护工具，负责崩溃重启、日志收集、集群模式和多实例管理：

::: code-tabs#package-manager

@tab pnpm

```bash
pnpm add -g pm2

# 启动应用，指定进程名
pm2 start app.js --name my-api

# 查看进程状态与日志
pm2 list
pm2 logs my-api

# 保存当前进程列表并设置开机自启
pm2 save
pm2 startup
```

@tab npm

```bash
npm install -g pm2

# 启动应用，指定进程名
pm2 start app.js --name my-api

# 查看进程状态与日志
pm2 list
pm2 logs my-api

# 保存当前进程列表并设置开机自启
pm2 save
pm2 startup
```

:::

实际项目里用配置文件更清晰，`ecosystem.config.js` 里写清楚实例数、环境变量和日志路径：

```js
module.exports = {
  apps: [
    {
      name: 'my-api',
      script: './dist/main.js',
      instances: 'max',
      exec_mode: 'cluster',
      env: {
        NODE_ENV: 'production',
      },
      max_memory_restart: '512M',
    },
  ],
}
```

然后 `pm2 start ecosystem.config.js`、更新代码后 `pm2 reload my-api` 平滑重启。

## Docker

Docker 把应用和依赖打成镜像，换机器不用担心环境差异：

```bash
# 安装完成后验证
docker version
docker info

# 拉取官方 Node 镜像
docker pull node:22-alpine

# 运行容器并映射端口
docker run -d --name my-api -p 3000:3000 node:22-alpine

# 查看容器状态与日志
docker ps
docker logs -f my-api
```

容器里运行时不要依赖本机的 Node 和依赖目录，镜像里应包含完整运行时和 `node_modules`。

## Docker Compose

应用需要数据库、Redis 这类依赖时，用 Compose 把多个服务写在一个文件里统一启停：

```yaml
services:
  api:
    build: .
    ports:
      - '3000:3000'
    environment:
      - NODE_ENV=production
      - REDIS_URL=redis://redis:6379
    depends_on:
      - redis
    restart: unless-stopped

  redis:
    image: redis:7-alpine
    command: redis-server --appendonly yes
    volumes:
      - redis-data:/data

volumes:
  redis-data:
```

```bash
# 后台启动并构建镜像
docker compose up -d --build

# 查看日志、重启、停止
docker compose logs -f api
docker compose restart api
docker compose down
```

## 小结

- nvm 管 Node.js 版本，PM2 管进程，Docker 管运行环境，三者可以组合使用
- PM2 配置文件里把环境变量、实例数、内存限制写全，更新用 `reload` 不中断服务
- 端口、数据卷、依赖服务都在 Compose 里声明，不要手动 `docker run` 一堆命令
- 生产环境记得配置日志轮转，否则日志文件会把磁盘写满
