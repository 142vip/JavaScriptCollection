---
title: 二叉搜索树的第k个节点
permalink: /solo-algorithm/sword-point/bst-k-node.html
---

# 二叉搜索树的第k个节点

## 题目描述

给定一棵二叉搜索树，请找出其中第 k 小的结点（按结点值从小到大数）。

示例：

```text
输入：{5, 3, 7, 2, 4, 6, 8}, k = 3
输出：结点 4
```

数据范围：1 ≤ k ≤ 树结点数 ≤ 10000。

![二叉搜索树的第k个节点示例](../images/bstKNode.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461699856363112)

## 刷题思路

二叉搜索树的中序遍历结果是递增序列，所以中序遍历的第 k 个结点就是答案。

可以用递归中序，也可以用栈模拟中序，遍历到第 k 个结点直接返回，不必遍历完整棵树。

## 代码实现

::: code-tabs#bst-k-node
@tab TS
@[code ts](@algorithm/sword-point/ts/树/BstKNode.ts)

@tab JS
@[code js](@algorithm/sword-point/js/树/BstKNode.js)

@tab C
@[code c](@algorithm/sword-point/c/树/BstKNode.c)

@tab Java
@[code java](@algorithm/sword-point/java/树/BstKNode.java)
:::

## 一些建议

- 题目要求返回结点本身，不是结点值，别返回 `node.val`
- k 从 1 开始计数，循环里递减到 0 时返回当前结点，比用数组下标更不容易差一位
- 树为空或 k 超过结点数时返回 `null`
