---
title: MVC模式
permalink: /server-end/design-patterns/mvc-mode.html
---

# MVC模式

`MVC模式`将应用程序分为：模型`Model`、视图`View`、控制器`Controller`三个模块
，用一种将业务逻辑、数据、视图分离的方式组织架构代码，
通过分离关注点的方式来支持改进应用组织方式，其促成了业务数据`Model`
从用户界面`View`中分离出来，还有第三个组成部分`Controller`负责管理传统意义上的业务逻辑和用户输入。

**通常将`MVC模式`看作架构型设计模式。**

## 基本介绍

前后端开发常常将视图、数据、业务逻辑等写在一个模块内，
如果业务内容比较多，容易造成层次的混乱，增加开发与维护的成本，
**使用`MVC模式`可以将数据层、视图层、控制器层进行分层组织，用以减少耦合。**

`MVC模式`的每个模块负责不同的作用和职责：

模型（Model）：

- 模型表示应用程序的数据和业务逻辑。
- 它负责处理数据的存储、获取、更新和验证，以及执行与数据相关的操作和业务规则。
- 模型通常是独立于用户界面和表示层的，可以被多个视图和控制器共享和重用。

视图（View）：

- 视图负责展示模型的数据或某个特定部分的数据给用户。
- 它通常是用户界面的一部分，用于显示数据、接收用户输入，以及向用户提供交互和操作界面。
- 视图可以是图形界面、命令行界面、网页或任何其他形式的用户界面。

控制器（Controller）：

- 控制器是模型和视图之间的协调者和中介者。
- 它接收用户的输入（如点击按钮、键盘输入等）或触发的事件，并将其转发给适当的模型或视图进行处理。
- 控制器负责处理用户请求、更新模型数据、调整视图的显示状态，并确保模型和视图之间的同步和协调。

## 代码实现

`MVC模式`实质是分层结构，主要分为三部分：

- `View`传送指令到`Controller`。
- `Controller`完成业务逻辑后，要求`Model`改变状态。
- `Model`将新的数据发送到`View`，用户得到反馈。

定义一个 `TodoModel` 类作为模型，它负责管理待办事项的数据（Todo 对象）。
`TodoView` 类作为视图，用于将待办事项列表渲染到控制台。
`TodoController`类作为控制器，协调模型和视图之间的交互，并处理用户的操作。

通过例子创建模型、视图和控制器的实例， 演示添加新任务、更新任务状态和更新视图的过程。

::: code-tabs#design-patterns-mvc
@tab TS
@[code ts](@code/design-patterns/MVC模式/MVCPattern.ts)

@tab JS
@[code js](@code/design-patterns/MVC模式/MVCPattern.js)

@tab C
@[code c](@code/design-patterns/MVC模式/MVCPattern.c)

@tab Java
@[code java](@code/design-patterns/MVC模式/MVCPattern.java)
:::
