---
title: CSS样式
permalink: /front-end/front-framework/jquery/css-style.html
---

# CSS样式

## 用类名表示状态，用 CSS 决定外观

库存同步会多次返回同一个数量。若每次收到「库存为零」就把灰色样式切换一次，第二次通知反而会把售罄商品点亮。更稳妥的写法是把**目标状态**传给 [`.toggleClass()`](https://api.jquery.com/toggleClass/)。

```html
<p id="stock" role="status"></p>
```

```css
#stock.is-empty {
  color: #a12424;
  font-weight: bold;
}
```

页面加载 jQuery 后执行：

```js
const $stock = $('#stock')

function renderStock(count) {
  const empty = count === 0
  $stock.toggleClass('is-empty', empty)
  $stock.text(empty ? '已售罄' : `剩余 ${count} 件`)
}

renderStock(0)
renderStock(0)
console.log($stock.hasClass('is-empty')) // true
renderStock(3)
```

最后一行会移除 `is-empty`，文字恢复为「剩余 3 件」。即使用户分辨不出颜色，也能读出库存状态。

## 排查样式没有恢复

[`.css('color')`](https://api.jquery.com/css/) 读取首个匹配元素的计算样式，浏览器可能返回 `rgb(...)` 而非样式表里的十六进制写法。如果之前用 `$stock.css('color', 'red')` 写过行内样式，移除类名不会清掉它。用 `$stock.css('color', '')` 清除该行内声明，再检查样式表中实际生效的规则。
