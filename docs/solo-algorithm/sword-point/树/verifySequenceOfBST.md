---
title: 二叉搜索树的后序遍历序列
permalink: /solo-algorithm/sword-point/verify-bst-sequence.html
---

# 二叉搜索树的后序遍历序列

## 题目描述

输入一个整数数组，判断该数组是不是某二叉搜索树的后序遍历结果。如果是则返回 `true`，否则返回 `false`。假设输入的数组的任意两个数字都互不相同。

示例：

```text
输入：[1, 3, 2]
输出：true

输入：[5, 7, 6, 9, 11, 10, 8]
输出：true

输入：[7, 4, 6, 5]
输出：false
```

数据范围：0 ≤ 数组长度 ≤ 1000。

![二叉搜索树的后序遍历序列示例](../images/verifySequenceOfBST.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461699855607710)

## 刷题思路

后序遍历的最后一个元素是根结点。在数组中从左往右找第一个大于根结点的位置，它前面是左子树，后面是右子树。右子树中不能出现小于根结点的值；再递归检查左右两段是否也满足条件。

时间复杂度最坏 $O(n^2)$，数组有序时会退化成每次只切掉一个元素；用单调栈可以做到 $O(n)$。

## 代码实现

::: code-tabs#verify-sequence-of-b-s-t
@tab TS
@[code ts](@algorithm/sword-point/ts/树/VerifySequenceOfBST.ts)

@tab JS
@[code js](@algorithm/sword-point/js/树/VerifySequenceOfBST.js)

@tab C
@[code c](@algorithm/sword-point/c/树/VerifySequenceOfBST.c)

@tab Java
@[code java](@algorithm/sword-point/java/树/VerifySequenceOfBST.java)
:::

## 一些建议

- 先检查右子树是否全部大于根结点，再递归左右两段，顺序别漏
- 空数组按合法返回 `true`，单元素数组必然合法
- 题目假设数值互不相同；若允许重复值，等于根结点的元素属于哪一侧需要另外约定
