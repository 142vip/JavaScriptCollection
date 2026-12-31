---
title: BM101 设计LFU缓存结构
permalink: /solo-algorithm/interview-101/lfuCache.html
---

# BM101 设计LFU缓存结构

## 题目描述

设计 LFU（最不经常使用）缓存结构，该结构在构造时确定容量 capacity，支持两个操作：

1. `get(key)`：返回 key 对应的 value 值，不存在返回 -1。每次访问后该 key 的访问频次加 1
2. `put(key, value)`：插入或更新记录。缓存满时，先淘汰访问频次最低的记录；若频次相同，淘汰最久未使用的记录

要求：`get` 和 `put` 的时间复杂度为 $O(1)$。

示例（capacity = 2）：

```text
put(1, 1) -> 缓存 {1: 1}，频次 1
put(2, 2) -> 缓存 {1: 1, 2: 2}，频次均为 1
get(1)    -> 返回 1，1 的频次变为 2
put(3, 3) -> 淘汰频次最低的 2，缓存 {1: 1, 3: 3}
get(2)    -> 返回 -1
get(3)    -> 返回 3，3 的频次变为 2
put(4, 4) -> 1 和 3 频次都是 2，淘汰更久未使用的 1
get(1)    -> 返回 -1
get(3)    -> 返回 3
get(4)    -> 返回 4
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

三个哈希表 + `minFreq`：

- `values`：`key -> value`
- `freqs`：`key -> 访问频次`
- `buckets`：`频次 -> 该频次下的 key 集合`（用 `Set` 保持同频次内的先后顺序）
- `minFreq` 记录当前最小频次，缓存满时直接从 `buckets.get(minFreq)` 的第一个元素淘汰
- 访问已有 key 时，把它从旧频次桶移到 `freq + 1` 的桶；如果旧桶空了并且 `minFreq` 就是旧频次，则 `minFreq += 1`
- 新插入的 key 频次固定为 1，同时把 `minFreq` 置为 1

## 代码实现

::: code-tabs#lfu-cache
@tab TS
@[code ts](@algorithm/interview-101/ts/模拟/LfuCache.ts)

@tab JS
@[code js](@algorithm/interview-101/js/模拟/LfuCache.js)

@tab C
@[code c](@algorithm/interview-101/c/模拟/LfuCache.c)

@tab Java
@[code java](@algorithm/interview-101/java/模拟/LfuCache.java)
:::

## 一些建议

- 用三个 Map 分别存值、频次和同频次桶，`minFreq` 的维护是重点
- 只有最低频次桶变空时才需要抬升 `minFreq`：从当前值往后找第一个非空桶，不能直接写死 `minFreq + 1`
- 每个频次桶也可以换成双向链表，Java 里的标准写法就是这样
