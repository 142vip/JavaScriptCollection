---
title: SHELL-34 ps分析-统计VSZ,RSS各自总和
permalink: /solo-algorithm/shell/shell-34.html
---

# SHELL-34 ps分析-统计VSZ,RSS各自总和

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj?tab=SHELL%E7%AF%87&topicId=195)

## 题目描述

假设命令运行的结果存储在 `nowcoder.txt` 中，格式如下（节选）：

```text
USER       PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND
root         1  0.0  0.1  37344  4604 ?        Ss    2020   2:13 /sbin/init
root       231  0.0  1.5 166576 62740 ?        Ss    2020  15:15 /lib/systemd/systemd-journald
root       237  0.0  0.0      0     0 ?        S<    2020   2:06 [kworker/0:1H]
```

现在需要统计 VSZ、RSS 各自的总和（以 M 为单位），输出格式如下：

```text
MEM TOTAL
VSZ_SUM:3250.8M,RSS_SUM:179.777M
```

## 刷题思路

`ps aux` 输出中第 5 列是 VSZ，第 6 列是 RSS，单位都是 KB。用 `awk` 分别累加 `$5` 和 `$6`，`END` 阶段各除以 1024 换算成 MB。

按要求先输出 `MEM TOTAL`，再输出 `VSZ_SUM:...M,RSS_SUM:...M`。用 `printf "%.6g"` 控制有效数字，结果与样例格式一致。

## 代码实现

@[code bash](@algorithm/shell/shell-34.sh)

## 一些建议

- 表头行的 `VSZ`、`RSS` 不是数字，`awk` 相加时会当成 0，不影响结果，但不要因此忽略表头以外可能出现的异常行；真实脚本里可以先判断字段是否为数字再累加
- `ps aux` 的 VSZ/RSS 单位是 KB，除以 1024 得到 MB，除以 1024 再除以 1024 得到 GB，别把单位换算搞错
- `%s` 和 `%.6g` 的精度表现不同，输出格式要求固定小数位时，用 `%.1f` 或 `%.3f` 明确指定
