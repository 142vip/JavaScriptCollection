---
title: CSS相关
permalink: /front-end/base-begin/css.html
---

# CSS

CSS 负责页面的表现和布局。用好它的关键不是说清所有属性，而是理解三件事：选择器怎么选中元素、盒模型怎么算尺寸、布局方式怎么安排元素位置。

## 选择器

常见选择器按权重从低到高排列：

| 选择器 | 写法 | 权重 |
| --- | --- | --- |
| 元素 | `p`、`div` | 0,0,1 |
| 类 | `.card` | 0,1,0 |
| 属性 | `input[type="text"]` | 0,1,0 |
| 伪类 | `a:hover`、`li:nth-child(2)` | 0,1,0 |
| ID | `#app` | 1,0,0 |

等权重的规则后写的覆盖先写的；带 `!important` 的声明优先级最高，但会破坏层叠逻辑，能用特异性解决就不要用它。

## 盒模型

每个元素都可以看成一个盒子，从内到外是内容（content）、内边距（padding）、边框（border）、外边距（margin）。默认的 `content-box` 下，设置的 `width` 只包含内容区域：

```css
.box {
  box-sizing: border-box; /* width 包含 padding 和 border，布局时更直观 */
  width: 200px;
  padding: 16px;
  border: 1px solid #e5e7eb;
}
```

现在项目里通常会在全局重置中统一写成 `border-box`，计算尺寸时省心很多。

## 布局方式

- 普通流：块级元素独占一行，行内元素从左到右排列
- 浮动 `float`：早期三栏布局常用，现在只用来做文字环绕等局部效果
- 弹性布局 `flex`：一维排列，导航栏、工具栏、居中场景首选
- 网格布局 `grid`：二维排列，卡片列表、整体页面框架更合适

具体用法见[页面布局](/front-end/base-begin/css/layout.html)和[移动端适配](/front-end/base-begin/css/mobile-adapt.html)。

## 常用资料

- [CSS 开发规范](/front-end/base-begin/css/develop-spec.html)
- [样式属性](/front-end/base-begin/css/style-attribute.html)
- [页面布局](/front-end/base-begin/css/layout.html)
- [移动端适配](/front-end/base-begin/css/mobile-adapt.html)
- MDN CSS 参考：<https://developer.mozilla.org/zh-CN/docs/Web/CSS>

## 小结

CSS 的难点不在属性数量，而在层叠和布局。写样式前先确定用 flex 还是 grid，再考虑间距和尺寸；遇到覆盖问题时优先检查选择器权重，而不是直接加 `!important`。
