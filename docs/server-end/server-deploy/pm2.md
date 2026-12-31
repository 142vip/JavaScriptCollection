---
title:  PM2 进程管理
permalink: /server-end/server-deploy/pm2.html
---

# PM2 进程管理

## 接管一个已经能运行的 Node.js 服务

假设部署机已安装 Node.js 和 PM2，项目入口是 `server.js`，服务监听 `127.0.0.1:3000`，首页能返回已知内容。先用部署账号在项目目录确认 `node server.js` 能正常运行，再停止这次手动启动的进程，把端口让给 PM2。

```bash
pm2 start server.js --name docs-web
pm2 list
pm2 show docs-web
curl -i http://127.0.0.1:3000/
```

`online` 只表示进程处在运行状态。检查实际监听端口、首页内容和重启次数，才能排除「刚起来就退出」或「请求打到了旧进程」。若重启次数持续增加，先看最近的错误：

```bash
pm2 logs docs-web --lines 50 --nostream
```

例如 `EADDRINUSE` 表示监听地址已被占用，应核对手动进程是否仍在运行。若相对路径读取失败，对照 `pm2 show` 里的工作目录和脚本路径。分享日志前删去请求参数、连接串和环境变量值。

## 发布时选哪个操作

| 场景 | 命令 | 影响 |
| --- | --- | --- |
| 单实例替换代码后重新启动 | `pm2 restart docs-web` | 旧进程会退出，可能短暂中断 |
| 维护期间暂时停服 | `pm2 stop docs-web` | 保留进程记录，之后可用 `pm2 restart docs-web` 恢复 |
| 永久下线 | `pm2 delete docs-web` | 从当前 PM2 列表移除，不会删除项目文件 |

如果一开始就要用两个工作进程托管无状态 HTTP 服务，可以**改用** `pm2 start server.js --name docs-web -i 2`，不要和前面的单实例同时启动。发布时使用 `pm2 reload docs-web` 逐步替换工作进程。应用应在收到 `SIGINT` 后停止接收新请求，等待在途请求结束并释放连接。重载超时可能退回普通重启，不能据此承诺零中断。进程内会话和每个进程都执行的定时任务也要单独处理。

## 机器重启后没有服务

在支持的 Linux 系统上，以部署账号执行 `pm2 startup`，核对它输出的系统命令中的用户、主目录和 Node.js 路径，再按提示完成服务注册。回到同一个部署账号，确认 `pm2 list` 中只有需要恢复的进程，再执行 `pm2 save`。前者配置开机启动，后者保存待恢复的进程列表。

增删服务后要同步检查保存的清单。升级 Node.js 后，尤其是用版本管理工具安装时，需要重新生成启动脚本。下次计划内重启后，既查进程列表，也重新请求首页。

参考：[进程管理](https://pm2.keymetrics.io/docs/usage/process-management/)、[日志选项](https://pm2.keymetrics.io/docs/usage/log-management/)、[集群重载](https://pm2.keymetrics.io/docs/usage/cluster-mode/)、[优雅退出](https://pm2.keymetrics.io/docs/usage/signals-clean-restart/)、[开机恢复](https://pm2.keymetrics.io/docs/usage/startup/)。
