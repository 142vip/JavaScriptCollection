---
title: SHELL-18 域名进行计数排序处理
permalink: /solo-algorithm/shell/shell-18.html
---

# SHELL-18 域名进行计数排序处理

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj?tab=SHELL%E7%AF%87&topicId=195)

## 题目描述

假设有一些域名存储在 `nowcoder.txt` 中，现在需要写一个脚本，把域名取出来并按域名进行计数排序处理。

示例：
假设 `nowcoder.txt` 内容如下：

```text
http://www.nowcoder.com/index.html
http://www.nowcoder.com/1.html
http://m.nowcoder.com/index.html
```

你的脚本应当输出：

```text
2 www.nowcoder.com
1 m.nowcoder.com
```

## 刷题思路

用 `awk -F '/'` 按斜杠切分 URL，`http://host/path` 中第 3 个字段就是域名。统计每个域名的出现次数，最后按次数降序输出“次数 域名”。

也可以先用 `sed` 或 `cut` 提取域名，再 `sort | uniq -c | sort -nr`。`awk` 一次处理完更紧凑。

## 代码实现

@[code bash](@algorithm/shell/shell-18.sh)

## 一些建议

- `awk -F '/'` 取第 3 列依赖 URL 以 `http://` 或 `https://` 开头
- 如果输入可能是裸域名或带端口，按 `/` 切就不够用了，需要先判断格式或改用更完整的正则
- 排序时用 `sort -k1,1nr`，别直接用 `sort -nr`，后者按整行比较，次数相同的时候会受域名长度影响
