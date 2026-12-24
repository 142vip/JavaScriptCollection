---
title: SHELL-32 netstat练习4-输出和3306端口建立连接总的各个状态的数目
permalink: /solo-algorithm/shell/shell-32.html
---

# SHELL-32 netstat练习4-输出和3306端口建立连接总的各个状态的数目

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj?tab=SHELL%E7%AF%87&topicId=195)

## 题目描述

日志格式同 [SHELL-29](shell-29.md)。

现在需要输出和本机 3306 端口建立连接的各个状态的数目，按以下格式输出：

- `TOTAL_IP` 表示建立连接的 IP 数目
- `TOTAL_LINK` 表示建立连接的总数目

示例输出：

```text
TOTAL_IP 2
ESTABLISHED 4
TOTAL_LINK 4
```

## 刷题思路

过滤 `tcp` 且状态为 `ESTABLISHED`、外部地址端口为 3306 的行，用数组对 IP 去重，同时累加总连接数。

最后输出 `TOTAL_IP`、`ESTABLISHED`、`TOTAL_LINK` 三行。`TOTAL_IP` 用 `length(ips)`，`TOTAL_LINK` 用总数。

## 代码实现

@[code bash](@algorithm/shell/shell-32.sh)

## 一些建议

- 题目里的 `TOTAL_IP` 是去重后的 IP 数，不是连接数
- 统计 IP 数目要用 `ip[addr] = 1` 的数组长度，不要直接拿总连接数当 IP 数
- 样例的 3306 连接全部是 `ESTABLISHED`，所以输出里出现的是 `ESTABLISHED`
- 如果测试数据里还有 `TIME_WAIT` 等状态，需要再按状态分别计数，不能只写死一个状态
