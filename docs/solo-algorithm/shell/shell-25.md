---
title: SHELL-25 nginx日志分析3-统计访问3次以上的IP
permalink: /solo-algorithm/shell/shell-25.html
---

# SHELL-25 nginx日志分析3-统计访问3次以上的IP

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj?tab=SHELL%E7%AF%87&topicId=195)

## 题目描述

日志格式同 [SHELL-23](shell-23.md)。

需要写脚本统计访问 3 次以上的 IP，并按次数降序输出。示例中 `192.168.1.20` 出现 4 次，`192.168.1.21` 出现 3 次，脚本应当输出：

```text
4 192.168.1.20
```

说明：访问 3 次以上按严格大于 3 理解，3 次不在输出范围内。

## 刷题思路

不限制日期，直接统计每个 IP 在所有日志里的出现次数：`awk '{ count[$1]++ } END { ... }'`。

在 `END` 阶段过滤 `count[ip] > 3`，输出“次数 IP”，最后按次数数值降序排序。

## 代码实现

@[code bash](@algorithm/shell/shell-25.sh)

## 一些建议

- 边界条件是“3 次以上”，对应 `> 3`
- 这种表达在中文里有时会混淆“以上”是否包含本数，做在线判题时以样例为准，样例里出现 4 次和 3 次的 IP 已经说明了判定口径
- 如果日志文件非常大，可以先 `cut -d' ' -f1` 只取 IP 再 `sort | uniq -c`，内存占用更小；数据量不大时 `awk` 数组统计更快也更直观
