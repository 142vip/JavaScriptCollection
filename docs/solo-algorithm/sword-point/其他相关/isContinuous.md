---
title: 扑克牌顺子
permalink: /solo-algorithm/sword-point/is-continuous.html
---

# 扑克牌顺子

## 题目描述

抽 5 张扑克牌，其中大小王可以看成任意数字（用 `0` 表示），判断这 5 张牌能否组成顺子。

规则：

- `A` 记为 1，`J` 记为 11，`Q` 记为 12，`K` 记为 13
- 顺子要求 5 个连续数字
- 大小王可以当作任意数字，输入中可能出现多个 0

示例：

```text
输入：[1, 3, 0, 5, 0]
返回：true
```

示例说明：两个 0 分别当作 2 和 4，组成 1、2、3、4、5。

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=13)

## 刷题思路

先排序，再统计 0 的个数。然后遍历非 0 部分：

- 有重复数字，直接返回 `false`
- 相邻两张牌之间的空隙总数为 `牌面差 - 1`，空隙都要用 0 来补

最后判断「空隙总数 ≤ 0 的个数」。

## 代码实现

::: code-tabs#is-continuous
@tab TS
@[code ts](@algorithm/sword-point/ts/其他相关/IsContinuous.ts)

@tab JS
@[code js](@algorithm/sword-point/js/其他相关/IsContinuous.js)

@tab C
@[code c](@algorithm/sword-point/c/其他相关/IsContinuous.c)

@tab Java
@[code java](@algorithm/sword-point/java/其他相关/IsContinuous.java)
:::

## 一些建议

- 题目固定 5 张牌，通用写法里长度不等于 5 就无法组成顺子，直接返回 `false`
- 排序前先拷贝数组，不要改调用方的数据
- 大小王可以放在任意位置，中间的空缺也能补，不能只判断最大值和最小值的差
