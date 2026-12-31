---
title: Vue
permalink: /front-end/ui-framework/vue.html
---

# Vue.js

## 封装一个可清空的搜索框

列表页和弹窗都要用搜索框。两个页面的查询方式不同，但清空、聚焦和键盘操作应该一致。可以先用 Vue 封装一个原生控件，把关键词留给父组件管理，让搜索框只负责编辑。以下两个文件放在同一目录，使用 Vue 3.4 及以上版本。

::: code-tabs

@tab SearchField.vue

```vue
<script setup lang="ts">
import { ref } from 'vue'

defineOptions({ inheritAttrs: false })
const keyword = defineModel<string>({ required: true })
const input = ref<HTMLInputElement | null>(null)

function clear() {
  keyword.value = ''
  input.value?.focus()
}
</script>

<template>
  <div class="search-field">
    <input ref="input" v-bind="$attrs" v-model="keyword" type="search">
    <button v-if="keyword" type="button" @click="clear">
      清空
    </button>
  </div>
</template>
```

@tab App.vue

```vue
<script setup lang="ts">
import { ref } from 'vue'
import SearchField from './SearchField.vue'

const keyword = ref('')
const submitted = ref('')
</script>

<template>
  <form @submit.prevent="submitted = keyword.trim()">
    <label for="book-search">书名</label>
    <SearchField id="book-search" v-model="keyword" placeholder="输入书名" />
    <button type="submit">
      查询
    </button>
  </form>
  <p>上次查询：{{ submitted || '全部' }}</p>
</template>
```

:::

### 三步检查组件边界

1. 点击「书名」，光标应该进入输入框。在元素面板里检查 `id="book-search"`，它要落在 `input` 上，而不是外层 `div`。这是关闭自动继承并显式绑定 [`$attrs`](https://cn.vuejs.org/guide/components/attrs.html) 的原因。
2. 输入「算法」后按回车，页面显示「上次查询：算法」。子组件通过 [`defineModel`](https://cn.vuejs.org/guide/components/v-model.html) 读写父组件的 `keyword`，没有再维护一份副本；父组件只在提交时更新 `submitted`。
3. 点击「清空」，光标回到输入框，已提交的条件仍是「算法」。清空按钮显式指定 `type="button"`，不会误提交表单。再次查询才会显示「全部」。

如果同一页放两个搜索框，为它们分配不同的 `id`，并分别关联 [可见的标签](https://vuejs.org/guide/best-practices/accessibility.html)。将来替换为组件库输入框时，也可以按这三步验收，特别要检查库是否把 `id` 传给了真正可聚焦的控件。
