---
title: BM30 二叉搜索树与双向链表
permalink: /solo-algorithm/interview-101/bstToDLL.html
---

# BM30 二叉搜索树与双向链表

## 题目描述

输入一棵二叉搜索树，将该二叉搜索树转换成一个排序的双向链表。要求不能创建任何新的结点，只能调整树中结点指针的指向。

要求：空间复杂度 $O(1)$（不计递归栈），时间复杂度 $O(n)$。

示例：

```text
输入：{5, 3, 7, 1, 4, 6, 8}
输出：双向链表 1 <-> 3 <-> 4 <-> 5 <-> 6 <-> 7 <-> 8，返回头结点 1
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

二叉搜索树的中序遍历就是升序序列，所以按中序遍历依次处理结点即可。用 `prev` 记录上一个访问的结点：

- 第一个结点作为链表头 `head`
- 后续结点：`prev.right = node`，`node.left = prev`
- 处理完当前结点后更新 `prev = node`

## 代码实现

::: code-tabs#bst-to-d-l-l
@tab TS
@[code ts](@algorithm/interview-101/ts/二叉树/BstToDLL.ts)

@tab JS
@[code js](@algorithm/interview-101/js/二叉树/BstToDLL.js)

@tab C
@[code c](@algorithm/interview-101/c/二叉树/BstToDLL.c)

@tab Java
@[code java](@algorithm/interview-101/java/二叉树/BstToDLL.java)
:::

## 一些建议

- 先保存 `prev` 再修改 `node.left`，左右指针要成对设置
- 转换会修改原树：头结点 `left` 为 `null`，尾结点 `right` 为 `null`
- 若题目要求循环链表，再把尾结点 `right` 指向头结点、头结点 `left` 指向尾结点
