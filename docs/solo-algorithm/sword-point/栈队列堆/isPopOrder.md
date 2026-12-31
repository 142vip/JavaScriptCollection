---
title: 栈的压入、弹出序列
permalink: /solo-algorithm/sword-point/is-pop-order.html
---

# 栈的压入、弹出序列

## 题目描述

输入两个整数序列，第一个序列表示栈的压入顺序，第二个序列表示栈的弹出顺序。请判断第二个序列是否可能为该栈的弹出顺序。假设压入栈的所有数字均不相等。

例如序列 `[1, 2, 3, 4, 5]` 是某个栈的压入顺序，序列 `[4, 5, 3, 2, 1]` 是该栈的一个弹出序列，而 `[4, 3, 5, 1, 2]` 不可能是该栈的弹出序列。

返回值：`true` 或 `false`。

![栈的压入、弹出序列示例](../images/isPopOrder.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461699859812169)

## 刷题思路

用一个辅助栈模拟压入过程：按入栈序列依次压栈，每次压入后，只要栈顶等于出栈序列当前等待的元素，就弹出栈顶并把出栈指针后移，能弹就继续弹。

入栈序列遍历完后，如果出栈指针走到了末尾，说明出栈序列合法。

## 代码实现

::: code-tabs#is-pop-order
@tab TS
@[code ts](@algorithm/sword-point/ts/栈队列堆/IsPopOrder.ts)

@tab JS
@[code js](@algorithm/sword-point/js/栈队列堆/IsPopOrder.js)

@tab C
@[code c](@algorithm/sword-point/c/栈队列堆/IsPopOrder.c)

@tab Java
@[code java](@algorithm/sword-point/java/栈队列堆/IsPopOrder.java)
:::

## 一些建议

- 先确认两序列长度一致，不一致直接返回 `false`
- 元素互不相同，栈顶和出栈指针对应元素直接比较即可
- 压栈、出栈两个循环分开写，逻辑更清楚
