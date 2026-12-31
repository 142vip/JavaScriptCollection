---
title: 判断是不是平衡二叉树
permalink: /solo-algorithm/sword-point/is-balance-tree.html
---

# 判断是不是平衡二叉树

## 题目描述

输入一棵二叉树的根结点，判断该树是不是平衡二叉树。

平衡二叉树：任意结点的左右子树深度差的绝对值不超过 1，并且左右子树都是平衡二叉树。

示例：`{1, 2, 3}` 返回 `true`，`{1, 2, null, 3}` 返回 `false`。

数据范围：0 ≤ 结点数 ≤ 10000。

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461699857507539)

## 刷题思路

在求树高的同时做判断：递归返回子树高度，如果某个结点的左右子树高度差超过 1，直接返回 `-1` 表示不平衡；上层收到 `-1` 后也直接返回 `-1`，不再重复计算高度。

一次后序遍历就能判完，时间复杂度 $O(n)$。

## 代码实现

::: code-tabs#is-balanced-tree
@tab TS
@[code ts](@algorithm/sword-point/ts/树/IsBalancedTree.ts)

@tab JS
@[code js](@algorithm/sword-point/js/树/IsBalancedTree.js)

@tab C
@[code c](@algorithm/sword-point/c/树/IsBalancedTree.c)

@tab Java
@[code java](@algorithm/sword-point/java/树/IsBalancedTree.java)
:::

## 一些建议

- 不要对每个结点单独求左右子树深度，那是 $O(n^2)$，树退化时会超时
- 用 `-1` 标记不平衡，正常树高不会是负数，不会和合法结果冲突
- 每个结点只算一次高度，空树视为平衡
