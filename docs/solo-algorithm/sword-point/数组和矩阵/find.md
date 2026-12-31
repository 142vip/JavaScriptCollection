---
title: 二维数组中的查找
permalink: /solo-algorithm/sword-point/find.html
---

# 二维数组中的查找

## 题目描述

在一个二维数组 array 中（每个一维数组长度相同），每一行都按从左到右递增的顺序排序，每一列都按从上到下递增的顺序排序。请完成一个函数，输入这样的一个二维数组和一个整数 target，判断数组中是否含有该整数。

示例：

```text
[
  [1, 2, 8, 9],
  [2, 4, 9, 12],
  [4, 7, 10, 13],
  [6, 8, 11, 15]
]
```

target 为 7 时返回 `true`，target 为 3 时返回 `false`。

在线刷题：[牛客网](https://www.nowcoder.com/practice/abc3fe2ce8e146608e868a70efebf62e)

## 刷题思路

从右上角开始比较：如果当前值等于 target 就返回 `true`；当前值大于 target，说明这一列下面的数都更大，把列号减一；当前值小于 target，说明这一行左边的数都更小，把行号加一。每次比较都能排除一整行或一整列。

也可以从左下角出发，移动方向对称。时间复杂度 $O(m + n)$，额外空间 $O(1)$。

## 代码实现

::: code-tabs#find
@tab TS
@[code ts](@algorithm/sword-point/ts/数组和矩阵/Find.ts)

@tab JS
@[code js](@algorithm/sword-point/js/数组和矩阵/Find.js)

@tab C
@[code c](@algorithm/sword-point/c/数组和矩阵/Find.c)

@tab Java
@[code java](@algorithm/sword-point/java/数组和矩阵/Find.java)
:::

## 一些建议

- 不要从左上角开始，向右和向下都变大，无法决定方向
- 取右上角前先判断空数组和空行，避免访问 `array[0]` 抛错
- 要返回坐标而不是布尔值时，把 `return true` 换成 `[row, col]` 即可
