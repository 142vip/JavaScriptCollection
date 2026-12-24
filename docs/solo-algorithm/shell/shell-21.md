---
title: SHELL-21 格式化输出
permalink: /solo-algorithm/shell/shell-21.html
---

# SHELL-21 格式化输出

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj?tab=SHELL%E7%AF%87&topicId=195)

## 题目描述

有一个文件 `nowcoder.txt`，里面每一行都是一个数字串。假设数字串为 `123456789`，那么要输出为 `123,456,789`。

示例：
假设 `nowcoder.txt` 内容如下：

```text
1
12
123
1234
123456
```

你的脚本输出如下：

```text
1
12
123
1,234
123,456
```

## 刷题思路

从数字串末尾开始，每 3 位插入一个逗号。`awk` 里不断截取末尾 3 位拼到结果前面，剩下的前缀继续循环，最后把剩余前缀和结果拼起来。

也可以尝试 `printf "%'d"`，它会按当前 locale 输出千分位分隔符，但受环境 `LC_NUMERIC` 影响，在线判题不一定会生效。

## 代码实现

@[code bash](@algorithm/shell/shell-21.sh)

## 一些建议

- 手写插入逗号的逻辑不依赖 locale，结果稳定，考试里更推荐
- 注意循环条件是 `length(num) > 3`，长度正好为 3 时不能再加逗号
- `printf "%'d"` 依赖 locale，换到不同服务器可能输出空格或其他分隔符，生产脚本里如果只是展示数字，最好明确设置 locale 或自己格式化
