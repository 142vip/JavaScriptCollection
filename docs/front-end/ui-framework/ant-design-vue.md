---
title: Ant Design Vue
permalink: /front-end/ui-framework/ant-design-vue.html
---

# Ant Design Vue

Ant Design Vue 是 Ant Design 设计体系的 Vue 实现，组件数量多、风格统一，中后台管理系统用得最多。目前主流是 4.x 版本，基于 Vue 3，支持按需引入。

## 安装与引入

::: code-tabs#package-manager

@tab pnpm

```bash
pnpm add ant-design-vue
```

@tab npm

```bash
npm install ant-design-vue
```

:::

在 Vue 项目入口注册，或者用 `unplugin-vue-components` 做按需自动导入：

```js
import Antd from 'ant-design-vue'
import { createApp } from 'vue'
import App from './App.vue'
import 'ant-design-vue/dist/reset.css'

createApp(App).use(Antd).mount('#app')
```

## 表格与分页

表格是后台项目里最常用的组件，`columns` 定义列，`dataSource` 传数据，加 `rowKey` 避免选中状态错乱：

```vue
<script setup>
import { ref } from 'vue'

const columns = [
  { title: '编号', dataIndex: 'id', width: 80 },
  { title: '名称', dataIndex: 'name' },
  { title: '状态', dataIndex: 'status' },
]

const dataSource = ref([
  { id: 1, name: '任务一', status: '进行中' },
  { id: 2, name: '任务二', status: '已完成' },
])

const pagination = {
  pageSize: 10,
  showSizeChanger: true,
  showTotal: total => `共 ${total} 条`,
}
</script>

<template>
  <a-table
    :columns="columns"
    :data-source="dataSource"
    :pagination="pagination"
    row-key="id"
  />
</template>
```

## 表单校验

表单用 `model` 绑定数据、`rules` 定义校验规则，提交前调用 `validate()` 统一触发：

```vue
<script setup>
import { reactive, ref } from 'vue'

const formRef = ref()
const formState = reactive({ username: '', email: '' })

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '邮箱格式不正确', trigger: 'blur' },
  ],
}

async function handleSubmit() {
  await formRef.value.validate()
  console.log('提交：', formState)
}
</script>

<template>
  <a-form ref="formRef" :model="formState" :rules="rules" @finish="handleSubmit">
    <a-form-item label="用户名" name="username">
      <a-input v-model:value="formState.username" />
    </a-form-item>
    <a-form-item label="邮箱" name="email">
      <a-input v-model:value="formState.email" />
    </a-form-item>
    <a-button type="primary" html-type="submit">
      提交
    </a-button>
  </a-form>
</template>
```

## 弹窗与消息

`Modal.confirm`、`message.success` 这类挂载到全局的方法，在脚手架里渲染时会提示需要配合 `App` 组件使用，否则主题上下文可能丢失：

```vue
<script setup>
import { App } from 'ant-design-vue'

const { message, modal } = App.useApp()

function handleDelete() {
  modal.confirm({
    title: '确认删除吗？',
    content: '删除后无法恢复',
    onOk: () => message.success('已删除'),
  })
}
</script>

<template>
  <a-button danger @click="handleDelete">
    删除
  </a-button>
</template>
```

## 小结

- 安装后引入 `reset.css`，样式重置和组件一起生效
- 表格记得 `row-key`，分页、筛选、排序通过配置项控制
- 表单校验集中在 `rules`，提交逻辑放在 `@finish`
- 全局提示、弹窗在 Vue 3 项目里用 `App.useApp()` 拿实例，保证主题一致

> 官方文档：<https://antdv.com/components/overview-cn>
