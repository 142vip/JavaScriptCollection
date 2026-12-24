---
title: SHELL-20 打印只有一个数字的行
permalink: /solo-algorithm/shell/shell-20.html
---

# SHELL-20 打印只有一个数字的行

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj?tab=SHELL%E7%AF%87&topicId=195)

## 题目描述

假设有一个 `nowcoder.txt`，现在需要写一个脚本，打印只有一个数字的行。

示例：
假设 `nowcoder.txt` 内容如下：

```text
haha
1
2ab
cd
77
```

你的脚本应当输出：

```text
1
2ab
```

## 刷题思路

题目的意思是这一行里恰好出现一个数字字符，而不是整行长度为 1。`2ab` 也要输出，因为它只含一个数字 `2`。

用 `awk` 把非数字字符删掉，剩下字符串长度为 1 就打印原行：`gsub(/[^0-9]/, "", line)`，判断 `length(line) == 1`。

## 代码实现

@[code bash](@algorithm/shell/shell-20.sh)

## 一些建议

- 别把“只有一个数字”理解成“只包含一个数字”或“整行只有一个字符”
- 样例里的 `2ab` 就是用来区分这两种理解的
- 处理前先在副本上 `gsub`，原行的 `$0` 不要动，否则打印出来的内容会被改掉
