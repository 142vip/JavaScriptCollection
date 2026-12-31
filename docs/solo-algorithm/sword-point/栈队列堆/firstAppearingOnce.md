---
title: 字符流中的第一个不重复的字符
permalink: /solo-algorithm/sword-point/first-appear-str.html
---

# 字符流中的第一个不重复的字符

## 题目描述

请实现一个函数，用来找出字符流中第一个只出现一次的字符。

实现 `FirstAppearingOnce` 类：

- `insert(ch)`：从字符流中读入一个字符
- `firstAppearingOnce()`：返回当前字符流中第一个只出现一次的字符，如果没有这样的字符，返回 `#`

示例：

```text
insert('g') -> firstAppearingOnce() = 'g'
insert('o') -> firstAppearingOnce() = 'g'
insert('o') -> firstAppearingOnce() = 'g'
insert('g') -> firstAppearingOnce() = '#'
insert('l') -> firstAppearingOnce() = 'l'
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

用 `Map` 记录每个字符出现的次数，`Map` 会保留键的插入顺序。查询时按插入顺序遍历，返回第一个次数为 1 的字符；所有字符次数都不为 1 时返回 `#`。

如果要让查询也做到 $O(1)$，可以再加一个队列保存字符：读入字符时入队，查询时不断弹出队头那些计数大于 1 的字符，队头就是答案。

## 代码实现

::: code-tabs#first-appearing-once
@tab TS
@[code ts](@algorithm/sword-point/ts/栈队列堆/FirstAppearingOnce.ts)

@tab JS
@[code js](@algorithm/sword-point/js/栈队列堆/FirstAppearingOnce.js)

@tab C
@[code c](@algorithm/sword-point/c/栈队列堆/FirstAppearingOnce.c)

@tab Java
@[code java](@algorithm/sword-point/java/栈队列堆/FirstAppearingOnce.java)
:::

## 一些建议

- 返回 `#` 而不是空字符串或 `null`，这是题目的硬性要求
- `Map` 的遍历顺序是键第一次插入的顺序，一个字符只出现一次时正好对应首次出现位置，不用额外处理
- 字符流题目会连续调用 `insert` 再查询，状态不能放在方法内部的局部变量里
