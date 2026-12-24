---
title: SHELL-17 将字段逆序输出文件的每行
permalink: /solo-algorithm/shell/shell-17.html
---

# SHELL-17 将字段逆序输出文件的每行

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj?tab=SHELL%E7%AF%87&topicId=195)

## 题目描述

将字段逆序输出文件 `nowcoder.txt` 的每一行，其中每个字段用英文冒号 `:` 分隔。

示例：
假设 `nowcoder.txt` 内容如下：

```text
nobody:*:-2:-2:Unprivileged User:/var/empty:/usr/bin/false
root:*:0:0:System Administrator:/var/root:/bin/sh
```

你的脚本应当输出：

```text
/usr/bin/false:/var/empty:Unprivileged User:-2:-2:*:nobody
/bin/sh:/var/root:System Administrator:0:0:*:root
```

## 刷题思路

`awk -F ':'` 按冒号分列，从 `NF` 倒着遍历到 1，字段之间补冒号，最后一个字段后输出换行。

也可以设置 `OFS=":"` 再 `print $NF, $(NF-1), ...`，但字段数量不固定时用循环更通用。

## 代码实现

@[code bash](@algorithm/shell/shell-17.sh)

## 一些建议

- 倒序拼接时最容易多打或漏打冒号
- 把分隔符打在“当前字段后面，但不是最后一个”的位置，逻辑最清楚：`printf "%s%s", $i, (i == 1 ? "\n" : ":")`
- 如果字段本身可能包含冒号（比如 IPv6），用 `:` 分隔就要先确认需求；`/etc/passwd` 这类固定格式文件本身不含冒号，用 `:` 没问题
