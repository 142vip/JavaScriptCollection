---
title: 二叉树中和为某一值的路径(一)
permalink: /solo-algorithm/sword-point/has-path-sum.html
---

# 二叉树中和为某一值的路径(一)

## 题目描述

给定一棵二叉树的根结点 `root` 和一个值 `sum`，判断是否存在从根结点到叶子结点的路径，使得路径上所有结点值之和等于 `sum`。

示例：二叉树 `{5, 4, 8, 11, null, 13, 4, 7, 2}`，`sum = 22`，存在路径 `5 -> 4 -> 11 -> 2`，返回 `true`。

数据范围：结点数 0 ≤ n ≤ 10000。

![二叉树中和为某一值的路径(一)示例](../images/hasPathSum.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461699864785772)

## 刷题思路

递归判断：当前结点如果已经是叶子结点，直接比较结点值和剩余目标 `sum`；否则把目标减去当前结点值，递归左右子树，任意一侧满足即可。

时间 $O(n)$，递归深度等于树高，最坏情况下为 $O(n)$。

## 代码实现

::: code-tabs#has-path-sum
@tab TS
@[code ts](@algorithm/sword-point/ts/树/HasPathSum.ts)

@tab JS
@[code js](@algorithm/sword-point/js/树/HasPathSum.js)

@tab C
@[code c](@algorithm/sword-point/c/树/HasPathSum.c)

@tab Java
@[code java](@algorithm/sword-point/java/树/HasPathSum.java)
:::

## 一些建议

- 叶子结点要同时满足 `left`、`right` 都为空，只有一侧为空的结点不是叶子，不能提前当作终点
- 题目只要求存在，找到一条即可返回 `true`，不用统计所有路径
- 根为空时返回 `false`
