---
title: 软件安装
permalink: /develop-skill/software-install.html
---

# 软件安装

## 先在终端确认 Node.js 和 Git

准备接手一个前端项目时，先看仓库里的 `package.json`：[`engines.node`](https://pnpm.io/package_json#engines) 描述 Node.js 的版本要求，[`packageManager`](https://pnpm.io/package_json#packagemanager) 记录项目约定的包管理器和版本。例如 `pnpm@9.15.0` 指定的是 pnpm 版本，并不是 Node.js 的版本号。

按操作系统选择 [Node.js 安装方式](https://nodejs.org/zh-cn/download)和 [Git 安装方式](https://git-scm.com/book/zh/v2/起步-安装-Git)。如果项目没有指定 Node.js 版本，可以从官网标有 LTS 的版本开始。安装后新开终端检查：

```bash
node --version
node -p "process.execPath"
git --version
```

第一、三行应打印版本号；第二行通过 [`process.execPath`](https://nodejs.org/api/process.html#processexecpath) 给出本次运行的 Node.js 可执行文件路径。电脑上有多个版本时，可以据此判断当前终端使用的是哪一份。需要单独配置 pnpm 或 Yarn 时，参见[依赖管理](/develop-skill/package-manager.html)。

## IDEA

可以用 [JetBrains Toolbox App](https://www.jetbrains.com/help/idea/installation-guide.html) 安装并管理 IntelliJ IDEA，也可以下载对应系统和处理器架构的独立安装包。首次打开已有项目时，选择包含根 `package.json` 和锁文件的目录，不要只打开 `src`。

如果系统终端能运行脚本，IDEA 里却找不到 `node`，在 [IDEA 内置终端](https://www.jetbrains.com/help/idea/terminal-emulator.html) 里重复上面的检查：

- 两边路径不同：检查使用的 Shell 以及版本管理器是否在该 Shell 中初始化。刚安装完工具时，先完全退出并重新打开 IDE。
- 两边路径相同，只有点击运行按钮才失败：对照运行配置的解释器和工作目录。脚本需要从哪个目录读取配置，和使用哪个 Node.js 是两个问题。

## uPic

简洁的 Mac 图床客户端 uPic

- 开源代码：<https://github.com/gee1k/uPic>
- 官网：<https://blog.svend.cc/upic/>

mac中安装：

> 注意：下方的 `brew update-reset` 不是常规更新命令，可能丢弃 Homebrew 仓库中的本地修改和提交。安装报错时先看具体原因，不要整段执行。参见 [Homebrew 命令说明](https://docs.brew.sh/Manpage#update-reset-repository-)。

```bash
## Homebrew安装
brew install bigwig-club/brew/upic --cask

## 出现错误，则更新brew
brew update-reset

```
