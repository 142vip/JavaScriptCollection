---
title: 对称的二叉树
permalink: /solo-algorithm/sword-point/is-symmetrical.html
---

# 对称的二叉树

## 题目描述

请实现一个函数，用来判断一棵二叉树是不是对称的。如果一棵二叉树和它的镜像一样，那么它是对称的。

对称二叉树的定义：对于树中任意两个对称结点，它们的值相同；一个结点的左子树和另一个结点的右子树对称，右子树和另一个结点的左子树对称。

示例：`{1, 2, 2, 3, 4, 4, 3}` 返回 `true`，`{1, 2, 2, null, 3, null, 3}` 返回 `false`。

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

写一个辅助函数比较两棵树是否互为镜像：两棵树都为空返回 `true`，一个为空返回 `false`，根结点值不同返回 `false`；然后递归比较 `a.left` 与 `b.right`、`a.right` 与 `b.left`。

主函数传入 `root.left` 和 `root.right` 比较即可。

## 代码实现

::: code-tabs#is-symmetrical
@tab TS
@[code ts](@algorithm/sword-point/ts/树/IsSymmetrical.ts)

@tab JS
@[code js](@algorithm/sword-point/js/树/IsSymmetrical.js)

@tab C
@[code c](@algorithm/sword-point/c/树/IsSymmetrical.c)

@tab Java
@[code java](@algorithm/sword-point/java/树/IsSymmetrical.java)
:::

## 一些建议

- 交叉比较（左对右、右对左），写成同侧比较就变成判断两棵子树相等
- 空树视为对称，返回 `true`
- 递归的返回条件要覆盖「都为空」「一空一不空」「值不等」三种情况
