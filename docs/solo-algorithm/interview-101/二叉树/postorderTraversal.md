---
title: BM25 二叉树的后序遍历
permalink: /solo-algorithm/interview-101/postorderTraversal.html
---

# BM25 二叉树的后序遍历

## 题目描述

给定一棵二叉树的根结点 `root`，返回它的后序遍历序列。后序遍历的顺序是：左子树 → 右子树 → 根结点。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入：{1, #, 2, 3}
输出：[3, 2, 1]
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

按「左右根」的顺序访问：先递归左子树，再递归右子树，最后记录当前结点的值。空结点直接返回。

后序遍历常用于需要先处理子结点再处理父结点的场景，比如求树的高度、释放树结点。

## 代码实现

::: code-tabs#postorder-traversal
@tab TS
@[code ts](@algorithm/interview-101/ts/二叉树/PostorderTraversal.ts)

@tab JS
@[code js](@algorithm/interview-101/js/二叉树/PostorderTraversal.js)

@tab C
@[code c](@algorithm/interview-101/c/二叉树/PostorderTraversal.c)

@tab Java
@[code java](@algorithm/interview-101/java/二叉树/PostorderTraversal.java)
:::

## 一些建议

- 后序的非递归写法比前序、中序绕，常见做法是按「根右左」遍历后再反转结果
- 递归超时或栈溢出时再考虑迭代
- 本题输入用 `#` 表示空结点，本地测试要自己建树
