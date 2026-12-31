---
title: BM67 不同路径的数目(一)
permalink: /solo-algorithm/interview-101/uniquePaths.html
---

# BM67 不同路径的数目(一)

## 题目描述

一个机器人在 m × n 大小的地图的左上角（起点）。机器人每次可以向下或向右移动。机器人要到达地图的右下角（终点），可以有多少种不同的路径从起点走到终点？

要求：空间复杂度 $O(n)$，时间复杂度 $O(mn)$。

示例：

```text
输入：2, 3
输出：3

输入：3, 3
输出：6
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

定义 `dp[i][j]` 为到达格 `(i, j)` 的路径数：

- 第一行和第一列都只有一条路，所以初始值都是 1
- 到达 `(i, j)` 只能从上方 `(i - 1, j)` 或左方 `(i, j - 1)` 过来，所以 `dp[i][j] = dp[i - 1][j] + dp[i][j - 1]`
- 用一维数组原地更新：`dp[j] = dp[j] + dp[j - 1]`，其中 `dp[j]` 是上一行的值，`dp[j - 1]` 是当前行更新后的值

## 代码实现

::: code-tabs#unique-paths
@tab TS
@[code ts](@algorithm/interview-101/ts/动态规划/UniquePaths.ts)

@tab JS
@[code js](@algorithm/interview-101/js/动态规划/UniquePaths.js)

@tab C
@[code c](@algorithm/interview-101/c/动态规划/UniquePaths.c)

@tab Java
@[code java](@algorithm/interview-101/java/动态规划/UniquePaths.java)
:::

## 一些建议

- 一维压缩时每行从 `j = 1` 开始更新，`dp[0]` 保持 1
- 也能用组合数 `C(m + n - 2, m - 1)`，但乘法可能超出 JS 安全整数范围
