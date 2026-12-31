---
title: 二叉树中和为某一值的路径(二)
permalink: /solo-algorithm/sword-point/find-path-sum.html
---

# 二叉树中和为某一值的路径(二)

## 题目描述

输入一棵二叉树的根结点和一个整数 `target`，按顺序打印出二叉树中结点值的和为 `target` 的所有路径。

路径定义为从树的根结点开始往下一直到叶子结点所经过的结点。返回二维数组，每个元素是一条路径（结点值数组）。

示例：二叉树 `{5, 4, 8, 11, null, 13, 4, 7, 2, null, null, 5, 1}`，`target = 22`，返回 `[[5, 4, 11, 2], [5, 8, 4, 5]]`。

数据范围：结点数 0 ≤ n ≤ 10000，结点值的绝对值不超过 1000。

![二叉树中和为某一值的路径(二)示例](../images/findPath.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461699864980328)

## 刷题思路

DFS 回溯：进入结点时把结点值加入当前路径并累加和，叶子结点且路径和等于 `target` 时记录一份路径副本；回溯时把结点值从路径中移除。

递归结束条件是「到达叶子」，不是「路径和等于 target」，因为结点值可能为负，中途相等后面还可能继续加。

## 代码实现

::: code-tabs#find-path
@tab TS
@[code ts](@algorithm/sword-point/ts/树/FindPath.ts)

@tab JS
@[code js](@algorithm/sword-point/js/树/FindPath.js)

@tab C
@[code c](@algorithm/sword-point/c/树/FindPath.c)

@tab Java
@[code java](@algorithm/sword-point/java/树/FindPath.java)
:::

## 一些建议

- 记录答案时要拷贝当前路径（`[...path]`），否则回溯时的 `pop` 会改掉已保存的路径
- 先判断叶子再判断和，非叶子结点即使和相等也不能算一条路径
- 返回二维数组，没有路径时返回 `[]`
- 本题保持左子树在前的遍历顺序，没有额外要求
