---
title: BM98 螺旋矩阵
permalink: /solo-algorithm/interview-101/spiralMatrix.html
---

# BM98 螺旋矩阵

## 题目描述

给定一个 m × n 大小的矩阵（m 行，n 列），按螺旋的顺序返回矩阵中的所有元素。

要求：空间复杂度 $O(m \times n)$，时间复杂度 $O(m \times n)$。

示例：

```text
输入：[[1, 2, 3], [4, 5, 6], [7, 8, 9]]
输出：[1, 2, 3, 6, 9, 8, 7, 4, 5]
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

按层模拟，用四个边界控制方向：

- 四条边分别用 `top`、`bottom`、`left`、`right` 表示
- 从左到右遍历上边，`top += 1`
- 从上到下遍历右边，`right -= 1`
- 如果 `top <= bottom`，从右到左遍历下边，`bottom -= 1`
- 如果 `left <= right`，从下到上遍历左边，`left += 1`
- 循环直到边界交叉

## 代码实现

::: code-tabs#spiral-matrix
@tab TS
@[code ts](@algorithm/interview-101/ts/模拟/SpiralMatrix.ts)

@tab JS
@[code js](@algorithm/interview-101/js/模拟/SpiralMatrix.js)

@tab C
@[code c](@algorithm/interview-101/c/模拟/SpiralMatrix.c)

@tab Java
@[code java](@algorithm/interview-101/java/模拟/SpiralMatrix.java)
:::

## 一些建议

- 容易出错的是只剩一行或一列时重复遍历，后两次遍历前要判断 `top <= bottom` 和 `left <= right`
- 也可以按方向向量 `(0,1) -> (1,0) -> (0,-1) -> (-1,0)` 配合访问标记模拟，但更费空间
