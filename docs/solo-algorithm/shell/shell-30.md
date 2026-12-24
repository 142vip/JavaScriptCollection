---
title: SHELL-30 netstat练习2-查看和3306端口建立的连接
permalink: /solo-algorithm/shell/shell-30.html
---

# SHELL-30 netstat练习2-查看和3306端口建立的连接

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj?tab=SHELL%E7%AF%87&topicId=195)

## 题目描述

日志格式同 [SHELL-29](shell-29.md)。

现在需要查看和本机 3306 端口建立连接并且状态是 `ESTABLISHED` 的所有 IP，按照连接数降序排序。示例输出：

```text
2 172.16.0.24
1 172.16.34.144
```

## 刷题思路

过滤 `tcp` 且状态为 `ESTABLISHED` 的行，取外部地址 `$5`。外部地址格式为 `IP:端口`，用 `split($5, parts, ":")` 拆开后，`parts[2] == "3306"` 表示连的是 3306 端口。

统计外部 IP `parts[1]` 的连接数，按要求输出“次数 IP”并降序排列。

## 代码实现

@[code bash](@algorithm/shell/shell-30.sh)

## 一些建议

- `split` 拆分 IPv4 的 `IP:端口` 没问题；如果日志里出现 IPv6 地址，格式会是 `[::1]:3306` 或多个冒号，按 `:` 取第一段就会出错，需要用最后一个冒号切分或单独处理 IPv6
- 注意这里看的是外部地址的 3306 端口，也就是本机作为客户端去连别的机器的 MySQL；如果题目问本机监听状态，需要看 Local Address，别把两列弄反
