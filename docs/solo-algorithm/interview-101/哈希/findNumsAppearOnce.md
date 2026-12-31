---
title: BM52 数组中只出现一次的两个数字
permalink: /solo-algorithm/interview-101/findNumsAppearOnce.html
---

# BM52 数组中只出现一次的两个数字

## 题目描述

一个整型数组里除了两个数字只出现一次之外，其他的数字都出现了两次。请写程序找出这两个只出现一次的数字，返回结果按升序排列。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

示例：

```text
输入：[1, 4, 1, 6]
输出：[4, 6]
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

利用异或的性质 `a ^ a = 0`：

1. 把整个数组异或起来，出现两次的数字都被抵消，结果等于两个目标数字的异或和 `xor`
2. `xor` 中至少有一位是 1，找到最低的那个值为 1 的位 `bit`，说明两个目标数字在这一位上不同
3. 根据这一位是否为 0 把数组分成两组，分别异或，就得到两个只出现一次的数字
4. 比较大小后按升序返回

## 代码实现

::: code-tabs#find-nums-appear-once
@tab TS
@[code ts](@algorithm/interview-101/ts/哈希/FindNumsAppearOnce.ts)

@tab JS
@[code js](@algorithm/interview-101/js/哈希/FindNumsAppearOnce.js)

@tab C
@[code c](@algorithm/interview-101/c/哈希/FindNumsAppearOnce.c)

@tab Java
@[code java](@algorithm/interview-101/java/哈希/FindNumsAppearOnce.java)
:::

## 一些建议

- `while ((xor & bit) === 0) bit <<= 1` 用来找最低位的 1，注意是 `<<=` 不是 `>>=`
- 只需按这一位是 0 还是 1 分组，两个目标自然会分到不同组，组内其他数两两抵消
