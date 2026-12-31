---
title: 调整数组顺序使奇数位于偶数前面
permalink: /solo-algorithm/sword-point/reorder-array.html
---

# 调整数组顺序使奇数位于偶数前面

## 题目描述

输入一个长度为 n 的整数数组，调整数组中的数字顺序，使得所有的奇数位于数组的前半部分，所有的偶数位于数组的后半部分，并保证奇数和奇数、偶数和偶数之间的相对位置不变。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入：[1, 2, 3, 4]
返回值：[1, 3, 2, 4]
```

数据范围：0 ≤ n ≤ 50000，数组中元素满足 0 ≤ val ≤ 10000。

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

题目要求相对位置不变，属于稳定调整。最直接的做法是遍历一次数组，把奇数和偶数分别放进两个数组，最后拼起来。

如果不需要稳定，可以用双指针原地交换，空间 $O(1)$，但那样会打乱相对顺序。

## 代码实现

::: code-tabs#re-order-array
@tab TS
@[code ts](@algorithm/sword-point/ts/排列/ReOrderArray.ts)

@tab JS
@[code js](@algorithm/sword-point/js/排列/ReOrderArray.js)

@tab C
@[code c](@algorithm/sword-point/c/排列/ReOrderArray.c)

@tab Java
@[code java](@algorithm/sword-point/java/排列/ReOrderArray.java)
:::

## 一些建议

- 先看清题目有没有「相对位置不变」的要求，牛客近期调整过数据，按稳定来做最稳妥
- 奇偶判断用 `value % 2 !== 0`，不要用 `value > 0`，数组里会有 0
- 不要在 `sort` 比较器里返回布尔值来分组，既不直观也不稳定
