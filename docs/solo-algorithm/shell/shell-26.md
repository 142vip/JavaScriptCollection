---
title: SHELL-26 nginx日志分析4-查询某个IP的详细访问情况
permalink: /solo-algorithm/shell/shell-26.html
---

# SHELL-26 nginx日志分析4-查询某个IP的详细访问情况

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj?tab=SHELL%E7%AF%87&topicId=195)

## 题目描述

日志格式同 [SHELL-23](shell-23.md)。

现在需要查询 `192.168.1.22` 的详细访问情况，按访问频率降序排序。示例中该 IP 访问 `/1/index.php` 3 次、`/3/index.php` 1 次，脚本应当输出：

```text
3 /1/index.php
1 /3/index.php
```

## 刷题思路

先按第 1 列过滤出目标 IP，再统计第 7 列请求路径的次数。nginx 默认日志格式中，`"GET /1/index.php HTTP/1.1"` 拆成空白字段后，`$7` 是请求路径。

按次数降序输出“次数 路径”。

## 代码实现

@[code bash](@algorithm/shell/shell-26.sh)

## 一些建议

- `$7` 的位置依赖 nginx 默认 combined 日志格式
- 如果日志里请求方法或协议有变化，更稳的写法是用正则从引号里提取 URL，例如 `match($0, /"[A-Z]+ ([^ ]+) HTTP/, m)`，但 `awk` 的 `match` 三参数在部分老版本 awk 不支持，考试用 `$7` 即可
- 过滤 IP 时用 `$1 == "192.168.1.22"`，不要用 `$0 ~ /192.168.1.22/`，否则请求参数、UA 里出现同样字符串时会被误算进去
