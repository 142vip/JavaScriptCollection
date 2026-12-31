---
title: BM18 二维数组中的查找
permalink: /solo-algorithm/interview-101/findInMatrix.html
---

# BM18 二维数组中的查找

## 题目描述

在一个二维数组 `matrix` 中，每一行都按照从左到右递增的顺序排序，每一列都按照从上到下递增的顺序排序。请判断数组中是否含有目标值 `target`。

要求：空间复杂度 $O(1)$，时间复杂度 $O(m + n)$。

示例：

```text
输入：[[1, 2, 8, 9], [2, 4, 9, 12], [4, 7, 10, 13], [6, 8, 11, 15]], 7
输出：true
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

从左下角或者右上角开始找，每一步都能排除一行或一列。以右上角 `matrix[0][n - 1]` 为例：

- 当前值等于 `target`，返回 `true`
- 当前值大于 `target`，它下面的元素只会更大，所以整列排除，`col--`
- 当前值小于 `target`，它左边的元素只会更小，所以整行排除，`row++`

这样最多走 `m + n` 步。

## 代码实现

::: code-tabs#find-in-matrix
@tab TS
@[code ts](@algorithm/interview-101/ts/二分查找/FindInMatrix.ts)

@tab JS
@[code js](@algorithm/interview-101/js/二分查找/FindInMatrix.js)

@tab C
@[code c](@algorithm/interview-101/c/二分查找/FindInMatrix.c)

@tab Java
@[code java](@algorithm/interview-101/java/二分查找/FindInMatrix.java)
:::

## 一些建议

- 不要从左上角出发，左上角往右、往下都在变大，排除不了任何方向
- 每次移动能排除一整行或一整列，这是 $O(m + n)$ 的来源
- 空矩阵直接返回 `false`，否则访问 `matrix[0].length` 会抛错
