---
title: 跳台阶扩展问题
permalink: /solo-algorithm/sword-point/jump-floor-random.html
---

# 跳台阶扩展问题

## 题目描述

一只青蛙一次可以跳上 1 级台阶，也可以跳上 2 级……它也可以跳上 n 级。求该青蛙跳上一个 n 级台阶（n 为正整数）总共有多少种跳法。

数据范围：1 ≤ n ≤ 20。

进阶：空间复杂度 $O(1)$，时间复杂度 $O(1)$。

在线刷题：[牛客网](https://www.nowcoder.com/practice/22243d016f6b47f2a6928b4313c85387)

## 刷题思路

按第一次跳的级数分类：跳 1 级剩下 n - 1 级有 `G(n - 1)` 种，跳 2 级有 `G(n - 2)` 种，……，跳 n 级有 1 种，所以：

`G(n) = G(n - 1) + G(n - 2) + ... + G(1) + 1`

而 `G(n - 1) = G(n - 2) + ... + G(1) + 1`，两式相减得 `G(n) = 2 * G(n - 1)`。又 `G(1) = 1`，所以 `G(n) = 2^(n - 1)`。

也有更直观的理解：除最后一级台阶必须落脚外，前面的 n - 1 级每级都有「踩」或「不踩」两种选择。

## 代码实现

::: code-tabs#jump-floor-i-i
@tab TS
@[code ts](@algorithm/sword-point/ts/动态规划/JumpFloorII.ts)

@tab JS
@[code js](@algorithm/sword-point/js/动态规划/JumpFloorII.js)

@tab C
@[code c](@algorithm/sword-point/c/动态规划/JumpFloorII.c)

@tab Java
@[code java](@algorithm/sword-point/java/动态规划/JumpFloorII.java)
:::

## 一些建议

- n 不超过 20 时结果在安全整数内，可以直接用 `2 ** (n - 1)`；数据范围更大就要像快速幂那样取模
- 推导记住「两式相减」这个套路，等差累加型递推都能这样化简
- 指数是 `n - 1` 而不是 `n`，n = 1 时结果应为 1
