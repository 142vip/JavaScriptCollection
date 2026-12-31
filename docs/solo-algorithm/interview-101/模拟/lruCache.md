---
title: BM100 设计LRU缓存结构
permalink: /solo-algorithm/interview-101/lruCache.html
---

# BM100 设计LRU缓存结构

## 题目描述

设计 LRU（最近最少使用）缓存结构，该结构在构造时确定容量 capacity，支持两个操作：

1. `get(key)`：返回 key 对应的 value 值，不存在返回 -1。某个 key 的 get 或 put 操作一旦发生，就认为这个 key 变成了最常使用的
2. `put(key, value)`：插入或更新记录。当缓存大小超过 capacity 时，移除最久未使用的记录

要求：`get` 和 `put` 的时间复杂度为 $O(1)$。

示例（capacity = 2）：

```text
put(1, 1)  -> 缓存 {1: 1}
put(2, 2)  -> 缓存 {1: 1, 2: 2}
get(1)     -> 返回 1，1 成为最近使用
put(3, 3)  -> 淘汰最久未使用的 2，缓存 {1: 1, 3: 3}
get(2)     -> 返回 -1
get(3)     -> 返回 3
```

在线刷题：[牛客网](https://www.nowcoder.com/exam/oj/ta?tpId=295)

## 刷题思路

哈希表 + 双向链表是经典解法，JS 中可以直接用 `Map` 的插入顺序模拟：

- `Map` 的迭代顺序就是插入顺序，头部是最久未使用，尾部是最近使用
- `get` 命中时，先 `delete` 再重新 `set`，把该 key 移到末尾（最近使用）
- `put` 已存在时先删掉旧位置；容量满时取 `cache.keys().next().value`（头部）淘汰最久未使用的 key
- `get`、`put` 均摊都是 $O(1)$

## 代码实现

::: code-tabs#lru-cache
@tab TS
@[code ts](@algorithm/interview-101/ts/模拟/LruCache.ts)

@tab JS
@[code js](@algorithm/interview-101/js/模拟/LruCache.js)

@tab C
@[code c](@algorithm/interview-101/c/模拟/LruCache.c)

@tab Java
@[code java](@algorithm/interview-101/java/模拟/LruCache.java)
:::

## 一些建议

- 牛客原题以操作序列数组输入（`1` 为 put，`2` 为 get），核心还是实现 `get` / `put`
- 双向链表版本要维护 `head`、`tail` 哨兵和删除结点时的指针关系
- 面试先用 Map 讲清思路，再补充双向链表实现即可
