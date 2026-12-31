---
title: Widget模式
permalink: /server-end/design-patterns/widget-mode.html
---

# Widget模式

`Widget`模式是指借用`Web Widget`思想将页面分解成组件，针对部件开发，最终组合成完整的页面，`Web Widget`
指的是一块可以在任意页面中执行的代码块，`Widget`模式不属于一般定义的`23`种设计模式的范畴，而通常将其看作广义上的架构型设计模式。

## 基本介绍

模块化开发使页面的功能细化，逐一实现每个功能模块来完成系统需求，这是一种很好的编程实践，在简单模板模式实现的模板引擎的帮助下可以非常方便的完成这个实例，这将更适合多人团队开发，降低相互之间因为功能或者视图创建的耦合影响概率，组件的多样化也能够组建更加丰富的页面，同样也会让组件的复用率提高。

## 代码实现

分页控件只在自己的容器上写入内容。示例用普通对象代替 DOM 元素，传入真实元素时同样可以更新文本。

```js
class Pager {
  constructor(host, page = 1) {
    this.host = host
    this.page = page
    this.render()
  }

  next() {
    this.page++
    this.render()
  }

  render() {
    this.host.textContent = `第 ${this.page} 页`
  }
}

const host = { textContent: '' }
const pager = new Pager(host)
pager.next()
console.log(host.textContent) // 第 2 页
```
