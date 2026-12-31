---
title: BM23 二叉树的前序遍历
permalink: /solo-algorithm/interview-101/preorderTraversal.html
---

# BM23 二叉树的前序遍历

## 题目描述

给定一棵二叉树的根结点 `root`，返回它的前序遍历序列。前序遍历的顺序是：根结点 → 左子树 → 右子树。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入：{1, #, 2, 3}
输出：[1, 2, 3]
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

按「根左右」的顺序访问：先记录当前结点的值，再递归处理左子树，最后递归处理右子树。遇到空结点直接返回。

前序遍历、中序遍历、后序遍历三种写法的区别只有访问根结点这一行代码的位置。

## 代码实现

::: code-tabs#preorder-traversal
@tab TS
@[code ts](@algorithm/interview-101/ts/二叉树/PreorderTraversal.ts)

@tab JS
@[code js](@algorithm/interview-101/js/二叉树/PreorderTraversal.js)

@tab C
@[code c](@algorithm/interview-101/c/二叉树/PreorderTraversal.c)

@tab Java
@[code java](@algorithm/interview-101/java/二叉树/PreorderTraversal.java)
:::

## 一些建议

- 递归写法最直观，空树返回空数组
- 非递归用显式栈：根先入栈，弹出时记录值，右孩子先入栈、左孩子后入栈，这样左孩子先被弹出
- 树很深时递归有栈溢出风险，数据量 10⁵ 级别要改成迭代
