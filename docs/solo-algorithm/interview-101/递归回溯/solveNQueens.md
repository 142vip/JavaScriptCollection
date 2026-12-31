---
title: BM59 N皇后问题
permalink: /solo-algorithm/interview-101/solveNQueens.html
---

# BM59 N皇后问题

## 题目描述

给定一个整数 n，返回 n 皇后问题不同的解决方案的数量，即把 n 个皇后放在 n × n 的棋盘上，使得任意两个皇后不能位于同一行、同一列或同一条斜线上。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n!)$。

示例：

```text
输入：4
输出：2

输入：1
输出：1
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

按行放置皇后，用回溯枚举每一列：

- 逐行处理，每行尝试在 `0 ~ n - 1` 列放一个皇后
- 用三个集合记录已被占用的列 `col`、主对角线 `row - col`、副对角线 `row + col`
- 如果当前位置的列或两条对角线被占用，跳过
- 放满 n 行时方案数加一；递归返回后撤销三个集合里的记录

## 代码实现

::: code-tabs#solve-n-queens
@tab TS
@[code ts](@algorithm/interview-101/ts/递归回溯/SolveNQueens.ts)

@tab JS
@[code js](@algorithm/interview-101/js/递归回溯/SolveNQueens.js)

@tab C
@[code c](@algorithm/interview-101/c/递归回溯/SolveNQueens.c)

@tab Java
@[code java](@algorithm/interview-101/java/递归回溯/SolveNQueens.java)
:::

## 一些建议

- 用「行 - 列」和「行 + 列」两个不变量判断对角线冲突，比二维布尔数组省空间，同一条对角线上这两个值相等
- 每次递归返回后要把三处状态从集合里删掉，否则会影响其他分支
