---
title: 丑数
permalink: /solo-algorithm/sword-point/get-ugly-num.html
---

# 丑数

## 题目描述

把只包含质因子 2、3 和 5 的数称作丑数（Ugly Number）。例如 6、8 都是丑数，但 14 不是，因为它包含质因子 7。

习惯上把 1 当作第一个丑数，求按从小到大的顺序的第 n 个丑数。

示例：

```text
输入：7
返回值：8
```

示例说明：前 7 个丑数是 1、2、3、4、5、6、8。

数据范围：1 ≤ n ≤ 2000。

进阶：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

每个丑数都是由更小的丑数乘以 2、3 或 5 得到的，所以可以用三个指针分别指向「还没乘过 2/3/5 的丑数」，每次取三个乘积中的最小值作为下一个丑数：

- `next = min(ugly[i2] * 2, ugly[i3] * 3, ugly[i5] * 5)`
- 哪个乘积等于 next，对应的指针就后移一位（三个判断都要写，防止重复）

这样从小到大不重不漏地生成丑数。

## 代码实现

::: code-tabs#get-ugly-number
@tab TS
@[code ts](@algorithm/sword-point/ts/动态规划/GetUglyNumber.ts)

@tab JS
@[code js](@algorithm/sword-point/js/动态规划/GetUglyNumber.js)

@tab C
@[code c](@algorithm/sword-point/c/动态规划/GetUglyNumber.c)

@tab Java
@[code java](@algorithm/sword-point/java/动态规划/GetUglyNumber.java)
:::

## 一些建议

- 三个指针各自独立移动，不能写成 `if / else if`，两个乘积相等时只移动一个，下一轮会重复生成同一个丑数
- 暴力逐个判断约数在 n = 2000 时会超时
- `1` 是第 1 个丑数，和数组下标差一位，注意换算
