---
title: 树的子结构
permalink: /solo-algorithm/sword-point/hash-subtree.html
---

# 树的子结构

## 题目描述

输入两棵二叉树 A 和 B，判断 B 是不是 A 的子结构。约定空树不是任意一棵树的子结构。

子结构的定义：如果 B 的根结点和 A 中某个结点的结构相同，且 B 的每个结点都能在 A 中找到对应，则 B 是 A 的子结构。不需要遍历完 A 的子树。

示例：A 为 `{8, 8, 7, 9, 2, ..., 4, 7}`，B 为 `{8, 9, 2}`，返回 `true`。

数据范围：0 ≤ 结点数 ≤ 10000。

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

分两步：先写一个 `isSame(a, b)` 判断以 a、b 为根的两棵树是否结构相同（b 为空时视为匹配成功）；再遍历 A 的每个结点，只要有一个结点为根的子树和 B 匹配就返回 `true`。

遍历 A 可以用递归 `hasSubtree(A.left, B) || hasSubtree(A.right, B)`，也可以层序遍历。

## 代码实现

::: code-tabs#has-subtree
@tab TS
@[code ts](@algorithm/sword-point/ts/树/HasSubtree.ts)

@tab JS
@[code js](@algorithm/sword-point/js/树/HasSubtree.js)

@tab C
@[code c](@algorithm/sword-point/c/树/HasSubtree.c)

@tab Java
@[code java](@algorithm/sword-point/java/树/HasSubtree.java)
:::

## 一些建议

- B 为空时返回 `false`，但 `isSame` 中 B 为空要返回 `true`，两个函数的判空语义不同，别写混
- 匹配是「B 包含于 A」，不是两棵树完全相同，A 的子树多出结点不影响结果
- 最坏复杂度 $O(n\cdot m)$，数据量不大可以直接用
