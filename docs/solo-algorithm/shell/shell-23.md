---
title: SHELL-23 nginx日志分析1-IP统计
permalink: /solo-algorithm/shell/shell-23.html
---

# SHELL-23 nginx日志分析1-IP统计

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj?tab=SHELL%E7%AF%87&topicId=195)

## 题目描述

假设 nginx 日志存储在 `nowcoder.txt` 中，格式如下（节选）：

```text
192.168.1.20 - - [23/Apr/2020:14:27:49 +0800] "GET /1/index.php HTTP/1.1" 404 490 "-" "Mozilla/5.0"
192.168.1.22 - - [23/Apr/2020:10:27:49 +0800] "GET /1/index.php HTTP/1.1" 404 490 "-" "Mozilla/5.0"
192.168.1.22 - - [23/Apr/2020:10:28:49 +0800] "GET /1/index.php HTTP/1.1" 404 490 "-" "Mozilla/5.0"
192.168.1.21 - - [22/Apr/2020:15:27:49 +0800] "GET /2/index.php HTTP/1.1" 404 490 "-" "Mozilla/5.0"
```

现在需要统计 2020 年 4 月 23 号的访问 IP 次数，并且按次数降序排序。你的脚本应该输出：

```text
2 192.168.1.22
1 192.168.1.20
```

## 刷题思路

nginx 日志第 1 列是 IP，第 4 列是 `[日期:时间`。用 `$4 ~ /23\/Apr\/2020/` 过滤 4 月 23 日的记录，按 `$1` 计数，最后按次数数值降序输出“次数 IP”。

也可以先 `grep '23/Apr/2020'` 再交给 `awk` 统计，逻辑一样，多一次管道。

## 代码实现

@[code bash](@algorithm/shell/shell-23.sh)

## 一些建议

- 匹配日期时把 `23/Apr/2020` 写在 `$4` 上，不要直接 `$0 ~ /.../`
- 请求路径或 UA 里也可能出现同样的日期字符串，只匹配时间字段更稳妥
- 输出要求是“次数 IP”，而 `uniq -c` 默认输出“带前导空格的次数 + 内容”，直接拿来用还要再处理列顺序和空格
- 用 `sort -k1,1nr` 按数值降序，别用 `sort -nr` 把整行当数字比较
