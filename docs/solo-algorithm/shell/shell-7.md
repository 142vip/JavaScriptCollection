---
title: SHELL-7 打印字母数小于8的单词
permalink: /solo-algorithm/shell/shell-7.html
---

# SHELL-7 打印字母数小于8的单词

## 题目链接

- [牛客网](https://www.nowcoder.com/share/jump/8484115461699868037131)

## 题目描述

写一个 bash 脚本，统计文本文件 `nowcoder.txt` 中字母数小于 8 的单词。

示例：
假设 `nowcoder.txt` 内容如下：

```text
how they are implemented and applied in computer
```

你的脚本应当输出：

```text
how
they
are
and
applied
in
```

说明：不用太担心输出的空格以及换行。

> 原文示例把部分单词连在了一起，这里按每个单词一行的形式展示。

## 刷题思路

`awk` 默认按空白把每行拆成字段，`NF` 是字段数，`length($i)` 取单词长度。遍历每个字段，长度小于 8 就输出即可。

也可以先 `xargs -n 1` 把单词拆成一行一个，再用 `while read` 判断 `${#word} -lt 8`。循环写法更贴近 bash 语法，但 `awk` 一次进程就能完成，更简洁。

## 代码实现

@[code bash](@algorithm/shell/shell-7.sh)

## 一些建议

- `length` 统计的是字符数，纯英文字母场景没问题；如果题目出现中文或其他多字节字符，需确认环境里 `awk` 是按字节还是按字符计算长度，必要时改用 `wc -m`
- `${#word}` 在 bash 里取字符串长度，但写成 `for word in $(cat file)` 会按空白拆词，遇到文件名带空格、通配符时还可能有意外展开，实际脚本里优先用 `while read` 或直接交给 `awk`
