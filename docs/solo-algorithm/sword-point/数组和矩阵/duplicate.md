---
title: 数组中重复的数字
permalink: /solo-algorithm/sword-point/duplicate.html
---

# 数组中重复的数字

## 题目描述

在一个长度为 `n` 的数组 `numbers` 里，所有数字都在 0 ~ n-1 的范围内。数组中有些数字是重复的，但不知道有几个数字重复，也不知道每个数字重复几次。请找出数组中任意一个重复的数字。

如果输入不合法（数组为空、元素越界）或者数组中没有重复数字，返回 -1。

示例：输入 `[2, 3, 1, 0, 2, 5, 3]`，返回 `2` 或 `3`。

数据范围：0 ≤ n ≤ 10000。

在线刷题：[牛客网](https://www.nowcoder.com/practice/6fe361ede7e54db1b84adc81d09d8524)

## 刷题思路

常规做法是边遍历边记录出现过的数字。用一个长度为 n 的布尔数组或 `Set`，第一次见到某个数时记下来，再次遇到就直接返回。

如果面试官要求 $O(1)$ 额外空间，可以用原地交换：让下标 i 的位置上放数字 i，当 `numbers[i] !== i` 时不断交换，直到当前位置放对或者发现要交换的两个数相等。这种做法会修改原数组，需要先和面试官确认。

## 代码实现

::: code-tabs#duplicate
@tab TS
@[code ts](@algorithm/sword-point/ts/数组和矩阵/Duplicate.ts)

@tab JS
@[code js](@algorithm/sword-point/js/数组和矩阵/Duplicate.js)

@tab C
@[code c](@algorithm/sword-point/c/数组和矩阵/Duplicate.c)

@tab Java
@[code java](@algorithm/sword-point/java/数组和矩阵/Duplicate.java)
:::

## 一些建议

- 范围合法性检查放在查重之前，题目明确越界要返回 -1
- 布尔数组和 `Set` 都是 $O(n)$，日常写 `Set` 更短；追问空间复杂度时再给原地交换版本
- 只要求返回任意一个重复数字，不需要统计全部重复值
