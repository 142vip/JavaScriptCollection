---
title: BM86 大数加法
permalink: /solo-algorithm/interview-101/bigNumberAdd.html
---

# BM86 大数加法

## 题目描述

以字符串的形式读入两个数字，编写一个函数计算它们的和，以字符串形式返回。数据范围：字符串长度不超过 100000，保证字符串仅由 `'0' ~ '9'` 组成。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入："1", "99"
输出："100"

输入："0", "0"
输出："0"
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

模拟竖式加法，从两个字符串的末尾开始逐位相加：

- 用两个指针分别指向 s 和 t 的末尾
- 每一位取两个数字对应位之和再加上进位 `carry`
- 当前位结果是 `sum % 10`，新的进位是 `Math.floor(sum / 10)`
- 指针同时前移，直到两个字符串都遍历完且没有进位
- 把收集到的数字反转并拼接成字符串

## 代码实现

::: code-tabs#big-number-add
@tab TS
@[code ts](@algorithm/interview-101/ts/字符串/BigNumberAdd.ts)

@tab JS
@[code js](@algorithm/interview-101/js/字符串/BigNumberAdd.js)

@tab C
@[code c](@algorithm/interview-101/c/字符串/BigNumberAdd.c)

@tab Java
@[code java](@algorithm/interview-101/java/字符串/BigNumberAdd.java)
:::

## 一些建议

- 不能用 `Number(s) + Number(t)`，大数超出精度会丢位
- 循环条件要包含 `carry > 0`，否则最高位的进位会丢，比如 `"99" + "1"`
- 处理完最高位进位后反转结果数组；结果为空时返回 `"0"` 兜底
