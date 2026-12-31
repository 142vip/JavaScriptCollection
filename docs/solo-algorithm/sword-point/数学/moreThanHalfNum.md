---
title: 数组中出现次数超过一半的数字
permalink: /solo-algorithm/sword-point/more-than-half-num.html
---

# 数组中出现次数超过一半的数字

## 题目描述

给一个长度为 n 的数组，数组中有一个数字出现的次数超过数组长度的一半，请找出这个数字。

例如输入长度为 9 的数组 `[1, 2, 3, 2, 2, 2, 5, 4, 2]`，数字 2 出现了 5 次，超过数组长度的一半，返回 2。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

示例：

```text
输入：[1, 2, 3, 2, 2, 2, 5, 4, 2]
返回值：2
```

数据范围：0 ≤ n ≤ 50000，数组中元素的值 0 ≤ val ≤ 10000。

在线刷题：[牛客网](https://www.nowcoder.com/practice/e8a1b01a2df14cb2b228b30ee6a92163)

## 刷题思路

摩尔投票法：维护一个候选值 `candidate` 和计数器 `count`，遍历数组：

- `count` 为 0 时，换当前数字作为候选，计数置 1
- 遇到与候选相同的数，计数加 1；不同则减 1

因为目标数字出现次数超过一半，两两抵消后它一定会留下来。最后再遍历一次确认它的出现次数确实超过一半，防止题目数据不合法。

## 代码实现

::: code-tabs#more-than-half-num
@tab TS
@[code ts](@algorithm/sword-point/ts/数学/MoreThanHalfNum.ts)

@tab JS
@[code js](@algorithm/sword-point/js/数学/MoreThanHalfNum.js)

@tab C
@[code c](@algorithm/sword-point/c/数学/MoreThanHalfNum.c)

@tab Java
@[code java](@algorithm/sword-point/java/数学/MoreThanHalfNum.java)
:::

## 一些建议

- 哈希表计数 $O(n)$ 能过，但空间 $O(n)$，题目要求 $O(1)$，面试最好写摩尔投票
- 排序取中间位置也是一种思路，时间 $O(n \log n)$，还会修改原数组
- 最后一步校验不能省，输入不保证有解时会返回错误结果
