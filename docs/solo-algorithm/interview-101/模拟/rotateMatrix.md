---
title: BM99 顺时针旋转矩阵
permalink: /solo-algorithm/interview-101/rotateMatrix.html
---

# BM99 顺时针旋转矩阵

## 题目描述

有一个 n × n 整数矩阵，请编写一个算法，将矩阵顺时针旋转 90 度。返回旋转后的矩阵。

要求：空间复杂度 $O(n^2)$，时间复杂度 $O(n^2)$。

示例：

```text
输入：[[1, 2, 3], [4, 5, 6], [7, 8, 9]]
输出：[[7, 4, 1], [8, 5, 2], [9, 6, 3]]
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

旋转前后坐标的映射关系：

- 原矩阵位置 `(i, j)` 顺时针旋转 90 度后，会落到新矩阵的 `(j, n - 1 - i)` 位置
- 遍历原矩阵每个元素，直接按映射写入新矩阵即可
- 也可以「先转置再每一行反转」：转置后 `(i, j)` 与 `(j, i)` 互换，再把每行反转就等价于顺时针旋转

## 代码实现

::: code-tabs#rotate-matrix
@tab TS
@[code ts](@algorithm/interview-101/ts/模拟/RotateMatrix.ts)

@tab JS
@[code js](@algorithm/interview-101/js/模拟/RotateMatrix.js)

@tab C
@[code c](@algorithm/interview-101/c/模拟/RotateMatrix.c)

@tab Java
@[code java](@algorithm/interview-101/java/模拟/RotateMatrix.java)
:::

## 一些建议

- 面试常追问原地旋转（$O(1)$ 空间），用「转置 + 每行反转」在原矩阵上操作，会改掉入参
- 坐标变换 `(i, j) -> (j, n - 1 - i)` 要记熟，顺时针、逆时针都能推出来
