---
title: 替换空格
permalink: /solo-algorithm/sword-point/replace-space.html
---

# 替换空格

## 题目描述

请实现一个函数，把字符串 s 中的每个空格替换成 `%20`。

例如输入 `We Are Happy`，输出 `We%20Are%20Happy`。

数据范围：0 ≤ len(s) ≤ 1000，字符串只包含大小写英文字母和空格。

在线刷题：[牛客网](https://www.nowcoder.com/practice/0e26e5551f2b489b9f58bc83aa4b6c68)

## 刷题思路

JavaScript 的字符串不可变，没法像 C/C++ 那样在内存里原地扩容，直接构造新字符串即可。

最直接的写法是 `s.split(' ').join('%20')`：按空格切开，再用 `%20` 拼回去。也可以用 `s.replaceAll(' ', '%20')` 或 `s.replace(/ /g, '%20')`，效果一样。

## 代码实现

::: code-tabs#replace-space
@tab TS
@[code ts](@algorithm/sword-point/ts/数组和矩阵/ReplaceSpace.ts)

@tab JS
@[code js](@algorithm/sword-point/js/数组和矩阵/ReplaceSpace.js)

@tab C
@[code c](@algorithm/sword-point/c/数组和矩阵/ReplaceSpace.c)

@tab Java
@[code java](@algorithm/sword-point/java/数组和矩阵/ReplaceSpace.java)
:::

## 一些建议

- `replace(' ', '%20')` 只替换第一个空格，是最常见的笔误，要加 `g` 标志或用 `replaceAll`
- 问到原地替换时，先算空格数和新长度，C/C++ 里从后往前移动字符；JS 讲清思路即可，代码不用硬凑
