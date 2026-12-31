---
title: CSS开发规范
permalink: /front-end/base-begin/css/develop-spec.html
---

# CSS 开发规范

规范的目的不是卡格式，而是让同一份样式过半年还能看懂、敢改。下面这些约定在中小型项目里够用，团队已有的规范优先按团队来。

## 命名

- 类名统一小写，多个单词用短横线连接：`.user-card`、`.nav-item`
- 语义化命名，按「这个元素是什么」而不是「它长什么样」：用 `.notice`，不用 `.red-text`
- 不推荐用标签选择器和 ID 写业务样式：`div { ... }`、`#header { ... }` 影响范围太大
- 类名遵循 BEM 可读性好一些，至少做到块内唯一：

```css
/* BEM：块、块__元素、块--状态 */
.card { /* 块 */ }
.card__title { /* 元素 */ }
.card--active { /* 状态 */ }
```

## 属性书写顺序

同一规则内按「定位 → 盒模型 → 排版 → 视觉 → 动效」排列，读起来有固定节奏：

```css
.dialog {
  /* 1. 定位与层级 */
  position: fixed;
  inset: 0;
  z-index: 100;

  /* 2. 盒模型 */
  display: flex;
  width: 480px;
  padding: 24px;
  margin: auto;

  /* 3. 排版 */
  font-size: 14px;
  line-height: 1.6;
  color: #1f2937;

  /* 4. 视觉 */
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 8px 24px rgb(0 0 0 / 12%);

  /* 5. 动效 */
  transition: opacity 0.2s ease;
}
```

## 变量与重置

颜色、圆角、间距这类会反复出现的值抽成 CSS 变量，换主题时只改一处。重置样式保持精简，不需要引入完整的 reset 库：

```css
:root {
  --color-text: #1f2937;
  --color-primary: #b45309;
  --radius-md: 8px;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  color: var(--color-text);
  font-family: system-ui, -apple-system, sans-serif;
}
```

## 几条经验

- 尽量少用 `!important`，出现时先想清楚是不是选择器权重没控制好
- 层级 `z-index` 集中规划，弹窗、下拉、提示各留一档，避免比大小
- 动画优先用 `transform` 和 `opacity`，它们不会触发重排，性能开销小
- 用预处理器时嵌套不超过三层，过深的 `&` 嵌套会让产物选择器难以覆盖
- 移动端优先写基础样式，再用 `min-width` 的媒体查询逐步增强

## 小结

好规范的核心是可读、可维护：命名有意义、顺序稳定、变量统一、少用权宜写法。做到这几点，样式文件就不会随着需求增加变成一团乱麻。
