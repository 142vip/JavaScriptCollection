---
title: BM26 求二叉树的层序遍历
permalink: /solo-algorithm/interview-101/levelOrder.html
---

# BM26 求二叉树的层序遍历

## 题目描述

给定一棵二叉树，返回该二叉树的层序遍历结果，结果按层分组，每一层从左到右排列。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入：{3, 9, 20, #, #, 15, 7}
输出：[[3], [9, 20], [15, 7]]
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

用队列做广度优先搜索。每一轮先记录当前队列长度 `size`，它正好是这一层的结点数；循环 `size` 次，每次取队头结点记录值，并把它的左右孩子依次入队。一轮结束后把这一层的结果放进答案。

代码里用 `head` 下标代替 `shift()`，避免数组头部删除带来的 $O(n)$ 开销。

## 代码实现

::: code-tabs#level-order
@tab TS
@[code ts](@algorithm/interview-101/ts/二叉树/LevelOrder.ts)

@tab JS
@[code js](@algorithm/interview-101/js/二叉树/LevelOrder.js)

@tab C
@[code c](@algorithm/interview-101/c/二叉树/LevelOrder.c)

@tab Java
@[code java](@algorithm/interview-101/java/二叉树/LevelOrder.java)
:::

## 一些建议

- 循环前先把 `queue.length - head` 存成 `size`，直接拿 `queue.length` 当条件会把下一层结点混进当前层
- BM27 之字形、BM41 右视图都是在这个模板上改的
