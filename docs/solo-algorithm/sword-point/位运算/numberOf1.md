---
title: 二进制中1的个数
permalink: /solo-algorithm/sword-point/number-count.html
---

# 二进制中1的个数

## 题目描述

输入一个整数 n，输出该数 32 位二进制表示中 1 的个数，其中负数用补码表示。

示例：

```text
输入：10
返回值：2
```

数据范围：-2147483648 ≤ n ≤ 2147483647。

进阶：空间复杂度 $O(1)$，时间复杂度 $O(\log n)$。

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

经典技巧：`n & (n - 1)` 会把 n 的最低位 1 消掉，能消几次就说明有几个 1。

负数在 JavaScript 里本来就用 32 位补码参与位运算，但为了循环条件明确，先用 `n >>> 0` 转成无符号 32 位整数再数，避免负数右移一直为负导致死循环。

## 代码实现

::: code-tabs#number-of1
@tab TS
@[code ts](@algorithm/sword-point/ts/位运算/NumberOf1.ts)

@tab JS
@[code js](@algorithm/sword-point/js/位运算/NumberOf1.js)

@tab C
@[code c](@algorithm/sword-point/c/位运算/NumberOf1.c)

@tab Java
@[code java](@algorithm/sword-point/java/位运算/NumberOf1.java)
:::

## 一些建议

- 不要用 `n >> 1` 遍历位，负数右移高位补 1，循环结束不了，要用无符号右移 `>>>` 或先 `>>> 0`
- `n & (n - 1)` 的循环次数等于 1 的个数，比固定循环 32 次省事
- JS 位运算只在 32 位内有效，超过 32 位的整数不适用
