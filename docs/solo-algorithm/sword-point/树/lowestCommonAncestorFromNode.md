---
title: 在二叉树中找到两个节点的最近公共祖先
permalink: /solo-algorithm/sword-point/lowest-common-ancestor-node.html
---

# 在二叉树中找到两个节点的最近公共祖先

## 题目描述

给定一棵普通二叉树（不一定是二叉搜索树）和两个结点值 `o1`、`o2`，找到这两个结点的最近公共祖先，返回祖先结点的值。

题目保证 o1、o2 存在且互不相同。

示例：二叉树 `{3, 5, 1, 6, 2, 0, 8, null, null, 7, 4}`，`o1 = 5`、`o2 = 1`，返回 `3`。

数据范围：结点数 0 ≤ n ≤ 10000。

![在二叉树中找到两个节点的最近公共祖先示例](../images/lowestCommonAncestorFromNode.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461699857898221)

## 刷题思路

后序递归：如果当前结点为空，或者就是 o1、o2 之一，直接返回当前结点。然后递归左右子树，如果左右子树都找到了目标结点，说明当前结点就是最近公共祖先；如果只有一侧找到，就把那一侧的结果向上返回。

每个结点只访问一次，时间复杂度 $O(n)$。

## 代码实现

::: code-tabs#lowest-common-ancestor-from-node
@tab TS
@[code ts](@algorithm/sword-point/ts/树/LowestCommonAncestorFromNode.ts)

@tab JS
@[code js](@algorithm/sword-point/js/树/LowestCommonAncestorFromNode.js)

@tab C
@[code c](@algorithm/sword-point/c/树/LowestCommonAncestorFromNode.c)

@tab Java
@[code java](@algorithm/sword-point/java/树/LowestCommonAncestorFromNode.java)
:::

## 一些建议

- 普通二叉树不能靠比较大小决定方向，必须遍历左右子树
- 用 `null` 表示「没找到」，不要用 `-1` 之类做标记，结点值可能为负数，会产生歧义
- 要求返回结点本身时，把最外层改成返回 `node` 即可
