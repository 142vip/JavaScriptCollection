---
title: BM34 判断是不是二叉搜索树
permalink: /solo-algorithm/interview-101/isValidBST.html
---

# BM34 判断是不是二叉搜索树

## 题目描述

给定一棵二叉树，判断它是否是二叉搜索树。二叉搜索树满足：任意结点的左子树所有结点值都小于该结点，右子树所有结点值都大于该结点。

要求：空间复杂度 $O(1)$（不计递归栈），时间复杂度 $O(n)$。

示例：

```text
输入：{5, 1, 4, #, #, 3, 6}
输出：false
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

只比较父子结点是不够的，还需要保证子树的所有结点都落在正确的范围内。递归时给每个结点传上下界 `(low, high)`：

- 当前结点值必须严格大于 `low`、严格小于 `high`
- 递归左子树时上界收紧为当前结点值
- 递归右子树时下界收紧为当前结点值

## 代码实现

::: code-tabs#is-valid-b-s-t
@tab TS
@[code ts](@algorithm/interview-101/ts/二叉树/IsValidBST.ts)

@tab JS
@[code js](@algorithm/interview-101/js/二叉树/IsValidBST.js)

@tab C
@[code c](@algorithm/interview-101/c/二叉树/IsValidBST.c)

@tab Java
@[code java](@algorithm/interview-101/java/二叉树/IsValidBST.java)
:::

## 一些建议

- 示例里的 4 在 5 的右子树上却小于 5，只和父结点比较会误判，要用上下界或中序遍历严格递增
- 边界用 `null` 表示；不要拿 `Number.MIN_VALUE` 代替最小值，它是正数
- 空树视为合法的二叉搜索树
