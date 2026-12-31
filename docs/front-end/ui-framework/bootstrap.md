---
title: Bootstrap框架
permalink: /front-end/ui-framework/bootstrap.html
---

# Bootstrap 框架

Bootstrap 是最早流行起来的 CSS 框架，栅格系统、组件和工具类都写好了，适合快速搭后台、运营页或者做原型。目前主流版本是 Bootstrap 5，已经不再依赖 jQuery。

## 引入方式

可以直接用 CDN，也可以配合构建工具安装：

::: code-tabs#package-manager

@tab pnpm

```bash
pnpm add bootstrap
```

@tab npm

```bash
npm install bootstrap
```

:::

在入口文件里导入 CSS，需要 JS 组件时再单独引入：

```js
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
```

## 栅格系统

栅格把一行分成 12 列，容器、行、列三层结构，断点从小到大依次是 `sm`（576px）、`md`（768px）、`lg`（992px）、`xl`（1200px）：

```html
<div class="container">
  <div class="row g-3">
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card">
        <div class="card-body">
          <h5 class="card-title">第一列</h5>
          <p class="card-text">移动端整行，平板两列，桌面三列。</p>
        </div>
      </div>
    </div>
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card">
        <div class="card-body">
          <h5 class="card-title">第二列</h5>
          <p class="card-text">用法同上。</p>
        </div>
      </div>
    </div>
    <div class="col-12 col-md-12 col-lg-4">
      <div class="card">
        <div class="card-body">
          <h5 class="card-title">第三列</h5>
          <p class="card-text">桌面占满四格。</p>
        </div>
      </div>
    </div>
  </div>
</div>
```

`g-3` 控制列间距，`col-md-6` 表示在 `md` 及以上断点占 6 列。

## 常用组件与工具类

按钮、表单、模态框、下拉菜单都提供了现成的 HTML 结构和类名，弹窗靠 `data-bs-*` 属性触发，不用自己写事件绑定：

```html
<button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#demoModal">
  打开弹窗
</button>

<div class="modal fade" id="demoModal" tabindex="-1">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">提示</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
      </div>
      <div class="modal-body">
        弹窗内容
      </div>
    </div>
  </div>
</div>
```

工具类命名很直观：`mt-3` 上边距、`d-flex` 弹性布局、`text-center` 居中、`mx-auto` 水平居中，日常写页面时能省掉大量自定义样式。

## 自定义主题

默认样式千篇一律时，用 SCSS 覆盖变量再重新编译，只改变量不改组件源码：

```scss
// 自定义主色和圆角
$primary: #b45309;
$border-radius: 0.5rem;

@import 'bootstrap/scss/bootstrap';
```

## 小结

- 栅格是 12 列 + 断点组合，`container`、`row`、`col-*` 三层不能省
- 组件用类名和数据属性驱动，先翻官方文档看现成结构
- 想改主题走 SCSS 变量覆盖，不要直接改 `bootstrap.css`
- 现代项目如果只需要少量样式，工具类优先考虑 UnoCSS、Tailwind CSS
