---
title: 滑动窗口的最大值
permalink: /solo-algorithm/sword-point/max-window-value.html
---

# 滑动窗口的最大值

## 题目描述

给定一个长度为 n 的数组 `num` 和滑动窗口的大小 `size`，请找出所有滑动窗口里的最大值。

例如，如果输入数组 `[2, 3, 4, 2, 6, 2, 5, 1]` 及滑动窗口的大小 3，那么一共存在 6 个滑动窗口，它们的最大值分别为 `[4, 4, 6, 6, 6, 5]`。

- 数组长度大于等于 1，窗口大小小于等于数组长度
- 窗口大小小于等于 0 或大于数组长度时，返回空数组

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

用单调递减队列存窗口内的元素下标：每个元素入队前，先把队尾比它小的元素下标弹掉，因为那些元素不可能再成为之后窗口的最大值；同时检查队头下标是否已经滑出窗口，滑出就移除。队头始终是当前窗口的最大值。

每个下标最多入队一次、出队一次，时间复杂度 $O(n)$。

## 代码实现

::: code-tabs#max-in-windows
@tab TS
@[code ts](@algorithm/sword-point/ts/栈队列堆/MaxInWindows.ts)

@tab JS
@[code js](@algorithm/sword-point/js/栈队列堆/MaxInWindows.js)

@tab C
@[code c](@algorithm/sword-point/c/栈队列堆/MaxInWindows.c)

@tab Java
@[code java](@algorithm/sword-point/java/栈队列堆/MaxInWindows.java)
:::

## 一些建议

- 队列存下标不存值，判断队头是否滑出窗口只需比较 `i - size`
- 新元素等于队尾时用 `<=` 淘汰旧下标，窗口里保留最新的，否则旧下标过期时要多弹一次
- 数组 `shift()` 是 $O(n)$，数据量大时用数组加头指针模拟双端队列
