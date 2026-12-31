---
title: 二叉搜索树的最近公共祖先
permalink: /solo-algorithm/sword-point/lowest-common-ancestor-tree.html
---

# 二叉搜索树的最近公共祖先

## 题目描述

给定一个二叉搜索树，找到该树中两个指定结点的最近公共祖先。

参数说明：`root` 为二叉搜索树根结点，`p`、`q` 为两个结点的值（题目保证值不同，且都在树中），返回最近公共祖先结点的值。

示例：二叉搜索树 `{6, 2, 8, 0, 4, 7, 9, null, null, 3, 5}`，`p = 2`、`q = 8`，返回 `6`。

![二叉搜索树的最近公共祖先示例](../images/lowestCommonAncestor.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461699858890043)

## 刷题思路

利用二叉搜索树的性质：如果 p、q 都小于当前结点值，说明它们都在左子树，往左走；都大于当前结点值，说明都在右子树，往右走；否则当前结点就是分叉点，也就是最近公共祖先。

从头结点一路向下走即可，不需要递归，时间复杂度 $O(h)$。

## 代码实现

::: code-tabs#lowest-common-ancestor
@tab TS
@[code ts](@algorithm/sword-point/ts/树/LowestCommonAncestor.ts)

@tab JS
@[code js](@algorithm/sword-point/js/树/LowestCommonAncestor.js)

@tab C
@[code c](@algorithm/sword-point/c/树/LowestCommonAncestor.c)

@tab Java
@[code java](@algorithm/sword-point/java/树/LowestCommonAncestor.java)
:::

## 一些建议

- 返回值是结点的值而不是结点
- 没有单独写 p 或 q 等于当前结点的分支：若 p 等于当前结点、q 在它的子树里，循环仍会返回当前结点值，结果正确
