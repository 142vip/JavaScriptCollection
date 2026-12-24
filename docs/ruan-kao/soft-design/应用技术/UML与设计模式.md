---
title: UML与设计模式
permalink: /ruan-kao/soft-design/applied/uml-patterns.html
---

# UML与设计模式

这题常见失分点是类图的多重度与关系类型、用例图的 include/extend、模式题的角色名。模式名和角色名写教材里的标准英文，不要自己翻译。

## 用例：include 还是 extend？

| 判断 | `<<include>>` | `<<extend>>` |
|------|----------------|---------------|
| 是否必须执行 | **必须**（缺了主用例不完整） | **可选**（条件满足才发生） |
| 典型表述 | 「必然」「首先要」 | 「可能」「有时」「若…则」 |
| 箭头方向 | 基本用例 → 被包含用例 | 扩展用例 → 基本用例 |
| 记忆 | include 是硬包含 | extend 是外挂扩展 |

## GoF 的三类怎么分

| 类型 | 关心什么 | 数量 |
|------|----------|------|
| 创建型 | 对象怎么创建 | 5 |
| 结构型 | 类/对象怎么组合 | 7 |
| 行为型 | 对象之间怎么协作、职责怎么分配 | 11 |

判断时可以先看题干的强调点：

- 强调**唯一实例、分步构建、克隆、工厂/产品族** → 先想创建型。
- 强调**接口转换、包装一层、统一入口、树形整体-部分、共享对象、替身** → 先想结构型。
- 强调**算法可换、状态变行为变、通知订阅、请求封装、沿链传递、访问聚合** → 先想行为型。

```mermaid
flowchart LR
  subgraph CR["创建型 ×5"]
    direction TB
    S[Singleton]
    FM[Factory Method]
    AF[Abstract Factory]
    B[Builder]
    P[Prototype]
  end
  subgraph ST["结构型 ×7"]
    direction TB
    Ad[Adapter]
    Br[Bridge]
    Co[Composite]
    De[Decorator]
    Fa[Facade]
    Fl[Flyweight]
    Pr[Proxy]
  end
  subgraph BE["行为型 ×11"]
    direction TB
    Ch[Chain of Responsibility]
    Cm[Command]
    In[Interpreter]
    It[Iterator]
    Me[Mediator]
    Mem[Memento]
    Ob[Observer]
    St[State]
    Sr[Strategy]
    TM[Template Method]
    Vi[Visitor]
  end
```

23 种是 GoF 的经典全集，下午程序填空和 UML 题主要考其中常用的几种。更精简的速扫表见 [设计模式](/ruan-kao/soft-design/topics/patterns-exam.html)。

## 类图与关系

- 强度排序：**依赖** < **关联** < **聚合** < **组合**。
- 另外还有**泛化**（继承）和**实现**（接口）。
- 组合与聚合的区别：组合的部分随整体销毁，聚合的部分可独立存在。
- **多重度**：`1`、`0..1`、`*`、`1..*` 等按题意补全。

| 关系 | 卷面关键词 | 画法 / 填空注意 |
|------|------------|----------------|
| 依赖 | 使用、调用、参数、局部变量 | 虚线箭头，指向被依赖者 |
| 关联 | 持有、知道、导航 | 实线，可补角色名与多重度 |
| 聚合 | 部分可脱离整体存在 | 空心菱形放整体端 |
| 组合 | 部分随整体创建/销毁 | 实心菱形放整体端 |
| 泛化 | 继承、父类/子类 | 空心三角指向父类 |
| 实现 | 接口/实现类 | 虚线空心三角指向接口 |

## 用例图与行为图

- **include**：公共步骤必执行；**extend**：扩展点条件满足时才附加。
- **顺序图**：生命线、同步/异步消息、`alt/opt/loop` 框。
- **状态图**：状态、事件、守卫；注意和活动图区分（状态转移 vs 控制流）。

## GoF 23 种设计模式

下午题常见两种考法：给类图或代码挖空填模式名和角色，或者给场景选模式。下表按创建型、结构型、行为型排列，加粗的是近年卷面常见的。

### 创建型（5 种）

