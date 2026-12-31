---
title: 把二叉树打印成多行
permalink: /solo-algorithm/sword-point/print-tree.html
---

# 把二叉树打印成多行

## 题目描述

从上到下按层打印二叉树，同一层的结点按从左到右的顺序打印，每一层打印到一行。返回二维数组，每个子数组表示一层。

示例：

```text
输入：{1, 2, 3, 4, 5}
输出：[[1], [2, 3], [4, 5]]
```

数据范围：结点数 0 ≤ n ≤ 1000。

![把二叉树打印成多行示例](../images/print.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461699855028639)

## 刷题思路

用队列做层序遍历，区别在于每一轮先记录当前队列的长度 `size`，这个长度就是当前层的结点数；处理完这 `size` 个结点后，把收集到的值作为一行加入结果，再进入下一层。

时间复杂度 $O(n)$。

## 代码实现

::: code-tabs#print
@tab TS
@[code ts](@algorithm/sword-point/ts/树/Print.ts)

@tab JS
@[code js](@algorithm/sword-point/js/树/Print.js)

@tab C
@[code c](@algorithm/sword-point/c/树/Print.c)

@tab Java
@[code java](@algorithm/sword-point/java/树/Print.java)
:::

## 一些建议

- 每层循环前保存队列长度，不要在循环里用 `queue.length` 当结束条件
- 空树返回 `[]`，不是 `[[]]`
- 和「从上往下打印二叉树」的区别就是这一层分层处理，可以对照看
