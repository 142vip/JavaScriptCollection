---
title: Layer UI
permalink: /front-end/ui-framework/layer-ui.html
---

# Layer UI

下面用 Layui 的 `layer` 模块演示提示框、确认框、加载层和内嵌页面。需要自定义标题、尺寸或按钮时，用 `layer.open()`。

## 引入方式

直接用 CDN 或者下载后本地引入：

```html
<link rel="stylesheet" href="https://unpkg.com/layui@2.9.16/dist/css/layui.css">
<script src="https://unpkg.com/layui@2.9.16/dist/layui.js"></script>
```

加载脚本后，在 `layui.use` 的回调中取得 `layer`：

```js
layui.use(['layer'], () => {
  const { layer } = layui
  layer.msg('加载完成')
})
```

## 常用弹层

提示框、确认框、带按钮的弹窗是最常用的三种形态：

```js
// 普通提示，1.5 秒后自动关闭
layer.msg('保存成功')

// 确认框，两个回调分别对应「确定」和「取消」
layer.confirm('确定要删除这条记录吗？', { icon: 3, title: '提示' }, (index) => {
  layer.close(index)
  console.log('已确认')
})

// 带内容的弹窗，尺寸用 area 控制
layer.open({
  type: 1,
  title: '详情',
  area: ['480px', '320px'],
  content: '<div style="padding:16px">弹窗内容</div>',
})
```

`type` 决定内容类型：`0` 是 HTML 字符串，`1` 是页面已有元素，`2` 是 iframe，`3` 是加载层，`4` 是 tips。

## 加载层与 iframe 层

```js
const loadingIndex = layer.load(1, { shade: 0.3 })

setTimeout(() => {
  layer.close(loadingIndex)
  layer.open({
    type: 2,
    title: '选择用户',
    area: ['720px', '480px'],
    content: '/user/select.html',
  })
}, 1500)
```

iframe 层通过 `layer.getChildFrame()` 获取子页面元素，提交数据后可以用 `layer.getFrameIndex()` 拿到索引关闭当前层。

## 注意事项

- Layer 依赖 jQuery 吗？不依赖，单独引入即可
- 新版 Layui 的加载顺序变了，务必先引 CSS 再引 JS
- 弹层在移动端默认按窗口宽度自适应，需要固定宽度时用 `area: 'auto'` 配合内容宽度
- 老项目里的 `layer.confirm` 回调风格和 Promise 混用时要小心，`layer.close` 必须显式调用

## 小结

- Layer 专注弹层，配置项多但结构统一，查官网配置表最快
- `type` 决定弹层内容形式，`area`、`shade`、`btn` 是高频配置
- 页面内弹层用 `type: 1` 指定已有元素，跨页面选择器、详情用 `type: 2` 的 iframe
- 现代 Vue/React 项目更常用组件库的模态框，Layer 适合传统多页应用

> 官方文档：<https://layui.dev/docs/2/layer/>
