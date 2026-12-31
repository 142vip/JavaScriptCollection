---
title: BM36 判断是不是平衡二叉树
permalink: /solo-algorithm/interview-101/isBalanced.html
---

# BM36 判断是不是平衡二叉树

## 题目描述

输入一棵二叉树，判断它是否是平衡二叉树。平衡二叉树要求：任意结点的左右子树高度差的绝对值不超过 1。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入：{1, 2, 3, #, #, 4, 5}
输出：true

输入：{1, 2, 3, 4, 5, #, #, 6}
输出：false
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

在求树高的同时判断是否平衡，避免每个结点都重复计算高度：

- 空树高度为 0
- 递归求左右子树高度，只要有一侧返回 -1 说明已经不平衡，直接返回 -1
- 左右高度差大于 1 返回 -1，否则返回 `Math.max(left, right) + 1`
- 最终根结点返回值不为 -1 就是平衡二叉树

## 代码实现

::: code-tabs#is-balanced
@tab TS
@[code ts](@algorithm/interview-101/ts/二叉树/IsBalanced.ts)

@tab JS
@[code js](@algorithm/interview-101/js/二叉树/IsBalanced.js)

@tab C
@[code c](@algorithm/interview-101/c/二叉树/IsBalanced.c)

@tab Java
@[code java](@algorithm/interview-101/java/二叉树/IsBalanced.java)
:::

## 一些建议

- 用 `-1` 标记不平衡，可以在一趟递归里同时求高度和判断，时间从 $O(n^2)$ 降到 $O(n)$
- 空树是平衡的；子树返回值出现负数时要优先处理，不要继续算高度
