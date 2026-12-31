---
title: BM57 岛屿数量
permalink: /solo-algorithm/interview-101/numIslands.html
---

# BM57 岛屿数量

## 题目描述

给一个 `'0'` 和 `'1'` 组成的二维网格，其中 `'0'` 代表水域，`'1'` 代表陆地。岛屿是由四面相连的 `'1'` 组成的一个最大区域，假设网格的四条边均被水包围，求岛屿的数量。

要求：空间复杂度 $O(mn)$，时间复杂度 $O(mn)$。

示例：

```text
输入：[
  ['1', '1', '0', '0', '0'],
  ['1', '1', '0', '0', '0'],
  ['0', '0', '1', '0', '0'],
  ['0', '0', '0', '1', '1']
]
输出：3
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

遍历网格，每遇到一个 `'1'` 就说明发现一座新岛，岛屿数量加一，然后用 DFS 把与它相连的所有 `'1'` 都「淹没」掉（改成 `'0'`），避免后续重复计数：

- DFS 从当前格子出发，向上下左右四个方向扩散
- 越界或者不是 `'1'` 就返回
- 访问过的格子立即标记为 `'0'`

## 代码实现

::: code-tabs#num-islands
@tab TS
@[code ts](@algorithm/interview-101/ts/递归回溯/NumIslands.ts)

@tab JS
@[code js](@algorithm/interview-101/js/递归回溯/NumIslands.js)

@tab C
@[code c](@algorithm/interview-101/c/递归回溯/NumIslands.c)

@tab Java
@[code java](@algorithm/interview-101/java/递归回溯/NumIslands.java)
:::

## 一些建议

- 直接在原网格上把 `'1'` 改成 `'0'` 当访问标记，省掉 `visited`；不想改入参就单独开布尔矩阵
- 网格很大时递归可能爆栈，可以换 BFS 队列实现
