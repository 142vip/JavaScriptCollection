---
title: 第一个只出现一次的字符
permalink: /solo-algorithm/sword-point/first-not-repeating-char.html
---

# 第一个只出现一次的字符

## 题目描述

在一个字符串中找到第一个只出现一次的字符，返回它的位置（从 0 开始计数）。如果没有这样的字符，返回 -1。区分大小写。

数据范围：0 ≤ n ≤ 10000，字符串只由字母组成。

示例：输入 `google`，返回 `4`（字符 `l`）。

在线刷题：[牛客网](https://www.nowcoder.com/practice/1c82e8cf713b4bbeb2a5b31cf5b0417c)

## 刷题思路

用 `Map` 统计每个字符出现的次数，然后按原字符串顺序找到第一个次数为 1 的字符，返回其下标。

因为要返回位置而不是字符本身，统计完必须再扫一遍原字符串；直接遍历 `Map` 拿到的是插入顺序，虽然也是首次出现顺序，但回查原串更直观，也不依赖 `Map` 的遍历顺序。

## 代码实现

::: code-tabs#first-not-repeating-char
@tab TS
@[code ts](@algorithm/sword-point/ts/数组和矩阵/FirstNotRepeatingChar.ts)

@tab JS
@[code js](@algorithm/sword-point/js/数组和矩阵/FirstNotRepeatingChar.js)

@tab C
@[code c](@algorithm/sword-point/c/数组和矩阵/FirstNotRepeatingChar.c)

@tab Java
@[code java](@algorithm/sword-point/java/数组和矩阵/FirstNotRepeatingChar.java)
:::

## 一些建议

- 不要对每个字符用 `indexOf` 和 `lastIndexOf` 比较，那是 $O(n^2)$
- 字符集限定字母时可以用长度 52 或 128 的数组代替 `Map`，JS 里没必要为这点常数优化牺牲可读性
- 空字符串返回 -1，循环本身也能覆盖这种情况
