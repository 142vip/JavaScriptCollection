---
title: BM68 矩阵的最小路径和
permalink: /solo-algorithm/interview-101/minPathSum.html
---

# BM68 矩阵的最小路径和

## 题目描述

给定一个 n × m 的矩阵 matrix，从左上角开始每次只能向右或者向下走，最后到达右下角的位置，路径上所有数字累加起来就是路径和，返回所有路径中最小的路径和。

要求：空间复杂度 $O(nm)$，时间复杂度 $O(nm)$。

示例：

```text
输入：[[1, 3, 5, 9], [8, 1, 3, 4], [5, 0, 6, 1], [8, 8, 4, 0]]
输出：12
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

定义 `dp[i][j]` 为从左上角走到 `(i, j)` 的最小路径和：

- 起点 `dp[0][0] = matrix[0][0]`
- 第一行只能从左边过来，第一列只能从上边过来，先单独累加计算
- 其余位置：`dp[i][j] = Math.min(dp[i - 1][j], dp[i][j - 1]) + matrix[i][j]`
- 答案是 `dp[rows - 1][cols - 1]`

## 代码实现

::: code-tabs#min-path-sum
@tab TS
@[code ts](@algorithm/interview-101/ts/动态规划/MinPathSum.ts)

@tab JS
@[code js](@algorithm/interview-101/js/动态规划/MinPathSum.js)

@tab C
@[code c](@algorithm/interview-101/c/动态规划/MinPathSum.c)

@tab Java
@[code java](@algorithm/interview-101/java/动态规划/MinPathSum.java)
:::

## 一些建议

- 第一行和第一列只有单方向可达，初始化不能省
- matrix 有负数时按位置递推依然正确，但不能贪心地只走当前较小的格子
- 空间可以压缩到一维，用列数大小的数组原地更新
