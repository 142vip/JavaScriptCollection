# Express 框架模板项目演示 Demo

`express-generator` 是 Express 官方的应用生成器，按约定的目录结构和路由规范快速生成项目骨架。

## 创建项目

`npx` 随 Node.js 一起安装，可直接运行：

```bash
npx express-generator
```

也可以全局安装：

```bash
npm install -g express-generator
```

查看可用参数：

```bash
express -h
```

![可用命令参数](./images/express-cmd.png)

使用 ejs 渲染引擎创建项目：

```bash
express --view=ejs template-demo
```

纯后端接口项目不需要页面渲染，用 `--no-view`：

```bash
express --no-view template-demo
```

创建后的项目结构：

![创建 Express 项目](./images/express-create.png)

## 目录说明

- `public`：前端静态资源（js、css、图片）
- `views`：模板页面，前后端混合开发时由渲染引擎填充数据；使用 `--no-view` 时不会生成
- `routes`：路由模块，按业务拆分 RESTful 接口
- `app.js`：应用核心文件，配置中间件、挂载路由、处理错误
- `bin/www`：模板生成的启动入口；本项目已将监听逻辑合并到 `app.js`，该目录已删除
- `package.json`：项目信息、依赖与脚本配置

## 使用方式

```bash
# 下载依赖
npm ci

# 启动项目
npm run dev

# 查看端口
lsof -i:3000
```

端口 `3000` 被监听后，浏览器访问 <http://localhost:3000> 查看运行效果：

![启动 Express 项目](./images/express-running.png)

## 参考

- <https://www.npmjs.com/package/express-generator>
- <https://expressjs.com/zh-cn/starter/generator.html>
