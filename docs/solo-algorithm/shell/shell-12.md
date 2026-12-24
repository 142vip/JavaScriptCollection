---
title: SHELL-12 打印每一行出现的数字个数
permalink: /solo-algorithm/shell/shell-12.html
---

# SHELL-12 打印每一行出现的数字个数

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj?tab=SHELL%E7%AF%87&topicId=195)

## 题目描述

写一个 bash 脚本，统计文本文件 `nowcoder.txt` 中每一行出现的 `1、2、3、4、5` 数字个数，并计算整个文档中一共出现了几个 `1、2、3、4、5`。

示例：
假设 `nowcoder.txt` 内容如下：

```text
a12b8
10ccc
2521abc
9asf
```

你的脚本应当输出：

```text
line1 number: 2
line2 number: 1
line3 number: 4
line4 number: 0
sum is 7
```

说明：不用太担心输出的空格以及换行。

## 刷题思路

关键在于“只统计 1 到 5”，不是所有数字。`awk` 里先用 `gsub(/[^1-5]/, "", line)` 把非 1~5 的字符删掉，剩下的字符个数就是这一行的结果。

每行输出 `lineN number: X`，同时累加总数，在 `END` 阶段输出 `sum is 总数`。

## 代码实现

@[code bash](@algorithm/shell/shell-12.sh)

## 一些建议

- 不要用 `[0-9]` 代替 `[1-5]`，样例里 `a12b8` 中的 `8` 不算，`10ccc` 中的 `0` 也不算
- 审题时把数字范围圈出来，比写完再调试省时间
- `gsub` 会直接修改字符串或字段，所以在副本上操作，避免把 `$0` 改掉后影响后续输出
- 处理大文件时，这种“删掉无关字符再取长度”的方式比逐字符循环快很多
