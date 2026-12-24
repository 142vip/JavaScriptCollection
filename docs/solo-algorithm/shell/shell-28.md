---
title: SHELL-28 nginx日志分析6-统计每分钟的请求数
permalink: /solo-algorithm/shell/shell-28.html
---

# SHELL-28 nginx日志分析6-统计每分钟的请求数

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj?tab=SHELL%E7%AF%87&topicId=195)

## 题目描述

日志格式同 [SHELL-23](shell-23.md)。

现在需要统计每分钟的请求数，并且按照请求数降序排序。示例输出：

```text
2 20:27
2 15:00
1 22:10
```

说明：请求数相同时，按分钟倒序排列。

## 刷题思路

时间字段 `$4` 形如 `[23/Apr/2020:20:27:49`，用 `substr($4, 14, 5)` 取其中的 `20:27` 部分（第 14 个字符开始，长度 5）。

按 `HH:MM` 计数后输出“次数 时间”，用 `sort -k1,1nr -k2,2r` 先按次数降序，再按时间降序。

## 代码实现

@[code bash](@algorithm/shell/shell-28.sh)

## 一些建议

- `substr` 的下标从 1 开始，偏移量写错一位就会取到日期或秒数
- 写之前先用 `echo '[23/Apr/2020:20:27:49' | awk '{ print substr($1, 14, 5) }'` 验证一下，比直接猜位置可靠
- 这里假设日志时间就是北京时间，不涉及时区换算
- 如果日志跨时区或使用了 ISO8601 格式，字段结构变了，提取方式也要跟着调整
