---
title: BM83 字符串变形
permalink: /solo-algorithm/interview-101/transformString.html
---

# BM83 字符串变形

## 题目描述

对于一个长度为 n 的字符串，需要按照规则进行变形：

- 将这个字符串中每个单词按单词在字符串中出现的顺序依次逆序（即单词整体反转顺序，但单词内部的字符顺序不变）
- 同时对每个单词内的大小写进行互换

要求：空间复杂度 $O(n)$，时间复杂度 $O(n)$。

示例：

```text
输入："This is a sample"
输出："SAMPLE A IS tHIS"
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

- 按空格把字符串拆分成单词数组
- 对每个单词的每个字符做大小写互换（大写转小写，小写转大写）
- 把处理后的单词数组整体 `reverse`，再用空格拼接回字符串

## 代码实现

::: code-tabs#transform-string
@tab TS
@[code ts](@algorithm/interview-101/ts/字符串/TransformString.ts)

@tab JS
@[code js](@algorithm/interview-101/js/字符串/TransformString.js)

@tab C
@[code c](@algorithm/interview-101/c/字符串/TransformString.c)

@tab Java
@[code java](@algorithm/interview-101/java/字符串/TransformString.java)
:::

## 一些建议

- 先统一大小写再反转单词顺序，两者互不影响，顺序可以互换
- 判断大小写可以用字符范围 `'A' ~ 'Z'`、`'a' ~ 'z'`，也可以用 `char === char.toUpperCase()`，范围判断对非字母字符更安全
- 题目只涉及英文字母和空格，非字母字符不要误转换
