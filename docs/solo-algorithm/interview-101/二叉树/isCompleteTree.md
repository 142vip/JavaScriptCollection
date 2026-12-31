---
title: BM35 判断是不是完全二叉树
permalink: /solo-algorithm/interview-101/isCompleteTree.html
---

# BM35 判断是不是完全二叉树

## 题目描述

给定一棵二叉树，判断它是否是完全二叉树。完全二叉树要求：除最后一层外，每一层结点都达到最大个数，且最后一层的结点都连续集中在最左边。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入：{1, 2, 3, 4, 5, #, #}
输出：true

输入：{1, 2, 3, #, #, 4, #}
输出：false
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

用队列做层序遍历，把空结点也一起入队：

- 一旦遇到第一个空结点，说明后面的结点必须全部为空
- 如果在此之后又遇到非空结点，则说明结点中间出现了空缺，不是完全二叉树
- 队列遍历完仍未出现非法结点，则是完全二叉树

## 代码实现

::: code-tabs#is-complete-tree
@tab TS
@[code ts](@algorithm/interview-101/ts/二叉树/IsCompleteTree.ts)

@tab JS
@[code js](@algorithm/interview-101/js/二叉树/IsCompleteTree.js)

@tab C
@[code c](@algorithm/interview-101/c/二叉树/IsCompleteTree.c)

@tab Java
@[code java](@algorithm/interview-101/java/二叉树/IsCompleteTree.java)
:::

## 一些建议

- 不能过滤空结点只按层数判断，必须把空结点也入队，才能发现「左空右有」这类缺口
- 空树视为完全二叉树
