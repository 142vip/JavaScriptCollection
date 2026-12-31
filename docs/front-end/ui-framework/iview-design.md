---
title: View UI
permalink: /front-end/ui-framework/iview-design.html
---

# View UI（原 iView）

iView 是较早的 Vue 2 组件库，后来更名为 View UI（View Design），Vue 3 对应的新版本叫 View UI Plus。风格偏圆润简洁，表单和表格组件比较顺手。

## 安装与引入

Vue 3 项目安装 `view-ui-plus`：

::: code-tabs#package-manager

@tab pnpm

```bash
pnpm add view-ui-plus
```

@tab npm

```bash
npm install view-ui-plus
```

:::

```js
import ViewUIPlus from 'view-ui-plus'
import { createApp } from 'vue'
import App from './App.vue'
import 'view-ui-plus/dist/styles/viewuiplus.css'

createApp(App).use(ViewUIPlus).mount('#app')
```

## 表格

表格组件的列用 `columns` 配置，表头加排序、筛选都是加几个属性的事：

```vue
<script setup>
import { ref } from 'vue'

const columns = [
  { title: '姓名', key: 'name' },
  { title: '年龄', key: 'age', sortable: true },
  { title: '地址', key: 'address' },
]

const data = ref([
  { name: '张三', age: 22, address: '北京' },
  { name: '李四', age: 30, address: '上海' },
])
</script>

<template>
  <Table :columns="columns" :data="data" />
</template>
```

## 表单校验

```vue
<script setup>
import { reactive, ref } from 'vue'

const formRef = ref()
const form = reactive({ title: '', desc: '' })

const ruleInline = {
  title: [
    { required: true, message: '请输入标题', trigger: 'blur' },
  ],
  desc: [
    { type: 'string', min: 5, message: '描述至少 5 个字', trigger: 'blur' },
  ],
}

function handleSubmit() {
  formRef.value.validate((valid) => {
    if (valid) {
      console.log('提交：', form)
    }
  })
}
</script>

<template>
  <Form ref="formRef" :model="form" :rules="ruleInline">
    <FormItem label="标题" prop="title">
      <Input v-model="form.title" />
    </FormItem>
    <FormItem label="描述" prop="desc">
      <Input v-model="form.desc" type="textarea" />
    </FormItem>
    <Button type="primary" @click="handleSubmit">
      提交
    </Button>
  </Form>
</template>
```

## 与路由、权限相关的使用

View UI 的 `Menu` 组件常和路由配合做侧边栏，用 `active-name` 绑定当前路由，点击时用 `@on-select` 跳转。如果项目用了 TypeScript，View UI Plus 的类型定义对模板提示帮助不大，组件属性建议以文档为准。

## 小结

- Vue 2 项目装 `view-design`，Vue 3 项目装 `view-ui-plus`，样式文件路径不同
- 表格列配置用 `columns`，复杂列用插槽
- 表单校验的 `validate` 是回调式，注意处理失败分支
- 组件库已多年迭代，新项目可以对比 Ant Design Vue、Element Plus 后再选

> 官方文档：<https://www.iviewui.com/>
