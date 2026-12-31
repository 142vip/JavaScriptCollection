---
title: BM24 二叉树的中序遍历
permalink: /solo-algorithm/interview-101/inorderTraversal.html
---

# BM24 二叉树的中序遍历

## 题目描述

给定一棵二叉树的根结点 `root`，返回它的中序遍历序列。中序遍历的顺序是：左子树 → 根结点 → 右子树。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入：{1, #, 2, 3}
输出：[1, 3, 2]
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

按「左根右」的顺序访问：先递归左子树，再记录当前结点的值，最后递归右子树。空结点直接返回。

二叉搜索树的中序遍历结果是升序序列，这个性质在 BM34、BM37 等题目里会反复用到。

## 代码实现

::: code-tabs#inorder-traversal
@tab TS
@[code ts](@algorithm/interview-101/ts/二叉树/InorderTraversal.ts)

@tab JS
@[code js](@algorithm/interview-101/js/二叉树/InorderTraversal.js)

@tab C
@[code c](@algorithm/interview-101/c/二叉树/InorderTraversal.c)

@tab Java
@[code java](@algorithm/interview-101/java/二叉树/InorderTraversal.java)
:::

## 一些建议

- 非递归写法用栈模拟：当前结点一路向左入栈，没有左孩子时弹出栈顶并记录，再转向右子树
- 若题目是「验证二叉搜索树」，中序遍历不需要保存整个数组，用一个 `prev` 记录前一个值即可
