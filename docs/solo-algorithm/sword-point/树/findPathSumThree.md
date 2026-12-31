---
title: 二叉树中和为某一值的路径(三)
permalink: /solo-algorithm/sword-point/find-path-sum-three.html
---

# 二叉树中和为某一值的路径(三)

## 题目描述

给定一棵二叉树的根结点 `root` 和一个整数 `sum`，求该二叉树中结点值之和等于 `sum` 的路径条数。

路径不需要从根结点开始，也不需要在叶子结点结束，但方向必须是向下的（只能从父结点到子结点）。

示例：二叉树 `{10, 5, -3, 3, 2, null, 11, 3, -2, null, 1}`，`sum = 8`，返回 `3`。

- 5 → 3
- 5 → 2 → 1
- -3 → 11

数据范围：结点数 0 ≤ n ≤ 10000，结点值的绝对值不超过 1000。

![二叉树中和为某一值的路径(三)示例](../images/findPathSumThree.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461699865527566)

## 刷题思路

用前缀和 + 哈希表解决。从根结点出发做一次 DFS，维护从根到当前结点的前缀和 `current`，那么以当前结点结尾、和为 `sum` 的路径起点，对应的前缀和是 `current - sum`。

用 `Map` 记录路径上出现过的前缀和及其次数，进入结点时先统计答案，再把当前前缀和加入 `Map`，回溯时减掉，保证 `Map` 里只包含当前路径上的前缀和。

## 代码实现

::: code-tabs#find-path-sum-three
@tab TS
@[code ts](@algorithm/sword-point/ts/树/FindPathSumThree.ts)

@tab JS
@[code js](@algorithm/sword-point/js/树/FindPathSumThree.js)

@tab C
@[code c](@algorithm/sword-point/c/树/FindPathSumThree.c)

@tab Java
@[code java](@algorithm/sword-point/java/树/FindPathSumThree.java)
:::

## 一些建议

- 路径和可能为负，不能靠滑窗单调性剪枝，前缀和是 $O(n)$ 的标准解法
- 回溯时把当前前缀和的计数减一，否则兄弟子树会误用另一条路径的前缀和
- `Map` 初始放一个 `0 -> 1`，表示「从根结点开始」的路径
- 只有正数时每个结点往下暴搜也能过，但复杂度是 $O(n^2)$
