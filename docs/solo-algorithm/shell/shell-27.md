---
title: SHELL-27 nginx日志分析5-统计爬虫抓取404的次数
permalink: /solo-algorithm/shell/shell-27.html
---

# SHELL-27 nginx日志分析5-统计爬虫抓取404的次数

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj?tab=SHELL%E7%AF%87&topicId=195)

## 题目描述

日志格式同 [SHELL-23](shell-23.md)。

现在需要统计百度爬虫抓取 404 的次数。示例中两条 `Baiduspider` 请求返回 404，另有 200 和普通浏览器的 404 各一条，脚本应当输出：

```text
2
```

## 刷题思路

同时满足两个条件：状态码是 404（第 9 列 `$9 == "404"`），并且 User-Agent 里包含 `Baiduspider`。

用 `awk '$9 == "404" && /Baiduspider/ { count++ } END { print count + 0 }'` 即可。末尾 `count + 0` 是为了在没有匹配时输出 `0` 而不是空行。

## 代码实现

@[code bash](@algorithm/shell/shell-27.sh)

## 一些建议

- 不要用固定的 `$15` 去匹配 UA 里的 `Baiduspider`，UA 字符串本身包含空格和分号，字段位置不稳定，换一份日志就可能偏一位
- 直接在整行里匹配关键字更稳
- 爬虫 UA 可能大小写不同，也可能是 `Baiduspider-render` 这类变体
- 题目明确是百度爬虫，匹配 `Baiduspider` 足够；如果要做通用统计，先列出目标 UA 关键字再匹配
