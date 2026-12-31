---
title: Vant
permalink: /front-end/ui-framework/vant-ui.html
---

# Vant UI

Vant 是有赞开源的移动端组件库，同时支持 Vue 2 和 Vue 3（`vant` 3.x 对应 Vue 2，4.x 对应 Vue 3）。组件针对触屏交互做了优化，是移动端 H5 和微信小程序（配合 uni-app）里最常见的 UI 库。

## 安装与引入

::: code-tabs#package-manager

@tab pnpm

```bash
pnpm add vant
```

@tab npm

```bash
npm install vant
```

:::

现代构建工具建议用插件按需引入，需要 SSR 的项目再加 `@vant/nuxt` 或手动配置：

```js
import { Button, Cell, CellGroup, Field, Form } from 'vant'
import { createApp } from 'vue'
import App from './App.vue'
import 'vant/lib/index.css'

const app = createApp(App)
app.use(Button).use(Cell).use(CellGroup).use(Field).use(Form)
app.mount('#app')
```

## 列表与单元格

移动端设置页、详情页大量使用 `Cell` 和 `CellGroup`，比手写列表省事：

```vue
<script setup>
import { Cell, CellGroup } from 'vant'
</script>

<template>
  <CellGroup inset>
    <Cell title="我的订单" value="3 笔" is-link />
    <Cell title="收货地址" is-link />
    <Cell title="帮助中心" is-link />
  </CellGroup>
</template>
```

## 表单组件

`van-form` 内置校验，`field` 上写 `rules`，提交时触发 `submit`：

```vue
<script setup>
import { ref } from 'vue'

const phone = ref('')

const rules = [
  { required: true, message: '请填写手机号' },
  { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不对' },
]

function onSubmit() {
  console.log('提交手机号：', phone.value)
}
</script>

<template>
  <van-form @submit="onSubmit">
    <van-field
      v-model="phone"
      name="phone"
      label="手机号"
      placeholder="请输入手机号"
      :rules="rules"
    />
    <div style="margin: 16px;">
      <van-button round block type="primary" native-type="submit">
        提交
      </van-button>
    </div>
  </van-form>
</template>
```

## 弹层与反馈

`showToast`、`showDialog`、`showConfirmDialog` 这类函数式调用需要先把对应样式引进来，在按需引入的项目里容易漏掉导致弹窗没样式，记住检查 `style` 导入；`showConfirmDialog` 返回 Promise，取消时要 `catch`：

```js
import { showConfirmDialog, showToast } from 'vant'

async function handleLogout() {
  try {
    await showConfirmDialog({ title: '退出登录', message: '确定要退出当前账号吗？' })
    showToast('已退出')
  }
  catch {
    // 用户点了取消
  }
}

handleLogout()
```

## 小结

- 移动端优先选 Vant，组件手势和尺寸都按触屏场景设计
- 按需引入时函数式组件（Toast、Dialog）的样式要单独引入
- `van-form` 的校验规则和表单字段用 `name` 关联，不要漏写
- 需要适配小程序时选 uni-app 生态对应的 Vant 版本

> 官方文档：<https://vant-ui.github.io/vant/>
