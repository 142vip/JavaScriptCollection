---
title: SHELL-5 打印空行的行号
permalink: /solo-algorithm/shell/shell-5.html
---

# SHELL-5 打印空行的行号

## 题目链接

- [牛客网](https://www.nowcoder.com/share/jump/8484115461699867386356)

## 题目描述

编写一个 shell 脚本，输出文本文件 `nowcoder.txt` 中空行的行号。空行可能连续出现，行号从 1 开始。

示例：
假设 `nowcoder.txt` 内容如下：

```text
a
b

c

d

e


f
```

你的脚本应当输出：

```text
3
5
7
9
10
```

## 刷题思路

用 `awk` 的 `NR` 拿到行号，`NF == 0` 表示这一行没有任何字段，也就是空行：`awk 'NF == 0 { print NR }' nowcoder.txt`。

也可以用正则匹配空行：`awk '/^$/ { print NR }' nowcoder.txt`，或者 `grep -n '^$' nowcoder.txt | cut -d: -f1`。注意 `NF == 0` 会把只包含空格、制表符的行也算作空行，`/^$/` 只认完全空的行，具体看题目对“空行”的定义。

## 代码实现

@[code bash](@algorithm/shell/shell-5.sh)

## 一些建议

- 连续空行不需要特殊处理，`awk` 会按自然行号逐行输出
- 真正容易踩坑的是带空格的行：需求写“空行”通常指完全没有字符，写“空白行”时才需要把空格和 Tab 也算进去
- 如果后续还要基于行号做 `sed` 操作，记得 `sed` 的行号也是从 1 开始，和 `NR` 一致，不用做偏移
