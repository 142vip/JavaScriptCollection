---
title: BM27 按之字形顺序打印二叉树
permalink: /solo-algorithm/interview-101/zigzagLevelOrder.html
---

# BM27 按之字形顺序打印二叉树

## 题目描述

给定一棵二叉树，按之字形顺序打印：第一层从左到右，第二层从右到左，第三层从左到右，以此类推，每一层作为一行输出。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入：{1, 2, 3, #, #, 4, 5}
输出：[[1], [3, 2], [4, 5]]
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

在层序遍历的基础上加一个方向判断：先按从左到右的顺序收集当前层结点，如果当前层的序号是奇数（从 0 开始计数，即偶数层需要反向），就把这一层的结果反转后再保存。

也可以使用双端队列，奇数层从队头取、偶数层从队尾取，但收集完再用 `reverse()` 更直观，改动也最小。

## 代码实现

::: code-tabs#zigzag-level-order
@tab TS
@[code ts](@algorithm/interview-101/ts/二叉树/ZigzagLevelOrder.ts)

@tab JS
@[code js](@algorithm/interview-101/js/二叉树/ZigzagLevelOrder.js)

@tab C
@[code c](@algorithm/interview-101/c/二叉树/ZigzagLevelOrder.c)

@tab Java
@[code java](@algorithm/interview-101/java/二叉树/ZigzagLevelOrder.java)
:::

## 一些建议

- 把「按层收集」和「是否反向」分开处理，不要纠结左右孩子入队顺序，否则很容易写乱
- 第一层从左到右，反转条件别写反