| 模式 | 意图 | 举例 | 典型角色 / 空位 |
|------|------|------|-----------------|
| **Singleton**<br>单例 | 保证类只有一个实例，提供全局访问点 | 配置中心、线程池、日志管理器 | `getInstance()`、私有构造 |
| **Factory Method**<br>工厂方法 | 由子类决定实例化哪一个具体产品 | 文档应用：`WordDocument` / `PdfDocument` 由子类工厂创建 | `Creator`、`Product`、`createProduct()` |
| **Abstract Factory**<br>抽象工厂 | 创建一族相互关联的产品，且整族可切换 | UI 主题：Win 按钮+滚动条与 Mac 按钮+滚动条成套换肤 | `AbstractFactory`、`AbstractProductA/B` |
| **Builder**<br>建造者 | 分步构建复杂对象，同一过程可有不同表示 | 套餐：`Director` 按步骤组装，换 `Builder` 得到儿童餐/豪华餐 | `Builder`、`ConcreteBuilder`、`Director`、`Product` |
| **Prototype**<br>原型 | 用克隆复制已有对象，少调 `new` | 简历模板复制后改姓名；图形编辑器的复制粘贴 | `clone()`、`Prototype` |

创建型易混：

| 对比 | 分辨 |
|------|------|
| 工厂方法 vs 抽象工厂 | 工厂方法：一个产品等级由子类选具体类；抽象工厂：多产品成族一起换 |
| 建造者 vs 抽象工厂 | 建造者：同一构建流程、逐步装配；抽象工厂：一次性拿齐一族产品 |
| 单例 vs 静态类 | 单例可多态、延迟加载、可被继承（题里常考「全局唯一」） |

### 结构型（7 种）

| 模式 | 意图 | 举例 | 典型角色 / 空位 |
|------|------|------|-----------------|
| **Adapter**<br>适配器 | 把不兼容的接口转成客户端期望的接口 | 欧标插头转国标插座；旧系统 API 包一层给新系统用 | `Target`、`Adaptee`、`Adapter` |
| **Bridge**<br>桥接 | 抽象与实现分离，两个维度独立扩展 | 遥控器（抽象）+ 电视机/音响（实现）；跨平台消息发送 × 加密算法 | `Abstraction`、`Implementor` |
| **Composite**<br>组合 | 用树形结构统一对待叶子与容器 | 文件夹/文件；菜单/菜单项；部门-员工 | `Component`、`Leaf`、`Composite` |
| **Decorator**<br>装饰 | 动态给对象叠加职责 | 咖啡加奶加糖；`InputStream` 套 `Buffered` 再套 `GZIP` | `Component`、`Decorator`、`ConcreteDecorator` |
| **Facade**<br>外观 | 为子系统提供统一、简单的对外接口 | 开机键一键启动 CPU/内存/硬盘子系统 | `Facade`、多个 `Subsystem` |
| **Flyweight**<br>享元 | 共享细粒度对象，用外在状态区分 | 围棋棋子黑白各一个享元对象，位置存在外部；字符样式共享 | `FlyweightFactory`、`intrinsic/extrinsic state` |
| **Proxy**<br>代理 | 为对象提供替身，控制访问 | 明星经纪人挡电话；懒加载大图；权限校验后再访问真实对象 | `Subject`、`RealSubject`、`Proxy` |

结构型易混：

| 对比 | 分辨 |
|------|------|
| 适配器 vs 装饰 vs 代理 | 适配：改接口；装饰：同接口加功能；代理：同接口控访问（常伴延迟/权限） |
| 外观 vs 适配器 | 外观：简化一堆子系统，接口可全新；适配：一对一转接口 |
| 桥接 vs 策略 | 桥接：结构上拆「抽象/实现」两套继承体系；策略：行为上换算法对象 |
| 组合 vs 装饰 | 组合：树形部分-整体；装饰：一层层包装同一接口 |

### 行为型（11 种）

| 模式 | 意图 | 举例 | 典型角色 / 空位 |
|------|------|------|-----------------|
| **Chain of Responsibility**<br>责任链 | 请求沿处理者链传递，直到有人处理 | 请假：组长→经理→总监；过滤器链、异常处理链 | `Handler`、`handleRequest()`、`setSuccessor` |
| **Command**<br>命令 | 把请求封装成对象，支持撤销/队列/日志 | 遥控器按键；编辑器撤销/重做、事务队列 | `Command`、`Receiver`、`Invoker` |
| **Interpreter**<br>解释器 | 为文法定义解释类（表达式树） | 简单计算器 `a+b`；正则、规则引擎（上午选择常考概念） | `AbstractExpression`、`Terminal/Nonterminal` |
| **Iterator**<br>迭代器 | 顺序访问聚合元素，不暴露内部结构 | `for-each` 遍历列表；正序/逆序多种遍历 | `Iterator`、`Aggregate` |
| **Mediator**<br>中介者 | 多对象不直接引用，经中介者通信 | 聊天室用户只连 Mediator；机场塔台调度飞机 | `Mediator`、`Colleague` |
| **Memento**<br>备忘录 | 保存/恢复对象内部状态，不破坏封装 | 游戏存档；编辑器快照回滚 | `Originator`、`Memento`、`Caretaker` |
| **Observer**<br>观察者 | 一对多，主题变则通知观察者 | 公众号推送；MVC 中 Model 变 View 更新；行情订阅 | `Subject`、`Observer`、`attach/notify/update` |
| **State**<br>状态 | 状态对象改变则行为改变 | 订单：待支付/已发货/已完成；电梯运行/停止/维修 | `Context`、`State`、`ConcreteState` |
| **Strategy**<br>策略 | 封装可互换算法，运行时选用 | 出行：步行/公交/打车；排序比较器 `Comparator` | `Context`、`Strategy`、`ConcreteStrategy` |
| **Template Method**<br>模板方法 | 骨架在父类固定，子类实现部分步骤 | 泡茶/泡咖啡：烧水相同，放茶叶/放咖啡由子类决定 | `AbstractClass`、`templateMethod()`、钩子方法 |
| **Visitor**<br>访问者 | 不改元素类，在外部加新操作 | 对 AST 各节点做类型检查/代码生成；报表导出遍历不同部门节点 | `Visitor`、`visit(Element)`、`accept()` |

