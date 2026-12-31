---
title: TypeORM
permalink: /server-end/typeorm/
---

# TypeORM

![TypeORM Logo](images/typeorm-logo.png)

`TypeORM` 是 Node.js 生态中使用最广的 ORM 之一，可以运行在 Node.js、Browser、Electron、React Native 等平台，支持 `TypeScript` 和 `JavaScript`。当前主版本是 1.x。

## 特点

- 支持 `MySQL / MariaDB`、`PostgreSQL`、`SQLite`、`SQL Server`、`Oracle`、`SAP HANA`、`MongoDB` 等多种数据源
- 同时支持 **Data Mapper**（Repository）和 **Active Record**（实体继承 `BaseEntity`）两种模式
- 提供灵活的 `QueryBuilder`、事务、索引、迁移（Migration）、订阅者等能力
- 装饰器风格声明实体与关系，TypeScript 类型友好

## 核心概念

| 概念 | 说明 |
|------|------|
| `DataSource` | 数据源，管理连接配置、实体、迁移，取代了旧版的 `createConnection` |
| `Entity` | 实体类，用 `@Entity()` 装饰，对应数据库中的表 |
| `Repository` | 仓储，封装对某个实体的 CRUD，通过 `AppDataSource.getRepository(Entity)` 获取 |
| `QueryBuilder` | 链式构造 SQL，适合复杂查询和动态条件 |
| `Migration` | 迁移脚本，用版本化管理表结构变更 |

## 基础教程

- [快速入门](tutorial/快速入门.md)

## 参考

- 官方文档：<https://typeorm.io/>
- GitHub 仓库：<https://github.com/typeorm/typeorm>
