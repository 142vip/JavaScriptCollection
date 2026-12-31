---
title: BM32 合并二叉树
permalink: /solo-algorithm/interview-101/mergeTrees.html
---

# BM32 合并二叉树

## 题目描述

给定两棵二叉树 `t1` 和 `t2`，将它们合并成一棵新二叉树。合并规则是：如果两个结点都存在，把它们的值相加作为新结点的值；如果只有一个结点存在，不存在的结点视为 0，新结点直接使用存在的结点值。

要求：空间复杂度 $O(1)$（不计递归栈），时间复杂度 $O(n)$。

示例：

```text
输入：t1 = {1, 3, 2, 5}, t2 = {2, 1, 3, #, 4, #, 7}
输出：{3, 4, 5, 5, 4, #, 7}
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

同时从两棵树的根结点开始递归：

- `t1` 为空直接返回 `t2`，`t2` 为空直接返回 `t1`
- 都不为空时，把值加到 `t1` 上，然后递归合并左右子树
- 返回 `t1` 作为合并后的根

## 代码实现

::: code-tabs#merge-trees
@tab TS
@[code ts](@algorithm/interview-101/ts/二叉树/MergeTrees.ts)

@tab JS
@[code js](@algorithm/interview-101/js/二叉树/MergeTrees.js)

@tab C
@[code c](@algorithm/interview-101/c/二叉树/MergeTrees.c)

@tab Java
@[code java](@algorithm/interview-101/java/二叉树/MergeTrees.java)
:::

## 一些建议

- 两个判空都不能省，有一边为空时直接复用另一棵树，不用往下递归
- 实现会修改 `t1` 的结点，需要保留原树就先复制再合并
