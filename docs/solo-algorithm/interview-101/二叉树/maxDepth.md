---
title: BM28 二叉树的最大深度
permalink: /solo-algorithm/interview-101/maxDepth.html
---

# BM28 二叉树的最大深度

## 题目描述

给定一棵二叉树，返回它的最大深度。深度指从根结点到最远叶子结点路径上的结点数。

要求：空间复杂度 $O(1)$（不计递归栈），时间复杂度 $O(n)$。

示例：

```text
输入：{1, 2, 3, #, #, #, 4}
输出：3
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

递归定义：空树深度为 0；非空树的深度等于左右子树最大深度加 1。

代码只有一行递归，每个结点访问一次，时间复杂度 $O(n)$。

## 代码实现

::: code-tabs#max-depth
@tab TS
@[code ts](@algorithm/interview-101/ts/二叉树/MaxDepth.ts)

@tab JS
@[code js](@algorithm/interview-101/js/二叉树/MaxDepth.js)

@tab C
@[code c](@algorithm/interview-101/c/二叉树/MaxDepth.c)

@tab Java
@[code java](@algorithm/interview-101/java/二叉树/MaxDepth.java)
:::

## 一些建议

- 空树返回 0 的基准条件不能漏，否则叶子结点会继续访问 `null`
- 求最小深度不能只把 `Math.max` 换成 `Math.min`，单侧为空时不能把空子树当最短路径，需要单独判断
