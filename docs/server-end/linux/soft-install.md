---
title: Linux 下安装常用工具
permalink: /server-end/linux/soft-install.html
---

# Linux 下安装常用工具

先看 `/etc/os-release` 确认发行版。Debian、Ubuntu 常用 APT，Fedora 和较新的 RHEL 系发行版常用 DNF。两边的软件包名不一定相同，例如 Vim 在 Fedora 上对应 `vim-enhanced`。

## 通过包管理器安装

在有管理权限的机器上，选择与系统对应的一组命令。先看清将要安装或替换的包，再确认操作。

::: code-tabs

@tab Debian / Ubuntu

```bash
sudo apt-get update
sudo apt-get install curl wget vim gcc
```

@tab Fedora / RHEL

```bash
sudo dnf install curl wget vim-enhanced gcc
```

:::

`apt-get update` 更新的是软件包索引，不会把已安装的软件全部升级。安装后用 `command -v curl` 查看当前终端实际运行的路径。

## wget 与 curl

下载同一个文件，`wget` 用大写 `-O` 指定文件名，`curl` 用小写 `-o`。下面两条命令选一条即可。

```bash
wget -O example.html https://example.org/
curl -fSL -o example.html https://example.org/
```

如果只想看响应头，使用 `curl -I https://example.org/`。遇到不支持 HEAD 方法的服务，换成普通 GET 请求再判断。更多示例见 [curl](./curl.md)。

## Vim

运行 `vim notes.txt`，按 `i` 进入插入模式。输入内容后按 Esc，输入 `:wq` 并回车即可保存退出。想放弃未保存的改动，用 `:q!`。

## GCC

新建 `hello.c`，写入下面的程序：

```c
#include <stdio.h>

int main(void) {
    puts("hello");
    return 0;
}
```

```bash
gcc -Wall -Wextra hello.c -o hello
./hello
```

输出 `hello` 就说明编译、链接和执行都成功了。若提示缺少 `stdio.h`，检查系统的 C 库开发头文件是否安装。
