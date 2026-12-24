---
title: 翻转单词顺序列
permalink: /solo-algorithm/sword-point/reverse-sentence.html
---

# 翻转单词顺序列

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 题目描述

输入一个英文句子，翻转句子中单词的顺序，但单词内字符的顺序不变。单词之间以空格分隔，句子中可能含有首尾空格和连续多个空格，输出时单词之间只保留一个空格。

例如输入 `student. a am I`，输出 `I am a student.`。

数据范围：0 ≤ 字符串长度 ≤ 1000。

## 刷题思路

先把首尾空格去掉，再按一个或多个空白字符切分成单词数组，反转数组后用单个空格拼回去。

也可以按空格切分后从后往前遍历单词拼接到结果中，效果一样，`trim + split(/\s+/) + reverse + join` 的写法最短。

## 代码实现

### JavaScript

@[code js](@algorithm/sword-point/js/双指针/reverseSentence.js)

### TypeScript

@[code ts](@algorithm/sword-point/ts/双指针/reverseSentence.ts)

## 一些建议

- 不要用 `split(' ')`，首尾空格和连续空格会切出空字符串，拼回去后多出空格
- 输出要求单词之间只有一个空格，`join(' ')` 正好保证这一点
- 空字符串经 `trim` 后切分得到 `['']`，结果仍是空字符串，不用额外判断
