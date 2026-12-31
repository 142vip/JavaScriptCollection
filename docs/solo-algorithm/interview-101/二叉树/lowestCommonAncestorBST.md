---
title: BM37 二叉搜索树的最近公共祖先
permalink: /solo-algorithm/interview-101/lowestCommonAncestorBST.html
---

# BM37 二叉搜索树的最近公共祖先

## 题目描述

给定一棵二叉搜索树，以及树中的两个结点 `p`、`q`，找到它们的最近公共祖先。最近公共祖先指离两个结点最近的公共父结点，一个结点也可以是它自身的祖先。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

示例：

```text
输入：{5, 3, 7, 1, 4}, 1, 4
输出：3
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

利用二叉搜索树「左小右大」的性质，从根结点开始迭代：

- 如果 `p`、`q` 的值都小于当前结点，说明两者都在左子树，往左走
- 如果 `p`、`q` 的值都大于当前结点，说明两者都在右子树，往右走
- 否则说明两个结点分居当前结点两侧（或其中之一就是当前结点），当前结点就是最近公共祖先

## 代码实现

::: code-tabs#lowest-common-ancestor-b-s-t
@tab TS
@[code ts](@algorithm/interview-101/ts/二叉树/LowestCommonAncestorBST.ts)

@tab JS
@[code js](@algorithm/interview-101/js/二叉树/LowestCommonAncestorBST.js)

@tab C
@[code c](@algorithm/interview-101/c/二叉树/LowestCommonAncestorBST.c)

@tab Java
@[code java](@algorithm/interview-101/java/二叉树/LowestCommonAncestorBST.java)
:::

## 一些建议

- 比较条件不要写成 `>=` / `<=` 然后跳过当前结点，其中一个结点正好是当前结点时会错过正确祖先
- 能用 BST 性质就不必用后序遍历的通用解法，迭代写法还能省掉递归栈
