---
title: 圆圈中最后剩下的数
permalink: /solo-algorithm/sword-point/last-remaining.html
---

# 圆圈中最后剩下的数

## 题目描述

0、1、……、n - 1 这 n 个数字排成一个圆圈，从数字 0 开始每次从这个圆圈里删除第 m 个数字（从 0 开始计数得到第一个），求最后剩下的这个数字。

这就是约瑟夫环问题。

示例：

```text
输入：5, 3
返回值：3
```

数据范围：0 ≤ n ≤ 5000，1 ≤ m ≤ 10000。

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

设 `f(n, m)` 表示 n 个人时最后留下的编号。第一轮删除第 m 个后，剩下 n - 1 个人，重新从被删者的下一位开始编号，相当于原编号整体左移 m 位再对 n 取模，所以：

`f(n, m) = (f(n - 1, m) + m) % n`

边界是 `f(1, m) = 0`。按这个递推从 1 推到 n，只需要一个变量，复杂度 $O(n)$。

## 代码实现

::: code-tabs#last-remaining
@tab TS
@[code ts](@algorithm/sword-point/ts/数学/LastRemaining.ts)

@tab JS
@[code js](@algorithm/sword-point/js/数学/LastRemaining.js)

@tab C
@[code c](@algorithm/sword-point/c/数学/LastRemaining.c)

@tab Java
@[code java](@algorithm/sword-point/java/数学/LastRemaining.java)
:::

## 一些建议

- 递推从 `i = 2` 推到 n，`result` 初始为 0 对应 `f(1, m)`
- 题目要求 n = 0 时返回 -1，要单独判断
- 数组模拟环形链表是 $O(nm)$，数据量一大就超时；能写递推就写递推
