---
title: BM29 二叉树中和为某一值的路径(一)
permalink: /solo-algorithm/interview-101/hasPathSum.html
---

# BM29 二叉树中和为某一值的路径(一)

## 题目描述

给定一棵二叉树 `root` 和一个整数 `sum`，判断是否存在一条从根结点到叶子结点的路径，使得路径上所有结点值之和等于 `sum`。路径必须从根结点开始，到叶子结点结束。

要求：空间复杂度 $O(1)$（不计递归栈），时间复杂度 $O(n)$。

示例：

```text
输入：{1, 2, 3}, 3
输出：true
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

递归时把 `sum` 减去当前结点的值，传递给子结点，问题就变成了「子结点到叶子是否存在和为剩余值的路径」。

- 空结点返回 `false`
- 叶子结点不能直接返回 `true`，必须判断 `root.val === sum`
- 非叶子结点只要左子树或右子树满足即可

## 代码实现

::: code-tabs#has-path-sum
@tab TS
@[code ts](@algorithm/interview-101/ts/二叉树/HasPathSum.ts)

@tab JS
@[code js](@algorithm/interview-101/js/二叉树/HasPathSum.js)

@tab C
@[code c](@algorithm/interview-101/c/二叉树/HasPathSum.c)

@tab Java
@[code java](@algorithm/interview-101/java/二叉树/HasPathSum.java)
:::

## 一些建议

- 最容易写错的是空结点直接返回 `true` 或叶子结点不校验剩余值，这会把「路径没走到叶子」算成合法
- 题目要求路径到叶子结束，叶子结点必须单独判断
- 若要求返回所有路径，见剑指 Offer 的「二叉树中和为某一值的路径(二)」
