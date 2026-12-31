---
title: BM61 矩阵最长递增路径
permalink: /solo-algorithm/interview-101/longestIncreasingPath.html
---

# BM61 矩阵最长递增路径

## 题目描述

给定一个 n 行 m 列矩阵 matrix，矩阵内所有数均为非负整数。你需要在矩阵中找到一条最长路径，使得这条路径上的元素是递增的。路径每次只能向上、下、左、右移动一格，不能走回头路。

要求：空间复杂度 $O(nm)$，时间复杂度 $O(nm)$。

示例：

```text
输入：[[1, 2], [4, 3]]
输出：4

输入：[[1, 2, 3], [4, 5, 6], [7, 8, 9]]
输出：5
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

DFS + 记忆化搜索：

- `memo[row][col]` 表示从 `(row, col)` 出发的最长递增路径长度，初始化为 0
- 从某点向四个方向扩展时，只有下一个格子的值大于当前值才继续
- 递归求出子问题的最大值后 `+ 1`，缓存到 `memo` 中
- 对所有格子取最大值作为答案

## 代码实现

::: code-tabs#longest-increasing-path
@tab TS
@[code ts](@algorithm/interview-101/ts/递归回溯/LongestIncreasingPath.ts)

@tab JS
@[code js](@algorithm/interview-101/js/递归回溯/LongestIncreasingPath.js)

@tab C
@[code c](@algorithm/interview-101/c/递归回溯/LongestIncreasingPath.c)

@tab Java
@[code java](@algorithm/interview-101/java/递归回溯/LongestIncreasingPath.java)
:::

## 一些建议

- 路径严格递增，图里没有环，不需要额外 `visited`，靠「下一个值更大」就不会回头
- 不加记忆化会指数级重复计算，每个格子只算一次即可
- 空矩阵返回 0
