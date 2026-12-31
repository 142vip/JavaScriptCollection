---
title: React基础
permalink: /front-end/front-framework/react.html
---

# React 基础

React 的核心只有一件事：用函数描述界面，数据变了重新执行函数，由 React 负责把变化同步到页面。这篇记录组件、Props、State、副作用和常用 Hook 的写法，适合有一点 JavaScript 基础后上手。

## 一个最小组件

React 19 之后不再需要手动包一层 `ReactDOM.render`，入口文件用 `createRoot` 挂载即可：

```jsx
import { createRoot } from 'react-dom/client'

function Welcome({ name }) {
  return (
    <h1>
      你好，
      {name}
    </h1>
  )
}

createRoot(document.getElementById('root')).render(<Welcome name="储凡" />)
```

组件名必须大写，JSX 里用 `{}` 插入表达式，条件渲染直接写三元或短路就行。

## Props 与 State

Props 是父组件传进来的只读数据，State 是组件自己维护的、能触发重新渲染的数据：

```jsx
import { useState } from 'react'

function Counter({ step = 1 }) {
  const [count, setCount] = useState(0)

  return (
    <div>
      <p>
        当前计数：
        {count}
      </p>
      <button onClick={() => setCount(count + step)}>
        加
        {' '}
        {step}
      </button>
    </div>
  )
}
```

状态更新是异步的，连续调用 `setCount(count + 1)` 只会生效一次，需要基于旧值计算时改成函数式更新 `setCount(prev => prev + 1)`。

## 列表与 Key

渲染列表时 `key` 要稳定，用数组索引在增删排序时容易错位，导致输入框内容跟着串：

```jsx
function TodoList({ todos }) {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>{todo.title}</li>
      ))}
    </ul>
  )
}
```

## Effect 与数据请求

`useEffect` 用来处理渲染之外的副作用，比如请求接口、订阅事件、操作 DOM。依赖数组决定什么时候重新执行，返回的函数负责清理：

```jsx
import { useEffect, useState } from 'react'

function UserProfile({ userId }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    fetch(`/api/users/${userId}`, { signal: controller.signal })
      .then(res => res.json())
      .then(setUser)
      .catch((error) => {
        if (error.name !== 'AbortError') {
          console.error(error)
        }
      })

    return () => controller.abort()
  }, [userId])

  if (!user) {
    return <p>加载中...</p>
  }
  return <p>{user.name}</p>
}
```

组件卸载或 `userId` 变化时调用 `abort()` 取消旧请求，避免过期数据覆盖新数据。

## 常用 Hook 速览

- `useMemo`：缓存计算结果，依赖不变时不重复计算
- `useCallback`：缓存函数引用，传给子组件时避免无意义的重新渲染
- `useRef`：存不需要触发渲染的值，或者获取 DOM 节点
- `useContext`：跨层级读取上下文，配合 `createContext` 使用

```jsx
import { useRef } from 'react'

function SearchBox({ onSearch }) {
  const inputRef = useRef(null)

  function handleSearch() {
    const keyword = inputRef.current.value.trim()
    if (keyword) {
      onSearch(keyword)
    }
  }

  return (
    <div>
      <input ref={inputRef} placeholder="输入关键词" />
      <button onClick={handleSearch}>搜索</button>
    </div>
  )
}
```

## 小结

React 的心智负担主要在「重新渲染」这四个字上：State 改了整个函数会重跑，所以不要把副作用直接写在渲染体里；Props 和数据流尽量从上往下传，跨层级共享再考虑 Context 或状态库。写项目时先用 Vite 起一个 React 模板，把组件、状态、请求这三件事跑通，再去看路由和状态管理。

> 官方文档：<https://react.dev/>
