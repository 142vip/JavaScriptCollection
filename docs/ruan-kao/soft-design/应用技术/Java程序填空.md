---
title: Java程序填空（下午选填）
permalink: /ruan-kao/soft-design/applied/java-fill.html
---

# Java程序填空（下午选填）

下午「程序填空」在历年试卷中出现过 C 或 Java 两种载体，是否二选一、是否必做，以当年题本说明和答题卡要求为准。本篇按 Java 整理，可与 [算法设计填空](/ruan-kao/soft-design/applied/algo-fill.html)、[真题统计与命题套路](/ruan-kao/soft-design/topics/paper-patterns.html) 对照着看。

## Java 卷与 C 卷的差异

| 维度 | Java 常见考法 | 复习注意 |
|------|---------------|----------|
| 内存与指针 | 无显式指针，用**引用**和 `null` 判断 | `if (node == null)` 先于访问成员 |
| 字符串 | `String` 不可变；拼接多用 **`StringBuilder`** | 循环里少用 `+` 拼大字符串 |
| 集合 | **`List` / `Map` / `Set`** + `ArrayList` / `HashMap` / `HashSet` | 注意泛型类型，以及题面是否已给 `import java.util.*` |
| 遍历 | 增强 for、`Iterator`、`ListIterator` | 填空常考 **`hasNext()` / `next()`** |
| 排序与比较 | **`Arrays.sort`**、`Collections.sort`、`Comparable` / `Comparator` | `compareTo` 返回值分正负零 |
| 面向对象 | 抽象类/接口、多态、方法重写 | 空位常在 **`super`**、构造链、接口实现类名 |

## 历年真题风格归纳

这些是 Java 程序填空题里反复出现的能力点：

| 能力块 | 典型空位 | 得分点 |
|--------|----------|--------|
| 集合与映射 | `put`/`get`、`containsKey`、遍历 `entrySet` | API 名拼写正确、泛型一致 |
| 链表/树 | `next`/`left`/`right`、递归终止条件 | **`null` 判断**、返回值接好 |
| 栈/队列 | `Deque` 的 `push/pop/peek` 或 `LinkedList` 作队列 | **空栈/空队列**不弹 |
| 字符串处理 | `charAt`、`substring`、`toCharArray` | 下标 `0..length()-1` |
| 排序与查找 | `Arrays.sort(a)`、`Arrays.binarySearch`（先 sort） | 要求稳定排序时用 `Collections.sort` |
| 面向对象 | 接口回调、模板方法里的 **`this`** / 多态调用 | 方法签名与父类/接口一致 |

## 高频 API 速查

### `List` / `ArrayList`

```java
List<Integer> list = new ArrayList<>();
list.add(x);                    // 尾部
list.get(i);                    // 按下标
list.size();                    // 元素个数
list.isEmpty();
list.remove(list.size() - 1);   // 常配合栈语义
```

### `Map` / `HashMap`

```java
Map<String, Integer> map = new HashMap<>();
map.put(key, val);
map.getOrDefault(key, 0);       // 计数题常用
map.containsKey(key);
for (Map.Entry<String, Integer> e : map.entrySet()) {
    String k = e.getKey();
    Integer v = e.getValue();
}
```

### `String` / `StringBuilder`

```java
s.length();                     // 不是 length
s.charAt(i);
new StringBuilder().append(a).append(b).toString();
```

### `Comparable` / `Comparator`

```java
// 类内：自然序
public int compareTo(Item o) { return this.w - o.w; }

// 排序：匿名比较器
Arrays.sort(a, (x, y) -> Integer.compare(x[0], y[0]));
Collections.sort(list, Comparator.comparingInt(p -> p.id));
```

## 填空的操作顺序

```mermaid
flowchart TD
  A[通读类名/方法名/注释] --> B[标出所有空的前后变量]
  B --> C{是否涉及集合/字符串}
  C -->|是| D[套 API 模板]
  C -->|否| E[按递归/循环模板]
  D --> F[手写 1-2 组小样推演]
  E --> F
  F --> G[检查 null 与边界]
```

1. 变量名、类型与上下文一致，题面已声明的 `List<Node>` 不要改成 `ArrayList`，除非空位就在 `new` 处。
2. 先写 `null` 判断和边界情况，再写核心语句。
3. 递归题别漏 `return` 分支。
4. 泛型类型以题面为准，看是否需要强转。

## 与算法大题的衔接

- 同一套卷里，算法设计题常是伪代码或 Java 风格混写；程序填空则是在完整类里挖空。
- 算法思想见 [算法设计填空](/ruan-kao/soft-design/applied/algo-fill.html)；考什么算法、哪类空最常挖见 [算法应试](/ruan-kao/soft-design/topics/pm-algorithm.html)，按卷统计见 [真题统计与命题套路](/ruan-kao/soft-design/topics/paper-patterns.html#stats-algo)。

## 错题本模板

| 日期 | 卷别 | 空位主题 | 正确答案要点 | 错因 |
|------|------|----------|----------------|------|
|  |  | 如 HashMap 计数 | `getOrDefault` +1 | API 不熟 |

按这个表记下 5～10 套真题，比看别人的统计表更有用。

## 配套代码实现

历年下午 Java 程序填空的可编译源码放在仓库 [`code/ruan-kao/soft-design/java-demo`](https://github.com/142vip/JavaScriptCollection/tree/main/code/ruan-kao/soft-design/java-demo)，文件名 `2016-01.java` 表示 2016 年上半年，空位用 `// (n) 考空` 标出，可直接用 `javac` 编译运行。

场次、考点与设计模式对照见该目录的 [README](https://github.com/142vip/JavaScriptCollection/blob/main/code/ruan-kao/soft-design/java-demo/README.md)。
