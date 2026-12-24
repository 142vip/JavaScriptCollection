---
title: SHELL-29 netstat练习1-查看各个状态的连接数
permalink: /solo-algorithm/shell/shell-29.html
---

# SHELL-29 netstat练习1-查看各个状态的连接数

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj?tab=SHELL%E7%AF%87&topicId=195)

## 题目描述

假设 netstat 命令运行的结果存储在 `nowcoder.txt` 中，格式如下（节选）：

```text
Proto Recv-Q Send-Q Local Address           Foreign Address         State
tcp        0      0 0.0.0.0:22              0.0.0.0:*               LISTEN
tcp        0      0 127.0.0.53:53           0.0.0.0:*               LISTEN
tcp        0      0 172.16.56.200:41856     172.16.34.144:3306      ESTABLISHED
tcp        0      0 172.16.56.200:49822     172.16.0.24:3306        ESTABLISHED
tcp        0      0 172.16.56.200:49674     172.16.0.24:3306        ESTABLISHED
tcp        0      0 172.16.56.200:58248     100.100.142.4:80        TIME_WAIT
udp        0      0 127.0.0.1:323           0.0.0.0:*
```

现在需要查看系统 tcp 连接中各个状态的连接数，并按连接数降序输出。你的脚本应该输出：

```text
ESTABLISHED 3
LISTEN 2
TIME_WAIT 1
```

## 刷题思路

只看 `tcp` 开头的行（`$1 == "tcp"`），状态在第 6 列 `$6`，按状态计数后输出“状态 数量”。

最后用 `sort -k2,2nr` 按第二列数量降序。

## 代码实现

@[code bash](@algorithm/shell/shell-29.sh)

## 一些建议

- `netstat` 输出里还有 `udp`、`udp6`、`raw6`，题目只要求 tcp，过滤条件要写清楚
- `tcp6` 在 IPv6 环境也会出现，如果题目统计所有 TCP 连接，需要把 `tcp6` 也算进去；本题样例只有 `tcp`，按 `$1 == "tcp"` 处理即可
- 表头行（`Proto Recv-Q ...`）没有状态列，`$1 == "tcp"` 会自然过滤掉，不用额外 `NR > 1`
