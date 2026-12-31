---
title: Element UI
permalink: /front-end/ui-framework/element.html
---

# Element UI

Element UI 是饿了么团队开源的 Vue 2 组件库，在国内后台项目里使用面很广。Vue 3 项目对应的是 Element Plus，API 和风格基本延续。以下示例以 Element Plus 为主，Vue 2 项目写法差异很小。

## 安装与引入

::: code-tabs#package-manager

@tab pnpm

```bash
pnpm add element-plus
```

@tab npm

```bash
npm install element-plus
```

:::

```js
import ElementPlus from 'element-plus'
import { createApp } from 'vue'
import App from './App.vue'
import 'element-plus/dist/index.css'

createApp(App).use(ElementPlus).mount('#app')
```

## 表格与分页

```vue
<script setup>
import { ref } from 'vue'

const tableData = ref([
  { date: '2026-12-01', name: '张三', address: '北京' },
  { date: '2026-12-02', name: '李四', address: '上海' },
])
</script>

<template>
  <el-table :data="tableData" stripe style="width: 100%">
    <el-table-column prop="date" label="日期" width="120" />
    <el-table-column prop="name" label="姓名" width="120" />
    <el-table-column prop="address" label="地址" />
  </el-table>
  <el-pagination
    layout="total, prev, pager, next"
    :total="tableData.length"
    :page-size="10"
  />
</template>
```

## 表单校验

`el-form` 的校验规则写在 `rules` 里，`prop` 对应字段名，`validate` 返回 Promise，校验通过才会提交：

```vue
<script setup>
import { reactive, ref } from 'vue'

const formRef = ref()
const form = reactive({ name: '', phone: '' })

const rules = {
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确', trigger: 'blur' },
  ],
}

async function submitForm() {
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) {
    return
  }
  console.log('提交：', form)
}
</script>

<template>
  <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
    <el-form-item label="姓名" prop="name">
      <el-input v-model="form.name" />
    </el-form-item>
    <el-form-item label="手机号" prop="phone">
      <el-input v-model="form.phone" />
    </el-form-item>
    <el-button type="primary" @click="submitForm">
      提交
    </el-button>
  </el-form>
</template>
```

## 弹窗与消息提示

```vue
<script setup>
import { ElMessage, ElMessageBox } from 'element-plus'

async function confirmDelete() {
  try {
    await ElMessageBox.confirm('删除后无法恢复，是否继续？', '提示', {
      type: 'warning',
    })
    ElMessage.success('删除成功')
  }
  catch {
    ElMessage.info('已取消')
  }
}
</script>
```

## Icon 与按需引入

Element Plus 把图标拆成了单独的 `@element-plus/icons-vue` 包，按需注册后再用 `<el-icon>` 包裹。项目里建议用 `unplugin-vue-components` 的 `ElementPlusResolver` 自动按需导入，打包体积会小很多。

## 小结

- Element Plus 对应 Vue 3，Element UI 对应 Vue 2，不要混用
- 表格用 `prop` 绑定字段，复杂内容用插槽自定义列
- 表单校验通过 `rules` 和 `prop` 配合，`validate` 的异常要处理
- 全局样式想统一换主题色，覆盖 `--el-color-primary` 变量即可

> 官方文档：<https://element-plus.org/zh-CN/>
