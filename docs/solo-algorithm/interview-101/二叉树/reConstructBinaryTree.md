---
title: BM40 重建二叉树
permalink: /solo-algorithm/interview-101/reConstructBinaryTree.html
---

# BM40 重建二叉树

## 题目描述

给定二叉树的前序遍历和中序遍历的结果，请重建出该二叉树并返回它的根结点。假设输入的前序遍历和中序遍历的结果中都不含重复的数字。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入：前序遍历 [1, 2, 4, 7, 3, 5, 6, 8]，中序遍历 [4, 7, 2, 1, 5, 3, 8, 6]
输出：{1, 2, 3, 4, #, 5, 6, #, 7, #, #, 8}
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

- 前序遍历的第一个元素一定是当前子树根结点
- 在中序遍历中找到根结点的位置 `middle`，`middle` 左边的部分就是左子树，右边就是右子树
- 左子树的结点个数 `middle - left` 决定了前序遍历中左、右子树的划分位置
- 递归构建左右子树并挂到根结点上

## 代码实现

::: code-tabs#re-construct-binary-tree
@tab TS
@[code ts](@algorithm/interview-101/ts/二叉树/ReConstructBinaryTree.ts)

@tab JS
@[code js](@algorithm/interview-101/js/二叉树/ReConstructBinaryTree.js)

@tab C
@[code c](@algorithm/interview-101/c/二叉树/ReConstructBinaryTree.c)

@tab Java
@[code java](@algorithm/interview-101/java/二叉树/ReConstructBinaryTree.java)
:::

## 一些建议

- 用 `slice` 复制子数组写法直观，但每层递归都会复制 $O(n)$ 数据；性能要求高可改成传起止下标
- 递归前先判空、判断 `middle === -1`，否则可能无限递归
