---
title: 二叉搜索树与双向链表
permalink: /solo-algorithm/sword-point/bst-convert.html
---

# 二叉搜索树与双向链表

## 题目描述

输入一棵二叉搜索树，将该二叉搜索树转换成一个排序的双向链表。

要求：

- 不能创建任何新的结点，只能调整树中结点指针的指向
- 转换后，原树结点的左指针作为双向链表的 `prev`，右指针作为 `next`
- 返回双向链表的头结点

示例：输入 `{4, 2, 5, 1, 3}`，返回有序双向链表的头结点 `1`。

![二叉搜索树与双向链表示例](../images/convert.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461699856748932)

## 刷题思路

二叉搜索树的中序遍历是递增序列，中序遍历过程中相邻访问的结点在双向链表里也相邻。用一个 `prev` 记录上一个访问的结点、用 `head` 记录第一个结点：

- 第一个结点：`head = node`
- 之后的结点：`prev.right = node`，`node.left = prev`
- 每处理完一个结点，`prev = node`

遍历结束后把最后一个结点的右指针置为 `null` 返回 `head`。

## 代码实现

::: code-tabs#convert
@tab TS
@[code ts](@algorithm/sword-point/ts/树/Convert.ts)

@tab JS
@[code js](@algorithm/sword-point/js/树/Convert.js)

@tab C
@[code c](@algorithm/sword-point/c/树/Convert.c)

@tab Java
@[code java](@algorithm/sword-point/java/树/Convert.java)
:::

## 一些建议

- 递归会改写结点的 `left`/`right`，要先递归左子树，再用上一步保存的上下文处理指针，不能在进入结点时就覆盖右子树
- 返回的 `head` 必须是中序第一个结点，不是原来的根结点
- `prev` 和 `head` 需要跨递归层级修改，用闭包变量或挂在对象上，不要写成递归函数的局部变量
