---
title: MVVM模式
permalink: /server-end/design-patterns/mvvm-mode.html
---

# MVVM模式

`MVVM`全称`Model-View-ViewModel`是基于`MVC`和`MVP`体系结构模式的改进，`MVVM`就是`MVC`模式中的`View`
的状态和行为抽象化，将视图`UI`和业务逻辑分开，更清楚地将用户界面`UI`的开发与应用程序中业务逻辑和行为的开发区分开来，`MVP`
模式模式不属于一般定义的`23`种设计模式的范畴，而通常将其看作广义上的架构型设计模式。

## 基本介绍

`MVVM`模式简化了界面与业务的依赖，有助于将图形用户界面的开发与业务逻辑或数据模型的开发分离开来。在`MVVM`中的`ViewModel`
作为绑定器将视图层`UI`与数据层`Model`链接起来，在`Model`更新时，`ViewModel`通过绑定器将数据更新到`View`，在`View`
触发指令时，会通过`ViewModel`传递消息到`Model`，`ViewModel`像是一个黑盒，在开发过程中只需要关注于呈现`UI`
的视图层以及抽象模型的数据层`Model`，而不需要过多关注`ViewModel`是如何传递的数据以及消息。`MVVM`模式与`MVP`
模式行为基本一致，主要区别是其通常采用双向绑定`data-binding`，即将`View`和`Model`的同步逻辑自动化了，以前`Presenter`
负责的`View`和`Model`同步不再手动地进行操作，而是交给框架所提供的数据绑定功能进行负责，只需要告诉它`View`
显示的数据对应的是`Model`哪一部分即可。

```text
View <- ViewModel <-> Model
```

### 组成

#### Model

- 以面向对象来对对事物进行抽象的结果，是代表真实状态内容的领域模型。
- 也可以将`Model`称为数据层，其作为数据中心仅关注数据本身，不关注任何行为。

#### View

- `View`是用户在屏幕上看到的结构、布局和外观，即视图`UI`。
- 当`Model`进行更新的时候，`ViewModel`会通过数据绑定更新到`View`。

#### ViewModel

- `ViewModel`是暴露公共属性和命令的视图的抽象。
- `ViewModel`中的绑定器在视图和数据绑定器之间进行通信。
- 在`Model`更新时，`ViewModel`通过绑定器将数据更新到`View`，在`View`触发指令时，会通过`ViewModel`传递消息到`Model`。

### 优点

- 低耦合: 视图`View`可以独立于`Model`变化和修改，一个`ViewModel`可以绑定到不同的`View`上，当`View`变化的时候`Model`
  可以不变，当`Model`变化的时候`View`也可以不变。
- 可重用性: 可以把一些视图逻辑放在一个`ViewModel`里面，让很多`View`重用这段视图逻辑。
- 独立开发: 开发人员可以专注于业务逻辑和数据的开发`Model`，设计人员可以专注于页面设计。
- 可测试: 界面素来是比较难于测试的，测试行为可以通过`ViewModel`来进行。

### 不足

- 如果项目太大，数据绑定需要花费更多的内存。
- 数据绑定使得`Bug`较难被调试，当界面异常，可能是`View`的代码有问题，也可能是`Model`
  的代码有问题，数据绑定使得一个位置的`Bug`可能被快速传递到别的位置，要定位原始出问题的地方就变得不那么容易了。

## 代码实现

购物车把件数和单价存在模型里。视图模型负责接收输入、计算应付金额并通知视图。这里用一次回调演示更新方向，不依赖框架的响应式系统。

```js
function cartViewModel(cart, render) {
  return {
    setCount(count) {
      cart.count = count
      render(`合计 ${cart.count * cart.price} 元`)
    },
  }
}

const model = { count: 1, price: 12 }
const view = cartViewModel(model, text => console.log(text))
view.setCount(3) // 合计 36 元
```
