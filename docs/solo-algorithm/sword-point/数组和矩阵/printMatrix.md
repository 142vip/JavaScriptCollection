---
title: 顺时针打印矩阵
permalink: /solo-algorithm/sword-point/print-matrix.html
---

# 顺时针打印矩阵

## 题目描述

输入一个矩阵，按照从外向里以顺时针的顺序依次打印出每一个数字。

示例：

```text
输入：
[
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16]
]

输出：
[1, 2, 3, 4, 8, 12, 16, 15, 14, 13, 9, 5, 6, 7, 11, 10]
```

数据范围：`0 <= matrix.length <= 100`，`0 <= matrix[i].length <= 100`。

在线刷题：[牛客网](https://www.nowcoder.com/practice/9b4c81a02cd34f76be2659fa0d54342a)

## 刷题思路

维护上下左右四个边界：先打印上边一行，然后上边界下移；再打印右边一列，右边界左移；接着打印下边一行，下边界上移；最后打印左边一列，左边界右移。循环到边界交错为止。

打印完上边和右边后，要再判断一次 `top <= bottom` 和 `left <= right`，否则只剩一行或一列时会把同一批元素打印两次。

## 代码实现

::: code-tabs#print-matrix
@tab TS
@[code ts](@algorithm/sword-point/ts/数组和矩阵/PrintMatrix.ts)

@tab JS
@[code js](@algorithm/sword-point/js/数组和矩阵/PrintMatrix.js)

@tab C
@[code c](@algorithm/sword-point/c/数组和矩阵/PrintMatrix.c)

@tab Java
@[code java](@algorithm/sword-point/java/数组和矩阵/PrintMatrix.java)
:::

## 一些建议

- 这类题考的是边界控制，不是算法技巧，写完用 1×1、1×N、N×1、2×2 几个矩阵各走一遍
- 矩阵为空或存在空行时直接返回空数组，不要先取 `matrix[0][0]`
- 牛客输入可能是 `[]`，空判断放在最前面
