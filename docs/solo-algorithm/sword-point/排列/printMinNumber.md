---
title: 把数组排成最小的数
permalink: /solo-algorithm/sword-point/print-min-number.html
---

# 把数组排成最小的数

## 题目描述

输入一个正整数数组，把数组里所有数字拼接起来排成一个数，打印能拼接出的所有数字中最小的一个。例如输入数组 `[3, 32, 321]`，则打印出这 3 个数字能排成的最小数字 `321323`。

要求：时间复杂度 $O(n \log n)$。

示例：

```text
输入：[3, 32, 321]
返回值："321323"
```

数据范围：0 < n ≤ 100，数组中元素满足 0 < val ≤ 1000。

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

排序规则需要自己定义：对于两个数 a、b，比较拼接结果 `a + b` 和 `b + a` 的字典序，谁小谁排前面。

这样排序后整体拼接就是最小结果，因为「a + b < b + a」这个关系具有传递性，可以看成字符串比较下的一个偏序。

## 代码实现

::: code-tabs#print-min-number
@tab TS
@[code ts](@algorithm/sword-point/ts/排列/PrintMinNumber.ts)

@tab JS
@[code js](@algorithm/sword-point/js/排列/PrintMinNumber.js)

@tab C
@[code c](@algorithm/sword-point/c/排列/PrintMinNumber.c)

@tab Java
@[code java](@algorithm/sword-point/java/排列/PrintMinNumber.java)
:::

## 一些建议

- 比较拼接结果要用字符串字典序，不要转 `parseInt`：如 `[3, 30, 34, 5, 9]` 拼出的数会超过安全整数范围
- 比较器本身自洽，直接交给 `sort` 即可，不需要手写冒泡
- 返回字符串，不是数字
