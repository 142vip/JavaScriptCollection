---
title: 二叉搜索树的第k大节点
permalink: /solo-algorithm/sword-point/k-node.html
---

# 二叉搜索树的第k大节点

## 题目描述

给定一棵二叉搜索树，请找出其中第 k 大的结点的值。

示例：

```text
输入：{5, 3, 7, 2, 4, 6, 8}, k = 3
输出：6
```

说明：结点值按从大到小排序为 `8, 7, 6, 5, 4, 3, 2`，第 3 大是 6。

数据范围：1 ≤ k ≤ 结点数 ≤ 10000。

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

二叉搜索树的中序遍历是升序，把遍历顺序换成「右子树 -> 根 -> 左子树」就是降序。用栈模拟这种逆中序遍历，数到第 k 个结点时返回它的值。

和求第 k 小结点是同一套代码，只是左右子树压栈的顺序相反。

## 代码实现

::: code-tabs#kthe-node
@tab TS
@[code ts](@algorithm/sword-point/ts/树/KtheNode.ts)

@tab JS
@[code js](@algorithm/sword-point/js/树/KtheNode.js)

@tab C
@[code c](@algorithm/sword-point/c/树/KtheNode.c)

@tab Java
@[code java](@algorithm/sword-point/java/树/KtheNode.java)
:::

## 一些建议

- 第 k 大按降序计数，别和第 k 小的遍历顺序搞混
- 返回值是结点值（数字），不是结点
- k 超过结点数时返回兜底值，这里返回 `-1`，题目保证输入合法时不会走到这个分支
