---
title: BM41 输出二叉树的右视图
permalink: /solo-algorithm/interview-101/rightSideView.html
---

# BM41 输出二叉树的右视图

## 题目描述

给定一棵二叉树，求它的右视图。右视图是从二叉树的右侧看过去，每一层能看到的结点值，按从上到下的顺序输出。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入：{1, 2, 3, #, 5, #, 4}
输出：[1, 3, 4]
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

层序遍历（BFS），每一层取最后一个结点：

- 队列初始化放入根结点
- 每轮先记录当前层的结点数 `size`，循环 `size` 次依次把子结点入队
- 本轮第 `size - 1` 个结点的值就是这一层从右侧看到的结点
- 全部层处理完返回结果数组

## 代码实现

::: code-tabs#right-side-view
@tab TS
@[code ts](@algorithm/interview-101/ts/二叉树/RightSideView.ts)

@tab JS
@[code js](@algorithm/interview-101/js/二叉树/RightSideView.js)

@tab C
@[code c](@algorithm/interview-101/c/二叉树/RightSideView.c)

@tab Java
@[code java](@algorithm/interview-101/java/二叉树/RightSideView.java)
:::

## 一些建议

- 循环前保存 `size = queue.length`，边入队边遍历会把下一层结点算进当前层
- 也可以用 DFS 先访问右子树，层数等于结果长度时把结点加入结果，复杂度相同
- 空树返回空数组
