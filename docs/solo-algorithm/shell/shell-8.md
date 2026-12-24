---
title: SHELL-8 统计所有进程占用内存大小的和
permalink: /solo-algorithm/shell/shell-8.html
---

# SHELL-8 统计所有进程占用内存大小的和

## 题目链接

- [牛客网](https://www.nowcoder.com/share/jump/8484115461699868052924)

## 题目描述

`nowcoder.txt` 中保存了 `ps aux` 的输出，格式如下（节选）：

```text
USER       PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND
root         1  0.0  0.4  77744  8332 ?        Ss    2021   1:15 /sbin/init noibrs splash
root         2  0.0  0.0      0     0 ?        S     2021   0:00 [kthreadd]
daemon     486  0.0  0.1  28340  2372 ?        Ss    2021   0:00 /usr/sbin/atd -f
root       586  0.0  0.3  72308  6244 ?        Ss    2021   0:01 /usr/sbin/sshd -D
```

请你写一个脚本，计算所有进程占用内存大小的和。

## 刷题思路

内存大小对应第 6 列 `RSS`，用 `awk` 按空白分列后累加 `$6`，在 `END` 中输出总和。

表头那行第 6 列是 `RSS`，不是数字，`awk` 做加法时会当成 0，不会影响结果，所以不用特意跳过第一行。

## 代码实现

@[code bash](@algorithm/shell/shell-8.sh)

## 一些建议

- `ps aux` 里的 `RSS` 单位是 KB，题目只要求求和，所以直接累加即可；如果要做成 MB 展示，需要再除以 1024
- 真实环境里统计内存使用，不要只看 RSS 求和就下结论：RSS 包含共享内存，多个进程共享的库会被重复计算
- 更准确的工具是 `free -m`、`smem` 或 cgroup 的 memory usage，这类题目主要练文本列求和
