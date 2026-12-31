---
title: 二叉树的下一个结点
permalink: /solo-algorithm/sword-point/get-next-node.html
---

# 二叉树的下一个结点

## 题目描述

给定一个二叉树和其中的一个结点，请找出中序遍历顺序的下一个结点并且返回。注意，树中的结点不仅包含左右子结点，还包含指向父结点的指针（本题用 `TreeLinkNode` 表示，`next` 指向父结点）。

如果不存在下一个结点，返回 `null`。

示例：中序遍历序列为 `4, 2, 5, 1, 3`，结点 2 的下一个结点是 5，结点 1 的下一个结点是 3，结点 3 没有下一个结点，返回 `null`。

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

分三种情况：

1. 当前结点有右子树：下一个结点是右子树中最左的结点。
2. 当前结点没有右子树，且它是父结点的左孩子：下一个结点就是父结点。
3. 当前结点没有右子树，且它是父结点的右孩子：沿着父结点向上找，直到找到一个「自己是左孩子」的父结点，该父结点就是下一个结点；一直找到根都没有则返回 `null`。

## 代码实现

::: code-tabs#get-next
@tab TS
@[code ts](@algorithm/sword-point/ts/树/GetNext.ts)

@tab JS
@[code js](@algorithm/sword-point/js/树/GetNext.js)

@tab C
@[code c](@algorithm/sword-point/c/树/GetNext.c)

@tab Java
@[code java](@algorithm/sword-point/java/树/GetNext.java)
:::

## 一些建议

- 先处理有右子树的分支，最简单
- 后两种情况可以合并成一个循环：当前结点是父结点的右孩子就一直向上爬，最后返回父结点
- 结点里的 `next` 指向父结点，不是下一个结点，别和链表搞混
