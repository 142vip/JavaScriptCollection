---
title: Vue框架
permalink: /front-end/front-framework/vue.html
---

# Vue 框架

Vue 是一个渐进式框架：可以只在一个页面的局部使用它，也可以配合路由、状态管理和构建工具做完整的单页应用。目前新项目建议直接用 Vue 3 的组合式 API（`<script setup>`）。

## 起步

用 Vite 创建项目最省事：

::: code-tabs#package-manager

@tab pnpm

```bash
pnpm create vue@latest vue-demo
cd vue-demo
pnpm install
pnpm run dev
```

@tab npm

```bash
npm create vue@latest vue-demo
cd vue-demo
npm install
npm run dev
```

:::

生成的目录里，`src/main.js` 负责挂载应用，`src/App.vue` 是根组件，`.vue` 文件把模板、逻辑和样式放在同一个文件里。

## 模板语法

插值用双大括号，指令以 `v-` 开头。几个高频指令记住就能写大部分页面：

```vue
<script setup>
const title = '待办清单'
const items = [
  { id: 1, text: '复习响应式', done: false },
  { id: 2, text: '写一个小项目', done: true },
]
</script>

<template>
  <h2>{{ title }}</h2>
  <ul>
    <li v-for="item in items" :key="item.id">
      <input v-model="item.done" type="checkbox">
      <span :class="{ finished: item.done }">{{ item.text }}</span>
    </li>
  </ul>
  <p v-if="items.length === 0">
    暂无数据
  </p>
  <p v-else>
    共 {{ items.length }} 条
  </p>
</template>

<style scoped>
.finished {
  color: #999;
  text-decoration: line-through;
}
</style>
```

- `v-bind` 或简写 `:`，绑定属性
- `v-on` 或简写 `@`，绑定事件
- `v-model`，双向绑定表单
- `v-show` 与 `v-if` 的区别是前者切换 `display`，后者真正销毁重建

## 响应式数据

`ref` 用来定义基本类型，访问时要加 `.value`，模板里会自动解包；`reactive` 适合对象和数组；`computed` 派生数据，`watch` 监听变化执行副作用：

```vue
<script setup>
import { computed, reactive, ref, watch } from 'vue'

const keyword = ref('')
const list = reactive([
  { id: 1, name: 'JavaScript' },
  { id: 2, name: 'Vue' },
  { id: 3, name: 'Node.js' },
])

const filtered = computed(() =>
  list.filter(item => item.name.toLowerCase().includes(keyword.value.toLowerCase())),
)

watch(keyword, (value) => {
  console.log('关键词变化：', value)
})
</script>
```

解构 `reactive` 对象会丢失响应性，需要解构时用 `toRefs()`。

## 组件通信

父传子用 `props`，子传父用 `emit`，跨层级用 `provide / inject`：

```vue
<!-- Child.vue -->
<script setup>
const props = defineProps({
  count: { type: Number, default: 0 },
})
const emit = defineEmits(['update:count'])

function add() {
  emit('update:count', props.count + 1)
}
</script>

<template>
  <button @click="add">
    当前 {{ count }}
  </button>
</template>
```

父组件通过 `v-model:count="total"` 使用，`emit('update:count', ...)` 会自动更新父组件的 `total`。

## 生命周期与请求

`onMounted` 在组件挂载后执行，适合发请求、初始化第三方库；`onUnmounted` 用来清理定时器和事件监听：

```vue
<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const users = ref([])
let timer = null

onMounted(async () => {
  const res = await fetch('/api/users')
  users.value = await res.json()
  timer = setInterval(() => console.log(users.value.length), 5000)
})

onUnmounted(() => {
  clearInterval(timer)
})
</script>
```

## 小结

Vue 的上手成本主要在模板指令和响应式规则上。记住三点：`ref` 在脚本里用 `.value`、`reactive` 不要直接解构、副作用放生命周期里并记得清理。路由看 Vue Router，状态管理看 Pinia，两者官方文档写得很清楚。

> 官方文档：<https://cn.vuejs.org/>
