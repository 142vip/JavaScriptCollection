---
title: 包含min函数的栈
permalink: /solo-algorithm/sword-point/get-min-stack.html
---

# 包含min函数的栈

## 题目描述

定义栈的数据结构，请在该类型中实现一个能够得到栈中所含最小元素的 `getMin` 函数，调用 `getMin`、`push`、`pop` 的时间复杂度都应为 $O(1)$。

实现 `MinStack` 类：

- `push(node)`：压入栈
- `pop()`：弹出栈顶并返回
- `top()`：获取栈顶元素
- `getMin()`：获取栈中最小元素

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

用一个辅助栈同步记录最小值：每次压栈时，把当前元素和辅助栈栈顶的较小值一起压入辅助栈；弹栈时两个栈一起弹。这样任意时刻辅助栈栈顶就是当前栈中的最小值。

两个栈同步操作，`push`、`pop`、`getMin` 都是 $O(1)$。

## 代码实现

::: code-tabs#get-min-in-j-s-stack
@tab TS
@[code ts](@algorithm/sword-point/ts/栈队列堆/GetMinInJSStack.ts)

@tab JS
@[code js](@algorithm/sword-point/js/栈队列堆/GetMinInJSStack.js)

@tab C
@[code c](@algorithm/sword-point/c/栈队列堆/GetMinInJSStack.c)

@tab Java
@[code java](@algorithm/sword-point/java/栈队列堆/GetMinInJSStack.java)
:::

## 一些建议

- 不要在 `getMin` 里遍历或排序整个栈，那样单次查询就不是 $O(1)$
- 辅助栈存「到当前位置为止的最小值」，不是原元素副本，弹出当前最小值后才能恢复到上一个最小值
- `pop` 时两个栈要同时弹出，只弹一个会让最小值错位
