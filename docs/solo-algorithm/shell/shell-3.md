---
title: SHELL-3 输出7的倍数
permalink: /solo-algorithm/shell/shell-3.html
---

# SHELL-3 输出7的倍数

## 题目链接

- [牛客网](https://www.nowcoder.com/share/jump/8484115461699866785693)

## 题目描述

写一个 bash 脚本，输出数字 0 到 500 中 7 的倍数（0、7、14、21……）。

## 刷题思路

`seq` 本身就支持指定起始值、步长和结束值：`seq 0 7 500`，一行就够。

如果想把过程写清楚，可以用 `for` 循环遍历 0~500，对 7 取余判断；或者用 `while` 每次加 7。考试里推荐 `seq`，实际脚本里也常用 `seq` 配合 `xargs` 生成序列。

## 代码实现

@[code bash](@algorithm/shell/shell-3.sh)

## 一些建议

- 注意题目包含 0，所以是 `seq 0 7 500` 而不是 `seq 7 7 500`
- 500 不是 7 的倍数，最后一个输出是 497
- `seq` 在 Linux 和 macOS 上都有，但个别极简容器里可能没有 coreutils，这时用 bash 的 `for ((i = 0; i <= 500; i += 7))` 更稳
- 写可移植脚本时，不要默认所有环境都装了 `seq`
