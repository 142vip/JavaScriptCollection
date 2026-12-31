---
title: BM97 旋转数组
permalink: /solo-algorithm/interview-101/rotateArray.html
---

# BM97 旋转数组

## 题目描述

一个数组 A 中存有 n 个整数，在不允许使用另外数组的前提下，将每个整数循环向右移 M（M >= 0）个位置，即将 A 中的数据由 `[A0, A1, ..., A(n-1)]` 变换为 `[A(n-M), ..., A(n-1), A0, A1, ..., A(n-M-1)]`（最后 M 个数循环移至最前面的 M 个位置）。

本题实现为返回旋转后的新数组，不修改入参。

要求：空间复杂度 $O(1)$（除返回数组外），时间复杂度 $O(n)$。

示例：

```text
输入：[1, 2, 3, 4, 5], 2
输出：[4, 5, 1, 2, 3]
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

三次反转法：

- 先对 `k` 取模，处理 `k > n` 和 `k === 0` 的情况
- 第一步：反转整个数组，`[1,2,3,4,5]` 变成 `[5,4,3,2,1]`
- 第二步：反转前 `k` 个元素，变成 `[4,5,3,2,1]`
- 第三步：反转剩下的 `n - k` 个元素，变成 `[4,5,1,2,3]`
- 整个过程只用了交换，额外空间 $O(1)$

## 代码实现

::: code-tabs#rotate-array
@tab TS
@[code ts](@algorithm/interview-101/ts/模拟/RotateArray.ts)

@tab JS
@[code js](@algorithm/interview-101/js/模拟/RotateArray.js)

@tab C
@[code c](@algorithm/interview-101/c/模拟/RotateArray.c)

@tab Java
@[code java](@algorithm/interview-101/java/模拟/RotateArray.java)
:::

## 一些建议

- `k % n` 必须取模，否则 `k` 大于数组长度时下标会越界
- 不要求原地时 `nums.slice(-k).concat(nums.slice(0, n - k))` 一眼能懂，三次反转是面试更想看到的写法
