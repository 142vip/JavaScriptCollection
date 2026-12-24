---
title: SHELL-16 判断输入的是否为IP地址
permalink: /solo-algorithm/shell/shell-16.html
---

# SHELL-16 判断输入的是否为IP地址

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj?tab=SHELL%E7%AF%87&topicId=195)

## 题目描述

写一个脚本，统计文件 `nowcoder.txt` 中的每一行是否是正确的 IP 地址。

- 如果是正确的 IP 地址，输出 `yes`
- 如果是错误的 IP 地址且分为四段，输出 `no`
- 如果不是四段，输出 `error`

示例：
假设 `nowcoder.txt` 内容如下：

```text
192.168.1.1
192.168.1.0
300.0.0.0
123
```

你的脚本应当输出：

```text
yes
yes
no
error
```

## 刷题思路

用 `awk -F '.'` 按点号分段。`NF != 4` 直接输出 `error`；四段时逐段检查是否为纯数字且在 0~255 之间，全部满足输出 `yes`，否则输出 `no`。

检查纯数字用 `$i !~ /^[0-9]+$/`。只做 `$i < 0 || $i > 255` 不够，像 `abc.def.ghi.jkl` 这种四段非数字，awk 会把字符串按 0 处理，可能被误判成合法 IP。

## 代码实现

@[code bash](@algorithm/shell/shell-16.sh)

## 一些建议

- 前导零的 IP（如 `192.168.01.1`）在题目里通常不算错，题目只考察段数和数值范围，不需要额外限制前导零
- 如果后续要写更严格的校验脚本，`awk` 适合快速筛选日志里的 IP，复杂校验收敛到专门的正则或 `ipcalc`、编程语言里做
- 不要把这种临时校验当成生产环境的 IP 校验逻辑
