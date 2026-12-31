---
title: 数组中只出现一次的两个数字
permalink: /solo-algorithm/sword-point/find-nums-appear-once.html
---

# 数组中只出现一次的两个数字

## 题目描述

一个整型数组里除了两个数字只出现一次，其他数字都出现了两次，找出这两个只出现一次的数字。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。返回值按非降序排列。

示例：

```text
输入：[1, 4, 1, 6]
返回值：[4, 6]
```

数据范围：2 ≤ n ≤ 1000，数组中每个数满足 0 < val ≤ 1000000。

在线刷题：[牛客网](https://www.nowcoder.com/practice/389fc1c3d3be4479a154f63f495abff8)

## 刷题思路

把数组里所有数异或起来，出现两次的数两两抵消，结果就是那两个目标数的异或值 `diff`。因为两个数不同，`diff` 至少有一位是 1，取 `diff` 最低位的 1 作为分组依据：这一位为 0 的分一组，为 1 的分一组，两个目标数一定被分到不同组。两组分别整体异或，就得到两个数。

## 代码实现

::: code-tabs#find-nums-appear-once
@tab TS
@[code ts](@algorithm/sword-point/ts/位运算/FindNumsAppearOnce.ts)

@tab JS
@[code js](@algorithm/sword-point/js/位运算/FindNumsAppearOnce.js)

@tab C
@[code c](@algorithm/sword-point/c/位运算/FindNumsAppearOnce.c)

@tab Java
@[code java](@algorithm/sword-point/java/位运算/FindNumsAppearOnce.java)
:::

## 一些建议

- 分组用 `bit = diff & -diff` 取最低位的 1，比循环移位简洁
- 按升序返回，题目要求小的数在前
- 允许额外空间时用 `Map` 计数更省事，但面试考这题就是冲位运算来的
