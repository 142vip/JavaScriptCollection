---
title: brew和tree的安装
permalink: /server-end/framework/express-tutorial/brew-tree.html
---

# brew和tree的安装

对照 Express 模板项目时，常常只想知道入口、路由和视图分别在哪里。`tree` 能把目录打印成一棵树，Homebrew 则是 macOS 上安装它的一种方式。两者都不是 Express 的运行依赖。

## 先确认终端能找到命令

```bash
command -v brew
command -v tree
```

如果 `tree` 已经有输出路径，可以直接跳到下一节。若还没有 Homebrew，先查看[官方安装说明](https://docs.brew.sh/Installation)，按[官网](https://brew.sh/)提供的步骤安装。完成后按终端的 `Next steps` 提示配置 `brew shellenv`，再打开新终端检查：

```bash
brew --version
brew install tree
tree --version
```

若安装完成仍提示 `brew: command not found`，先检查终端启动时有没有加载上述配置。Apple 芯片和 Intel 机型的默认安装路径不同，不要照搬另一台机器的绝对路径。

## 只看项目骨架

在 Express 项目根目录执行：

```bash
tree -L 2 -I 'node_modules|dist|coverage' --dirsfirst
```

`-L 2` 最多展开两层，`-I` 排除匹配的名称。引号不能省，否则 shell 会把 `|` 当成管道。对于使用模板生成的项目，通常能看到 `bin/www` 和 `routes/index.js`，却不会展开依赖目录。

只关心目录时加 `-d`；需要查看隐藏文件时加 `-a`，并把 `.git` 加进排除列表。可用 `tree --help` 核对本机选项，或查看 [Homebrew 的 tree 软件包](https://formulae.brew.sh/formula/tree)。
