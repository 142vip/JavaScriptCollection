---
title: BM96 主持人调度（二）
permalink: /solo-algorithm/interview-101/minMeetingRooms.html
---

# BM96 主持人调度（二）

## 题目描述

有 n 个活动即将举办，每个活动都有一个开始时间和结束时间，一个主持人同一时间只能参加一个活动。求最少需要多少个主持人才能保证所有活动都有主持人。

要求：空间复杂度 $O(n)$，时间复杂度 $O(n \log n)$。

示例：

```text
输入：[[0, 30], [5, 10], [15, 20]]
输出：2
说明：活动 [5, 10] 和 [15, 20] 可以由同一个主持人负责，[0, 30] 需要另一个主持人
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

排序 + 双指针：

- 分别把活动开始时间和结束时间取出来排序
- 用指针 `endIndex` 指向当前最早结束的活动，遍历排序后的开始时间
- 如果当前活动开始时间 `>=` 最早结束时间，说明它可以在那个活动结束后复用主持人，`endIndex += 1`，不增加人数
- 否则说明和正在进行的所有活动重叠，必须新增一个主持人，`count += 1`
- 答案就是需要新增主持人的次数

## 代码实现

::: code-tabs#min-meeting-rooms
@tab TS
@[code ts](@algorithm/interview-101/ts/贪心算法/MinMeetingRooms.ts)

@tab JS
@[code js](@algorithm/interview-101/js/贪心算法/MinMeetingRooms.js)

@tab C
@[code c](@algorithm/interview-101/c/贪心算法/MinMeetingRooms.c)

@tab Java
@[code java](@algorithm/interview-101/java/贪心算法/MinMeetingRooms.java)
:::

## 一些建议

- 本质是求最少会议室数，也可以用最小堆维护进行中活动的结束时间，开始时间不早于堆顶就弹出复用
- 双指针法不用实现堆，排两个数组就够了，代码更短也更快
- 判断条件是「开始时间 >= 结束时间」，端点相接可以复用
