---
title: BM33 二叉树的镜像
permalink: /solo-algorithm/interview-101/mirrorTree.html
---

# BM33 二叉树的镜像

## 题目描述

操作给定的二叉树，将其变换为源二叉树的镜像。镜像就是把每个结点的左右子树交换位置。

要求：空间复杂度 $O(1)$（不计递归栈），时间复杂度 $O(n)$。

示例：

```text
输入：{4, 2, 7, 1, 3, 6, 9}
输出：{4, 7, 2, 9, 6, 3, 1}
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

递归处理每个结点：

- 空结点返回 `null`
- 先递归处理左右子树，得到它们的镜像
- 交换当前结点的左右指针
- 返回当前结点

## 代码实现

::: code-tabs#mirror-tree
@tab TS
@[code ts](@algorithm/interview-101/ts/二叉树/MirrorTree.ts)

@tab JS
@[code js](@algorithm/interview-101/js/二叉树/MirrorTree.js)

@tab C
@[code c](@algorithm/interview-101/c/二叉树/MirrorTree.c)

@tab Java
@[code java](@algorithm/interview-101/java/二叉树/MirrorTree.java)
:::

## 一些建议

- 交换前用临时变量保存镜像结果，直接写 `root.left = root.right` 会丢失原来的左子树
- 先交换再递归也可以，两种顺序结果一样
- 与剑指 Offer 的「二叉树的镜像」是同一题