行为型易混：

| 对比 | 分辨 |
|------|------|
| 策略 vs 状态 | 策略：客户端主动换算法；状态：随内部状态迁移自动换行为 |
| 策略 vs 模板方法 | 策略：组合算法对象；模板：继承覆写步骤 |
| 观察者 vs 中介者 | 观察者：主题发布，观察者订阅；中介者：中心枢纽，同事互不直连 |
| 命令 vs 策略 | 命令：封装一次操作/请求（常带撤销）；策略：封装算法族 |
| 状态 vs 策略 | 状态类图常像策略，但语境是状态机/生命周期，选状态 |

### 按题型关键词速查

| 题干关键词 | 优先模式 |
|------------|----------|
| 全局唯一、单实例 | Singleton |
| 子类决定创建哪种产品 | Factory Method |
| 成套换肤、产品族 | Abstract Factory |
| 分步组装、同样构建不同表示 | Builder |
| 克隆、复制已有对象 | Prototype |
| 旧接口、不兼容、转接 | Adapter |
| 两个维度独立变化 | Bridge |
| 树形、部分-整体一致对待 | Composite |
| 动态叠加功能、包装 | Decorator |
| 简化子系统、统一入口 | Facade |
| 大量重复对象、共享内部状态 | Flyweight |
| 延迟加载、权限、替身 | Proxy |
| 沿链传递、逐级审批 | Chain of Responsibility |
| 撤销、重做、请求对象化 | Command |
| 文法、表达式 | Interpreter |
| 遍历集合、不暴露内部 | Iterator |
| 多对象互聊、降低网状依赖 | Mediator |
| 存档、恢复快照 | Memento |
| 订阅通知、发布 | Observer |
| 订单状态、会员等级变行为 | State |
| 算法可替换、运行时切换 | Strategy |
| 固定流程、子类填步骤 | Template Method |
| 对结构加新操作、不改原类 | Visitor |

- 下午常见考法是给类图问模式名，或给场景选模式，比如「算法可替换」选 Strategy、「一对多通知」选 Observer。程序填空常考 Builder / Bridge / State / Strategy / Observer 的角色类名，见 [设计模式](/ruan-kao/soft-design/topics/patterns-exam.html)。

## 设计原则

- **开闭原则**：对扩展开放、对修改关闭。
- **依赖倒置原则**：依赖抽象而非具体。

## 速记

### UML

- include 必走，extend 看条件。

### 三类总括

- 创建型：单例唯一，工厂造对象，抽象工厂造一族，建造者分步装，原型靠克隆。
- 结构型：适配转接口，桥接拆两维，组合成树，装饰包一层，外观挡复杂，享元要共享，代理管访问。
- 行为型：责任链传递，命令可撤销，解释器文法，迭代器遍历，中介者居中，备忘录存档，观察者广播，状态换行为，策略换算法，模板定骨架，访问者加操作。

### 23 模式英文速记

| 创建型 | 结构型 | 行为型 |
|--------|--------|--------|
| Singleton | Adapter | Chain of Responsibility |
| Factory Method | Bridge | Command |
| Abstract Factory | Composite | Interpreter |
| Builder | Decorator | Iterator |
| Prototype | Facade | Mediator |
| | Flyweight | Memento |
| | Proxy | Observer |
| | | State |
| | | Strategy |
| | | Template Method |
| | | Visitor |

## 考场检查清单

- [ ] 组合/聚合菱形是否画对（实心组合、空心聚合）
- [ ] 用例关系是否写成 `extend`，不要写成 `exclude`
- [ ] 模式名英文拼写与教材一致
- [ ] 多重度与题干「一个部门多名员工」等叙述一致
