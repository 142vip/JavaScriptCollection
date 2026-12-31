---
title: 跳台阶
permalink: /solo-algorithm/interview-101/jumpFloor.html
---

# 跳台阶

## 题目描述

一只青蛙一次可以跳上 1 级台阶，也可以跳上 2 级台阶。求该青蛙跳上一个 n 级的台阶总共有多少种跳法（先后次序不同算不同结果）。

要求：时间复杂度 $O(n)$，空间复杂度 $O(1)$。

数据范围：1 ≤ n ≤ 40。

在线刷题：[牛客网](https://www.nowcoder.com/practice/8c82a5b80378478f9484d87d1c5f12a4)

## 刷题思路

到达第 n 级台阶的最后一步只有两种可能：

- 从第 n - 1 级跳 1 级上来，有 `G(n - 1)` 种
- 从第 n - 2 级跳 2 级上来，有 `G(n - 2)` 种

所以 `G(n) = G(n - 1) + G(n - 2)`，其中 `G(1) = 1`、`G(2) = 2`。这就是斐波那契数列的递推式，只是起始项不同，同样用两个变量滚动递推。

## 代码实现

::: code-tabs#jump-floor
@tab TS
@[code ts](@algorithm/interview-101/ts/动态规划/JumpFloor.ts)

@tab JS
@[code js](@algorithm/interview-101/js/动态规划/JumpFloor.js)

@tab C
@[code c](@algorithm/interview-101/c/动态规划/JumpFloor.c)

@tab Java
@[code java](@algorithm/interview-101/java/动态规划/JumpFloor.java)
:::

## 一些建议

- 初始值别写错：本题 `G(1) = 1`、`G(2) = 2`，斐波那契是 1、1、2
- 和「斐波那契数列」对照看，递推完全一样，只差前两项
- 解释思路时按最后一步分类（走 1 阶还是 2 阶），比背公式好
