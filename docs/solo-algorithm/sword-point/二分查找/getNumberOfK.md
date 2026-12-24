---
title: 数字在升序数组中出现的次数
permalink: /solo-algorithm/sword-point/get-k-number.html
---

# 数字在升序数组中出现的次数

## 题目链接

- [牛客网](https://www.nowcoder.com/share/jump/8484115461699865663169)

## 题目描述

给定一个长度为 n 的非降序数组和一个非负数 k，统计 k 在数组中出现的次数。

要求：空间复杂度 O(1)，时间复杂度 O(log n)。

示例：数组 `[1, 2, 3, 3, 3, 3, 4, 5]`，`k = 3`，返回 `4`。

数据范围：0 ≤ n ≤ 1000，数组中每个数满足 0 ≤ val ≤ 1000。

![数字在升序数组中出现的次数示例](../images/getNumberOfK.png)

## 刷题思路

因为数组有序且要求 O(log n)，直接遍历不行。改成两次二分：

- 找第一个大于等于 k 的位置 `lower`
- 找第一个大于 k 的位置 `upper`

两者相减就是 k 的个数。两次二分模板完全一样，只是比较条件从 `>= k` 换成 `> k`。

## 代码实现

### JavaScript

@[code js](@algorithm/sword-point/js/二分查找/getNumberOfK.js)

### TypeScript

@[code ts](@algorithm/sword-point/ts/二分查找/getNumberOfK.ts)

## 一些建议

- 先判空数组再二分，否则会返回负数或越界值
- 中点用 `left + Math.floor((right - left) / 2)` 计算，不要写 `(left + right) / 2`
- k 不在数组中时两个位置相等，差为 0，不用特判
