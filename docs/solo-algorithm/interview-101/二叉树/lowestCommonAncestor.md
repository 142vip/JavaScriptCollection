---
title: BM38 在二叉树中找到两个节点的最近公共祖先
permalink: /solo-algorithm/interview-101/lowestCommonAncestor.html
---

# BM38 在二叉树中找到两个节点的最近公共祖先

## 题目描述

给定一棵二叉树以及树中的两个结点，找到它们的最近公共祖先。与 BST 不同，这里的二叉树没有左小右大的性质，需要从结构上判断。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入：{3, 5, 1, 6, 2, 0, 8, #, #, 7, 4}, 5, 1
输出：3

输入：{3, 5, 1, 6, 2, 0, 8, #, #, 7, 4}, 6, 4
输出：5
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

递归后序遍历整棵树：

- 当前结点为空，或者就是 `p`、`q` 之一，直接返回当前结点
- 递归左右子树，得到两侧的查找结果
- 如果左右两侧都有结果，说明 `p`、`q` 分居当前结点两侧，当前结点即最近公共祖先
- 否则返回非空的那一侧结果（可能为 `null`）

## 代码实现

::: code-tabs#lowest-common-ancestor
@tab TS
@[code ts](@algorithm/interview-101/ts/二叉树/LowestCommonAncestor.ts)

@tab JS
@[code js](@algorithm/interview-101/js/二叉树/LowestCommonAncestor.js)

@tab C
@[code c](@algorithm/interview-101/c/二叉树/LowestCommonAncestor.c)

@tab Java
@[code java](@algorithm/interview-101/java/二叉树/LowestCommonAncestor.java)
:::

## 一些建议

- 牛客输入是结点值 `o1`、`o2`，可以先按值找到结点再调用本函数，查找时按引用比较即可
- 提前返回依赖 `root === p || root === q` 这个判断，不要漏
