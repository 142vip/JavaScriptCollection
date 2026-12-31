---
title: 数组中的逆序对
permalink: /solo-algorithm/sword-point/inverse-pairs.html
---

# 数组中的逆序对

## 题目描述

在数组中的两个数字，如果前面一个数字大于后面的数字，则这两个数字组成一个逆序对。输入一个数组，求出这个数组中的逆序对的总数。

要求：

- 结果对 1000000007 取模
- 空间复杂度 $O(n)$，时间复杂度 $O(n \log n)$

示例：

```text
输入：[1, 2, 3, 4, 5, 6, 7, 0]
返回值：7
```

数据范围：0 ≤ n ≤ 2×10⁵，数组中元素满足 0 ≤ val ≤ 10⁴。

![数组中的逆序对示例](../images/inversePairs.png)

在线刷题：[牛客网](https://www.nowcoder.com/share/jump/8484115461699846047623)

## 刷题思路

用归并排序统计。归并两个有序子数组时，如果右半部分的 `nums[j]` 小于左半部分的 `nums[i]`，那么左半部分从 i 到 mid 的所有数都比 `nums[j]` 大，就会新增 `mid - i + 1` 个逆序对。

每次归并把两部分排好序，逆序对总数在合并过程中累加完成，不会重复计数。

## 代码实现

::: code-tabs#inverse-pairs
@tab TS
@[code ts](@algorithm/sword-point/ts/排列/InversePairs.ts)

@tab JS
@[code js](@algorithm/sword-point/js/排列/InversePairs.js)

@tab C
@[code c](@algorithm/sword-point/c/排列/InversePairs.c)

@tab Java
@[code java](@algorithm/sword-point/java/排列/InversePairs.java)
:::

## 一些建议

- 暴力 $O(n^2)$ 在 n = 2×10⁵ 时一定超时，树状数组和归并排序都能做，归并更好写
- 计数规则是「右边出列时统计左边剩余个数」，别写反
- 归并会改动原数组，实际使用一般先拷贝；计数时就要取模，不要留到最后
