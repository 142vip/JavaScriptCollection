---
title: Node后端
permalink: /server-end/
---

# Node 后端

后端部分围绕 Node.js 展开，从接口规范和基础概念入手，覆盖框架、数据库、TypeScript、部署这些实际开发中绕不开的环节。内容以笔记和踩坑记录为主，用来查漏补缺。

## 基础知识

- [RESTful 风格](/server-end/base/restful.html)：资源、方法与状态码
- [接口规范](/server-end/base/interface-rules.html)：请求格式、返回结构与命名约定
- [OAuth 2.0 协议](/server-end/base/oauth2.html)：授权码模式与令牌刷新
- [会话信息](/server-end/base/session.html)：Cookie、Session 与 Token 的取舍
- [远程调用](/server-end/base/rpc.html)：RPC 的基本思路

## Node.js 与语言基础

- [Node.js](/server-end/node-learn/npm-package.html)：模块机制、npm 包管理与常用内置模块
- ECMAScript 版本：[ES6](/server-end/es-version/#ecmascript-2015-es6) 及后续各版特性整理，新特性建议对照 TC39 提案阶段
- [TypeScript](/server-end/typescript/quick-start.html)：类型声明、接口与泛型

## 框架与 ORM

- 框架：[Express](/server-end/framework/express-tutorial/)、[Koa](/server-end/framework/koa-tutorial/)、[Egg.js](/server-end/framework/egg-tutorial/)、[NestJS](/server-end/framework/nest-learn.html)、[Midway](/server-end/framework/midway/)
- ORM：[Sequelize](/server-end/orm/sequelize/)、[TypeORM](/server-end/typeorm/)

## 数据库

- [MySQL](/server-end/database/mysql/)：建表、索引、事务
- [Redis](/server-end/database/redis/)：缓存、过期策略与常见数据结构
- [MongoDB](/server-end/database/mongo/)：文档模型与查询

## 设计模式

- [设计模式](/server-end/design-patterns/)：单例、工厂、观察者等常用模式在业务代码里的写法

## 部署与建站

- [服务部署](/server-end/server-deploy/install.html)：基础安装、[PM2](/server-end/server-deploy/pm2.html)、[Docker](/server-end/server-deploy/docker.html)、[Docker Compose](/server-end/server-deploy/docker-compose.html)
- [Linux 系统](/server-end/linux/base-install.html)：目录操作、权限、常用命令
