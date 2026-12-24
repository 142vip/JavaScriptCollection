---
title: SHELL-33 业务分析-提取值
permalink: /solo-algorithm/shell/shell-33.html
---

# SHELL-33 业务分析-提取值

## 题目链接

- [牛客网](https://www.nowcoder.com/exam/oj?tab=SHELL%E7%AF%87&topicId=195)

## 题目描述

假设日志 `nowcoder.txt` 内容如下（节选）：

```text
12-May-2017 10:02:22.789 信息 [main] org.apache.catalina.startup.VersionLoggerListener.log Server version:Apache Tomcat/8.5.15
12-May-2017 10:02:22.813 信息 [main] org.apache.catalina.startup.VersionLoggerListener.log Server number:8.5.15.0
12-May-2017 10:02:22.814 信息 [main] org.apache.catalina.startup.VersionLoggerListener.log OS Name:Windows, OS Version:10
```

现在需要提取出对应的值，输出内容如下：

```text
serverVersion:Apache Tomcat/8.5.15
serverName:8.5.15.0
osName:Windows
osVersion:10
```

## 刷题思路

逐行匹配关键字：`Server version:` 后面是版本号，`Server number:` 后面是 `serverName`（题目字段名就叫 `serverName`），`OS Name:` 一行里同时包含操作系统名称和版本，用逗号拆开。

用 `sub` 去掉关键字前面的日志前缀，比固定 `awk -F '[:,]'` 取第几列更不容易受日志前缀变化影响。

## 代码实现

@[code bash](@algorithm/shell/shell-33.sh)

## 一些建议

- 题目要求的 `serverName` 对应的是 `Server number`，不是日志里的主机名，这种字段命名和语义不一致的地方要以输出样例为准
- Tomcat 日志前面带有时间、线程、类名，直接用 `:` 分割会切出很多列，靠列号取值的脚本换个日志版本就可能取错
- 先匹配关键字再截取后半段，更耐改
