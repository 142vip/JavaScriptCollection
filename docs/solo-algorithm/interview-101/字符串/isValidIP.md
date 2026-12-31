---
title: BM85 验证IP地址
permalink: /solo-algorithm/interview-101/isValidIP.html
---

# BM85 验证IP地址

## 题目描述

编写一个函数来验证输入的字符串是否是有效的 IPv4 或 IPv6 地址。

- IPv4 地址由十进制数和点来表示，每个地址包含 4 个十进制数，范围为 `0 ~ 255`，用 `.` 分割，且不能有前导零
- IPv6 地址由 8 组 16 进制的数来表示，用 `:` 分割，每组 1 ~ 4 位，可以包含大小写字母
- 如果既不是 IPv4 也不是 IPv6，返回 `"Neither"`

要求：空间复杂度 $O(1)$，时间复杂度 $O(n)$。

示例：

```text
输入："202.205.10.1"
输出："IPv4"

输入："2001:db8:85a3:0:0:8A2E:370:7334"
输出："IPv6"

输入："256.256.256.256"
输出："Neither"
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

根据分隔符分别校验：

- 包含 `.` 时按 IPv4 校验：必须正好 4 段，每段长度为 1 ~ 3、只含数字、没有前导零、数值不超过 255
- 包含 `:` 时按 IPv6 校验：必须正好 8 段，每段长度为 1 ~ 4，每个字符都必须是十六进制字符
- 其他情况返回 `"Neither"`

## 代码实现

::: code-tabs#is-valid-i-p
@tab TS
@[code ts](@algorithm/interview-101/ts/字符串/IsValidIP.ts)

@tab JS
@[code js](@algorithm/interview-101/js/字符串/IsValidIP.js)

@tab C
@[code c](@algorithm/interview-101/c/字符串/IsValidIP.c)

@tab Java
@[code java](@algorithm/interview-101/java/字符串/IsValidIP.java)
:::

## 一些建议

- 前导零最容易漏：`"01.1.1.1"` 非法，`"0.0.0.0"` 合法，判断条件是 `part.length > 1 && part[0] === '0'`
- `split` 后的空段（如 `"1..1.1"`）同样是非法地址
