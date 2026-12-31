---
title: 斐波那契数列
permalink: /solo-algorithm/sword-point/fibonacci.html
---

# 斐波那契数列

## 题目描述

输入一个正整数 n，输出斐波那契数列的第 n 项。

斐波那契数列满足：

- n = 1 和 n = 2 时，`fib(n) = 1`
- n > 2 时，`fib(n) = fib(n - 1) + fib(n - 2)`

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。本题也有 $O(\log n)$ 的解法。

数据范围：1 ≤ n ≤ 40。

在线刷题：[牛客网](https://www.nowcoder.com/practice/c6c7742f5ba7442aada113136ddea0c3)

## 刷题思路

递归写法是 `fib(n) = fib(n - 1) + fib(n - 2)`，但会重复计算大量子问题，n = 40 已经跑不动。

改成递推：只保留最近两个值 `prev`、`curr`，从第 3 项开始循环到第 n 项，每次用两数之和更新。

## 代码实现

::: code-tabs#fibonacci
@tab TS
@[code ts](@algorithm/sword-point/ts/动态规划/Fibonacci.ts)

@tab JS
@[code js](@algorithm/sword-point/js/动态规划/Fibonacci.js)

@tab C
@[code c](@algorithm/sword-point/c/动态规划/Fibonacci.c)

@tab Java
@[code java](@algorithm/sword-point/java/动态规划/Fibonacci.java)
:::

## 一些建议

- 面试先写迭代版本，提一句矩阵快速幂可优化到 $O(\log n)$ 就够，不必主动写矩阵
- 题目从 1 开始，`fib(1) = fib(2) = 1`，别和从 0 开始的版本混了
- n ≤ 2 的边界值提前返回
