---
title: 从上往下打印二叉树
permalink: /solo-algorithm/sword-point/print-tree-top-bottom.html
---

# 从上往下打印二叉树

## 题目描述

从上往下打印二叉树的每个结点，同一层的结点按照从左到右的顺序打印，返回一个一维数组。

示例：

```text
输入：{1, 2, 3, 4, 5}
输出：[1, 2, 3, 4, 5]
```

数据范围：结点数 0 ≤ n ≤ 1000。

![从上往下打印二叉树示例](../images/printFromTopToBottom.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461699854493561)

## 刷题思路

维护一个队列，先把根结点入队，然后循环出队：把出队结点的值放进结果，再把它非空的左右孩子依次入队。队列的先进先出特性自然保证了层序遍历顺序。

时间复杂度和空间复杂度都是 $O(n)$。

## 代码实现

::: code-tabs#print-from-top-to-bottom
@tab TS
@[code ts](@algorithm/sword-point/ts/树/PrintFromTopToBottom.ts)

@tab JS
@[code js](@algorithm/sword-point/js/树/PrintFromTopToBottom.js)

@tab C
@[code c](@algorithm/sword-point/c/树/PrintFromTopToBottom.c)

@tab Java
@[code java](@algorithm/sword-point/java/树/PrintFromTopToBottom.java)
:::

## 一些建议

- 左右孩子入队顺序必须是先左后右，否则同层顺序会变
- 数组 `shift()` 是 $O(n)$，数据量大时维护头指针下标代替；树的结点数一般不大，直接用即可
- 根为空返回空数组
