---
title: BM51 数组中出现次数超过一半的数字
permalink: /solo-algorithm/interview-101/moreThanHalfNum.html
---

# BM51 数组中出现次数超过一半的数字

## 题目描述

给一个长度为 n 的数组，数组中有一个数字出现的次数超过数组长度的一半，请找出这个数字。

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

示例：

```text
输入：[1, 2, 3, 2, 2]
输出：2
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

使用摩尔投票法（Boyer-Moore Voting）：

- 维护候选值 `candidate` 和票数 `count`
- 票数为 0 时，把当前数字设为新的候选值，票数置为 1
- 当前数字与候选值相同，票数加 1；不同则票数减 1（两两抵消）
- 遍历结束后剩下的候选值就是出现次数超过一半的数字

## 代码实现

::: code-tabs#more-than-half-num
@tab TS
@[code ts](@algorithm/interview-101/ts/哈希/MoreThanHalfNum.ts)

@tab JS
@[code js](@algorithm/interview-101/js/哈希/MoreThanHalfNum.js)

@tab C
@[code c](@algorithm/interview-101/c/哈希/MoreThanHalfNum.c)

@tab Java
@[code java](@algorithm/interview-101/java/哈希/MoreThanHalfNum.java)
:::

## 一些建议

- 投票法的依据是「不同的数两两抵消」，目标数字超过一半，抵消到最后仍有剩余
- 题目不保证一定存在多数元素时，遍历完还要再扫一遍统计 `candidate` 的出现次数
- 用哈希表计数也能做，但空间是 $O(n)$
