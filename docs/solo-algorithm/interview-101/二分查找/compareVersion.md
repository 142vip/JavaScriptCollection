---
title: BM22 比较版本号
permalink: /solo-algorithm/interview-101/compareVersion.html
---

# BM22 比较版本号

## 题目描述

给出两个用点号分隔的版本号字符串 `version1` 和 `version2`，请比较它们的大小：

- `version1 > version2` 返回 1
- `version1 < version2` 返回 -1
- 相等返回 0

版本号由若干段数字组成，每段的数字可能带前导零（如 `1.01` 等价于 `1.1`），段数不足时缺失的段按 0 处理。

示例：

```text
输入："1.1", "1.1.0"
输出：0
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

按点号切分，逐段比较对应位置的数字：

- 某一段缺失时取 0
- 数字比较用 `Number.parseInt`，会自动忽略前导零
- 只要某一段不相等就可以直接返回结果

全部段都比较完仍相等则返回 0。

## 代码实现

::: code-tabs#compare-version
@tab TS
@[code ts](@algorithm/interview-101/ts/二分查找/CompareVersion.ts)

@tab JS
@[code js](@algorithm/interview-101/js/二分查找/CompareVersion.js)

@tab C
@[code c](@algorithm/interview-101/c/二分查找/CompareVersion.c)

@tab Java
@[code java](@algorithm/interview-101/java/二分查找/CompareVersion.java)
:::

## 一些建议

- 不要直接按字符串比较版本号，`"1.10"` 按字典序会小于 `"1.9"`，要转成数字再比
- 段数不一致时缺失的段按 0 处理，所以 `"1.0"` 和 `"1.0.0"` 相等
- 本题实际是一次扫描，没有用到二分
