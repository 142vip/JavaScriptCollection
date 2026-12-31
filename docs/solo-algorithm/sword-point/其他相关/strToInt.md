---
title: 把字符串转换成整数
permalink: /solo-algorithm/sword-point/str-to-int.html
---

# 把字符串转换成整数

## 题目描述

将一个字符串转换成一个整数，要求不能使用字符串转整数的库函数。数值为 0 或者字符串不是合法的数值时返回 0。

合法输入包括：

- 可选的 `+` 或 `-` 符号
- 若干个 `0` 到 `9` 的数字字符
- 遇到第一个非法字符时停止解析，返回已解析的部分

示例：

```text
输入："1a33"
返回值：1

输入："+2147483647"
返回值：2147483647
```

数据范围：字符串长度 1 ≤ n ≤ 100。

进阶：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

从左到右逐字符扫描：

1. 跳过前导空格，记录正负号
2. 遇到数字就 `result = result * 10 + 当前数字`，遇到非数字立刻停止
3. 每次累加后检查是否超过 `[-2147483648, 2147483647]`，超过就返回边界值

用 `substr` 截取数字再 `parseInt` 虽然简单，但题目明确不让用库函数，而且还要处理溢出。

## 代码实现

::: code-tabs#str-to-int
@tab TS
@[code ts](@algorithm/sword-point/ts/其他相关/StrToInt.ts)

@tab JS
@[code js](@algorithm/sword-point/js/其他相关/StrToInt.js)

@tab C
@[code c](@algorithm/sword-point/c/其他相关/StrToInt.c)

@tab Java
@[code java](@algorithm/sword-point/java/其他相关/StrToInt.java)
:::

## 一些建议

- 溢出判断要放在循环里，全部解析完再判断时 `result * 10` 可能已经超出安全整数
- 负数下界 `-2147483648` 的绝对值比正数上界大 1，要单独处理
- 空串、只有符号、首字符是字母时结果都是 0，按同样的流程走也会得到 0，不必逐个特判
