---
title: SHELL-15 去掉不需要的单词
permalink: /solo-algorithm/shell/shell-15.html
---

# SHELL-15 去掉不需要的单词

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj?tab=SHELL%E7%AF%87&topicId=195)

## 题目描述

写一个 bash 脚本，去掉输入中含有 `B` 和 `b` 的单词。

示例：
假设输入如下：

```text
big nowcoder Betty basic test
```

你的脚本应当输出：

```text
nowcoder
test
```

说明：不用太在意输出格式，空格和换行都可以。

## 刷题思路

这题过滤的是单词，不是整行。用 `awk` 遍历每行字段，保留不匹配 `[bB]` 的单词：`$i !~ /[bB]/`。

如果题目保证每行一个单词，也可以用 `grep -v '[bB]'`，但样例是一行多个单词，直接按行过滤会把不含 `b` 的 `nowcoder` 也一起删掉。

## 代码实现

@[code bash](@algorithm/shell/shell-15.sh)

## 一些建议

- 别把“去掉单词”做成“去掉行”
- 做文本题先看输入粒度：按行处理还是按字段处理，选错粒度样例就过不了
- 正则 `[bB]` 比 `b|B` 更短，也不涉及 `grep -E` 扩展正则，放在 `awk` 或 `grep` 基本正则里都能用
