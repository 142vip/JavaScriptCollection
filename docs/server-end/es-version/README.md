---
title: ECMAScript
permalink: /server-end/es-version/
---

# ECMAScript

`JavaScript` 由 `Brendan Eich` 于 1995 年发明，1997 年成为 ECMA 标准。`ECMAScript` 是 `JavaScript` 的正式规范名称，由 ECMA 国际技术委员会 TC39 维护。

- 2015 年之前按版本号发布：ES1（1997）、ES2（1998）、ES3（1999）、ES5（2009），ES4 被废弃
- 2015 年发布 ES6（ECMAScript 2015），是一次大规模修订
- **自 2016 年起，TC39 改为每年 6 月发布一版，按年份命名**，当前最新版本为 ECMAScript 2026（第 17 版）

![ECMAScript版本命名](images/es-history.png)

## 版本一览

| 版本 | 规范名称 | 发布年份 | 核心特性 |
| --- | --- | --- | --- |
| [ES5](#ecmascript-2009-es5) | ECMAScript 2009 | 2009 | 严格模式、原生 JSON、数组遍历方法、Object 扩展 |
| [ES6](#ecmascript-2015-es6) | ECMAScript 2015 | 2015 | `let` / `const`、箭头函数、`class`、`Promise`、模块化 |
| [ES7](#ecmascript-2016-es7) | ECMAScript 2016 | 2016 | `Array.prototype.includes`、幂运算符 `**` |
| [ES8](#ecmascript-2017-es8) | ECMAScript 2017 | 2017 | `async` / `await`、`Object.values` / `entries`、字符串填充 |
| [ES9](#ecmascript-2018-es9) | ECMAScript 2018 | 2018 | 异步迭代、对象展开 / 剩余属性、正则增强 |
| [ES10](#ecmascript-2019-es10) | ECMAScript 2019 | 2019 | `flat` / `flatMap`、`Object.fromEntries`、可选 `catch` |
| [ES11](#ecmascript-2020-es11) | ECMAScript 2020 | 2020 | `BigInt`、可选链 `?.`、空值合并 `??`、动态 `import()` |
| [ES12](#ecmascript-2021-es12) | ECMAScript 2021 | 2021 | `replaceAll`、`Promise.any`、逻辑赋值、数字分隔符 |
| [ES13](#ecmascript-2022-es13) | ECMAScript 2022 | 2022 | 顶层 `await`、类字段与私有成员、`Object.hasOwn` |
| [ES14](#ecmascript-2023-es14) | ECMAScript 2023 | 2023 | `findLast`、不修改原数组的数组方法、Hashbang |
| [ES15](#ecmascript-2024-es15) | ECMAScript 2024 | 2024 | `Object.groupBy`、`Promise.withResolvers`、正则 `v` 修饰符 |
| [ES16](#ecmascript-2025-es16) | ECMAScript 2025 | 2025 | Iterator Helpers、Set 集合运算、`Promise.try` |
| [ES17](#ecmascript-2026-es17) | ECMAScript 2026 | 2026 | `Array.fromAsync`、`Error.isError`、`Math.sumPrecise`、`Uint8Array` 编解码 |

## ECMAScript 2009 ES5

`ES5` 发布于 2009 年，对应 ECMA-262 第 5 版，是 `JavaScript` 历史上第一个正式标准化的大版本（此前主流环境长期停留在 ES3）。ES5 补齐了严格模式、对象操作、数组遍历、原生 `JSON` 等基础能力，也是 ES6 的重要基石。

### 严格模式

在脚本或函数顶部添加 `'use strict'` 开启严格模式，未声明变量直接赋值、函数参数重名、删除不可配置属性等行为会直接抛出错误。

```js
'use strict'

// 抛出 ReferenceError: PI is not defined
PI = 3.14
```

严格模式也可以只对单个函数生效：

```js
function run() {
  'use strict'
  console.log(this === undefined) // 直接调用时 this 为 undefined，而非全局对象
}

run()
```

### 原生 JSON

`JSON.parse()` 把 JSON 字符串解析为值，`JSON.stringify()` 把值序列化为字符串。

```js
const student = JSON.parse('{"name":"Tom","age":18}')
console.log(student.name) // Tom

const json = JSON.stringify({ name: 'Tom', age: 18 })
console.log(json) // {"name":"Tom","age":18}
```

`JSON.stringify(value, replacer, space)` 还支持第二个参数（过滤属性的函数或属性名数组）和第三个参数（缩进空格数或字符串）。

### 数组方法

ES5 增加了数组判定、遍历和归约等方法。`map`、`filter` 等方法的回调接收 `(item, index, array)`，`reduce` 和 `reduceRight` 的回调还要在最前面接收累加值。

- `Array.isArray(value)`：判断值是否为数组
- `forEach()`：遍历数组，无返回值
- `map()`：映射生成新数组
- `filter()`：过滤生成新数组
- `reduce()` / `reduceRight()`：从左到右 / 从右到左归约成一个值
- `every()` / `some()`：全部满足 / 至少一项满足
- `indexOf()` / `lastIndexOf()`：查找元素下标，未找到返回 `-1`

```js
const nums = [1, 2, 3, 4]

console.log(Array.isArray(nums)) // true
console.log(nums.map(n => n * 2)) // [2, 4, 6, 8]
console.log(nums.filter(n => n % 2 === 0)) // [2, 4]
console.log(nums.reduce((sum, n) => sum + n, 0)) // 10
console.log(nums.every(n => n > 0)) // true
console.log(nums.some(n => n > 3)) // true
console.log(nums.indexOf(3)) // 2
```

加法看不出遍历顺序，改用字符串拼接就能看清 `reduceRight` 从哪里开始：

@[code ts](@code/node/es6/es5-2009-reduceRight.ts)

### 对象方法

- `Object.keys()` / `Object.getOwnPropertyNames()`：获取对象自身的可枚举属性名 / 全部属性名
- `Object.create()`：以指定对象作为原型创建新对象
- `Object.defineProperty()` / `Object.defineProperties()`：精确配置属性描述符（`value`、`writable`、`enumerable`、`configurable`、`get`、`set`）
- `Object.getOwnPropertyDescriptor()`：读取属性描述符
- `Object.getPrototypeOf()`：读取对象的原型
- `Object.preventExtensions()` / `Object.seal()` / `Object.freeze()` 及对应的 `isExtensible()`、`isSealed()`、`isFrozen()`：阻止扩展、密封对象、冻结对象

```js
const person = Object.create({ say() { console.log('hi') } })
person.name = 'Tom'
console.log(Object.keys(person)) // ['name']
person.say() // hi

Object.defineProperty(person, 'age', {
  value: 18,
  writable: false,
  enumerable: true,
  configurable: false,
})
person.age = 20
console.log(person.age) // 18，不可写，赋值被忽略

const frozen = Object.freeze({ a: 1 })
console.log(Object.isFrozen(frozen)) // true
```

### 存取器 getter / setter

属性可以通过 `get`、`set` 定义访问器，读取和赋值时自动调用对应函数。

```js
const user = {
  firstName: 'Zhang',
  lastName: 'San',
  get fullName() {
    return `${this.firstName} ${this.lastName}`
  },
  set fullName(value) {
    const [firstName, lastName] = value.split(' ')
    this.firstName = firstName
    this.lastName = lastName
  },
}

console.log(user.fullName) // Zhang San
user.fullName = 'Li Si'
console.log(user.firstName, user.lastName) // Li Si
```

### 函数绑定 bind

`Function.prototype.bind()` 返回一个固定了 `this` 和部分参数的新函数。

```js
function greet(prefix) {
  console.log(`${prefix}, ${this.name}`)
}

const bound = greet.bind({ name: 'Tom' }, 'Hello')
bound() // Hello, Tom
```

### 字符串、日期与其他变化

- `String.prototype.trim()`：去掉字符串首尾空白
- `Date.now()`：返回当前时间戳（毫秒）
- `Date.prototype.toISOString()`：返回 ISO 8601 格式字符串
- `Date.prototype.toJSON()`：`JSON.stringify` 序列化 `Date` 时自动调用
- **尾随逗号**：对象和数组字面量末尾允许保留逗号，例如 `[1, 2, 3,]`
- **保留字作为属性名**：`obj.class`、`obj.default` 等写法变为合法

```js
console.log(`  es5  `.trim()) // 'es5'

const date = new Date(Date.UTC(2026, 0, 1))
console.log(date.toISOString()) // 2026-01-01T00:00:00.000Z
console.log(Date.now() > 0) // true
```

## ECMAScript 2015 ES6

`ES2015` 于 2015 年 6 月发布，是 `JavaScript` 历史上变化最大的一次修订，之后语言进入每年一版的发布节奏。日常说的"ES6"通常指这一版本，广义上也可指代 ES2015 及之后的版本集合。

### 主要特性

- 变量声明：`let`、`const`
- 箭头函数、默认参数、剩余参数、展开运算符
- 模板字符串、解构赋值
- 迭代器与 `for...of`、生成器 `function*`
- `Symbol`、`Map`、`Set`、`WeakMap`、`WeakSet`
- `Promise`、`Proxy`、`Reflect`
- `class` 类语法
- 模块化 `import` / `export`
- 字符串、数组、对象、`Number`、`Math` 的新增方法

### let 与 const

`let` 声明的变量具有块级作用域；`const` 声明的绑定不可重新赋值，但引用类型的内部属性仍可修改。两者都存在暂时性死区（TDZ），在声明前访问会抛出 `ReferenceError`。

```js
// 块级作用域
{
  let a = 1
  const b = 2
  console.log(a, b) // 1 2
}
// console.log(a) // ReferenceError: a is not defined

// 暂时性死区
// console.log(c) // ReferenceError: Cannot access 'c' before initialization
let c = 3

// const 绑定不可变，但对象内容可变
const user = { name: 'Tom' }
user.name = 'Jerry'
console.log(user.name) // Jerry
// user = {} // TypeError: Assignment to constant variable.
```

`var` 存在变量提升和函数作用域问题，ES6 之后的代码应优先使用 `let`、`const`。

### 箭头函数

箭头函数没有自己的 `this`、`arguments`，不能作为构造函数使用，`this` 继承自定义时所在的外层作用域。

```js
const add = (x, y) => x + y
console.log(add(1, 2)) // 3

const timer = {
  seconds: 0,
  start() {
    // 箭头函数中的 this 指向 timer
    setInterval(() => {
      this.seconds++
    }, 1000)
  },
}
```

### 模板字符串

使用反引号 `` ` `` 定义，支持换行与 `${}` 插值；模板前加标签函数可以自定义处理逻辑（标签模板）。

```js
const name = 'Tom'
const age = 18
console.log(`${name} is ${age} years old`) // Tom is 18 years old

const html = `
  <div class="user">
    <span>${name}</span>
  </div>
`
console.log(html)
```

### 解构赋值

数组按位置解构，对象按属性名解构，支持默认值与剩余项。

```js
const [first, second = 2, ...others] = [1, undefined, 3, 4]
console.log(first, second, others) // 1 2 [3, 4]

const { name, age = 18, ...rest } = { name: 'Tom', gender: 'male' }
console.log(name, age, rest) // Tom 18 { gender: 'male' }

// 函数参数直接解构
function print({ name, age }) {
  console.log(`${name}: ${age}`)
}
print({ name: 'Tom', age: 18 })
```

### 默认参数与剩余参数

```js
function greet(name = 'world') {
  return `hello, ${name}`
}
console.log(greet()) // hello, world

// 剩余参数必须位于参数列表末尾
function sum(...nums) {
  return nums.reduce((total, n) => total + n, 0)
}
console.log(sum(1, 2, 3)) // 6
```

### 展开运算符

展开运算符 `...` 把可迭代对象展开为独立元素，常用于数组拼接、取最大值和浅拷贝。

```js
const a = [1, 2]
const b = [3, 4]
console.log([...a, ...b]) // [1, 2, 3, 4]
console.log(Math.max(...a, ...b)) // 4

const obj = { name: 'Tom', age: 18 }
console.log({ ...obj, age: 20 }) // { name: 'Tom', age: 20 }
```

注意：对象展开是 ES2018 才标准化的特性，但 ES6 的数组展开已在大多数场景使用。

### 迭代器与 for...of

实现 `[Symbol.iterator]()` 方法的对象称为可迭代对象，`for...of` 依赖该协议逐个取值。

```js
const list = ['a', 'b', 'c']
for (const item of list) {
  console.log(item)
}

// 手动调用迭代器
const iterator = list[Symbol.iterator]()
console.log(iterator.next()) // { value: 'a', done: false }
```

### 生成器 Generator

`function*` 定义的生成器函数返回迭代器，通过 `yield` 暂停和输出值，`next()` 恢复执行。

```js
function* range(start, end) {
  for (let i = start; i <= end; i++) {
    yield i
  }
}

console.log([...range(1, 3)]) // [1, 2, 3]
```

### Symbol

`Symbol` 是原始类型，生成的每个值都唯一，常用作对象属性键或定义内置协议（如 `Symbol.iterator`）。

```js
const s1 = Symbol('id')
const s2 = Symbol('id')
console.log(s1 === s2) // false

const obj = { [s1]: 1 }
console.log(obj[s1]) // 1
console.log(Object.keys(obj)) // []，Symbol 属性不会被遍历到
```

### Map 与 Set

- `Map`：任意类型都可作为键的有序键值集合
- `Set`：成员唯一的有序集合
- `WeakMap` / `WeakSet`：键 / 成员只能是对象，且为弱引用，不会阻止垃圾回收

```js
const map = new Map()
map.set('name', 'Tom')
console.log(map.get('name')) // Tom
console.log(map.size) // 1

const set = new Set([1, 2, 2, 3])
console.log(set.size) // 3
console.log([...set]) // [1, 2, 3]
```

### Class 类

`class` 本质仍是基于原型的语法糖，支持构造函数、静态方法、继承与 `super`。

```js
class Animal {
  constructor(name) {
    this.name = name
  }

  speak() {
    console.log(`${this.name} makes a sound`)
  }

  static create(name) {
    return new Animal(name)
  }
}

class Dog extends Animal {
  speak() {
    super.speak()
    console.log(`${this.name} barks`)
  }
}

const dog = new Dog('Tom')
dog.speak() // Tom makes a sound / Tom barks
console.log(Animal.create('Jerry').name) // Jerry
```

### Promise

`Promise` 表示一个异步操作的最终结果，三种状态为 `pending`、`fulfilled`、`rejected`，不可逆。

```js
function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

delay(100)
  .then(() => console.log('done'))
  .catch(error => console.error(error))
  .finally(() => console.log('finished'))
```

### 模块化

每个模块独立作用域，通过 `export` 导出、`import` 导入，支持默认导出与命名导出。

```js
// export.js
export default { name: 'Tom' }
export const age = 18
```

```js
// import.js
import user, { age } from './export.js'

console.log(user.name, age) // Tom 18
```

### 新增集合与字符串方法

- `Array.from()`：把类数组、可迭代对象转为数组
- `Array.of()`：用参数创建数组
- `Array.prototype.find()` / `findIndex()`：按条件查找元素 / 下标
- `Array.prototype.fill()` / `copyWithin()`：填充 / 内部复制
- `Array.prototype.entries()` / `keys()` / `values()`：返回迭代器
- `String.prototype.includes()` / `startsWith()` / `endsWith()`：判断是否包含、以某串开头 / 结尾
- `String.prototype.repeat()`：重复字符串
- `String.prototype.codePointAt()`：获取码点，可正确处理代理对

```js
console.log(Array.from('abc')) // ['a', 'b', 'c']
console.log(Array.of(1, 2, 3)) // [1, 2, 3]
console.log([1, 2, 3, 4].find(n => n > 2)) // 3
console.log([1, 2, 3].fill(0, 1)) // [1, 0, 0]

console.log('es6'.includes('6')) // true
console.log('es6'.startsWith('es')) // true
console.log('es6'.repeat(2)) // es6es6
console.log('𠮷'.codePointAt(0).toString(16)) // 20bb7
```

### 新增 Number、Math、Object 方法

- `Number.isFinite()` / `Number.isInteger()` / `Number.isNaN()` / `Number.isSafeInteger()`：严格校验，不做类型转换
- `Number.EPSILON`、`Number.MAX_SAFE_INTEGER`、`Number.MIN_SAFE_INTEGER`：数值常量
- `Number.parseInt()` / `parseFloat()`：迁移到 `Number` 上
- `Math.trunc()` / `sign()` / `cbrt()` / `log2()` / `log10()` / `hypot()` / `fround()` 等
- `Object.assign()` / `Object.is()` / `Object.setPrototypeOf()` / `Object.getOwnPropertySymbols()`

```js
console.log(Number.isFinite(100)) // true
console.log(Number.isFinite(Infinity)) // false
console.log(Number.isNaN('hello')) // false，不做类型转换
console.log(Number.isInteger(1.5)) // false

console.log(Math.trunc(4.9)) // 4
console.log(Math.sign(-3)) // -1
console.log(Math.cbrt(8)) // 2
console.log(Math.log2(8)) // 3
console.log(Math.log10(100)) // 2
console.log(Math.hypot(3, 4)) // 5

console.log(Object.is(NaN, NaN)) // true
console.log(Object.assign({ a: 1 }, { b: 2 })) // { a: 1, b: 2 }
```

## ECMAScript 2016 ES7

`ES2016` 于 2016 年 6 月发布，是 TC39 改为每年 6 月发布新版本后的第一个版本，仅有 2 个特性。

### 主要特性

- `Array.prototype.includes()`：判断数组是否包含某个元素，比 `indexOf()` 更符合语义，能够正确识别 `NaN`
- 幂运算符 `**` 与复合赋值 `**=`：`2 ** 10` 等价于 `Math.pow(2, 10)`

### 数组 includes

```js
const arr = [1, 2, NaN]

console.log(arr.includes(2)) // true
console.log(arr.includes(NaN)) // true
console.log(arr.indexOf(NaN)) // -1，indexOf 无法找到 NaN
console.log(arr.includes(2, 2)) // false，第二个参数为起始下标
```

### 幂运算符

```js
console.log(2 ** 10) // 1024
console.log(2 ** 10 === 1024) // true

let value = 2
value **= 3
console.log(value) // 8
```

## ECMAScript 2017 ES8

`ES2017` 于 2017 年 6 月发布，核心是 `async`/`await` 异步语法，同时补充了对象与字符串的常用方法。

### 主要特性

- `async` / `await`：以同步写法组织异步流程
- `Object.values()`、`Object.entries()`：获取对象的值数组、键值对数组
- `Object.getOwnPropertyDescriptors()`：获取对象自身的全部属性描述符
- `String.prototype.padStart()`、`String.prototype.padEnd()`：在字符串开头 / 结尾填充
- 函数参数结尾允许尾随逗号
- `SharedArrayBuffer` 与 `Atomics`：共享内存与原子操作（用于多线程场景）

### async / await

`async` 函数总是返回 `Promise`，`await` 等待 `Promise` 完成并取出结果，代码看起来与同步一致。

```js
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

async function main() {
  await delay(100)
  console.log('done')
}

main()
```

在 `try...catch` 中可以直接捕获 `await` 的异常：

```js
async function request() {
  try {
    const res = await fetch('https://example.com/api')
    return await res.json()
  }
  catch (error) {
    console.error('请求失败', error)
    return null
  }
}
```

### 对象方法

```js
const user = { name: 'Tom', age: 18 }

console.log(Object.values(user)) // ['Tom', 18]
console.log(Object.entries(user)) // [['name', 'Tom'], ['age', 18]]

const descriptors = Object.getOwnPropertyDescriptors(user)
console.log(descriptors.age.value) // 18
```

### 字符串填充

`padStart(targetLength, padString)` 与 `padEnd()` 在字符串不足目标长度时用填充串补足。

```js
console.log('5'.padStart(3, '0')) // '005'
console.log('1'.padEnd(4, '0')) // '1000'
```

### 函数参数尾随逗号

```js
function sum(a, b,) {
  return a + b
}

console.log(sum(1, 2,)) // 3
```

## ECMAScript 2018 ES9

`ES2018` 于 2018 年 6 月发布，重点是异步迭代、对象展开 / 剩余属性和正则表达式增强。

### 主要特性

- 异步迭代：`for await...of`、`Symbol.asyncIterator`、异步生成器 `async function*`
- `Promise.prototype.finally()`
- 对象的剩余属性与展开属性
- 正则表达式命名捕获组、后行断言、`s` 修饰符、Unicode 属性转义
- 模板字面量修订：标签模板中允许出现非法转义序列

### 异步迭代

`for await...of` 可逐个等待并取出异步数据源的结果。

```js
async function* fetchPages() {
  yield Promise.resolve('page 1')
  yield Promise.resolve('page 2')
}

async function main() {
  for await (const page of fetchPages()) {
    console.log(page)
  }
}

main()
```

### Promise.prototype.finally

无论 Promise 成功还是失败都会执行，且不改变原有的结果。

```js
Promise.resolve('ok')
  .then(value => console.log(value))
  .catch(error => console.error(error))
  .finally(() => console.log('done'))
```

### 对象展开与剩余属性

```js
const basic = { name: 'Tom', age: 18 }
const extra = { gender: 'male' }

const user = { ...basic, ...extra }
console.log(user) // { name: 'Tom', age: 18, gender: 'male' }

const { name, ...rest } = user
console.log(name, rest) // Tom { age: 18, gender: 'male' }
```

### 正则表达式增强

- 命名捕获组 `(?<name>...)`：匹配结果通过 `groups` 读取
- 后行断言 `(?<=...)`、`(?<!...)`：根据前面出现的文本判断
- `s` 修饰符（dotAll）：让 `.` 可以匹配换行符
- Unicode 属性转义 `\p{...}`：按 Unicode 属性匹配字符，需配合 `u` 修饰符

```js
const { groups } = '2026-12-27'.match(/(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/)
console.log(groups.year, groups.month, groups.day) // 2026 12 27

console.log(/(?<=¥)\d+/.exec('¥100')?.[0]) // 100
console.log(/^.+$/s.test('a\nb')) // true
console.log(/^\p{Script=Han}+$/u.test('中文')) // true
```

## ECMAScript 2019 ES10

`ES2019` 于 2019 年 6 月发布，主要是数组、对象、字符串常用方法的补充和若干规则修正。

### 主要特性

- `Array.prototype.flat()`、`Array.prototype.flatMap()`：数组扁平化与映射后扁平化
- `Object.fromEntries()`：把键值对列表转为对象，与 `Object.entries()` 互逆
- `String.prototype.trimStart()`、`String.prototype.trimEnd()`：去掉开头 / 结尾空白
- 可选的 `catch` 绑定：`catch { ... }` 可以省略错误参数
- `Symbol.prototype.description`：读取 `Symbol` 的描述文本
- 稳定排序：`Array.prototype.sort()` 规定为稳定排序
- 良构 JSON：`JSON.stringify()` 对孤立代理项转义，`JSON.parse()` 支持直接包含 U+2028 / U+2029
- `Function.prototype.toString()` 返回更接近源码的字符串

### 数组扁平化

```js
const arr = [1, [2, [3, [4]]]]

console.log(arr.flat()) // [1, 2, [3, [4]]]，默认展开一层
console.log(arr.flat(Infinity)) // [1, 2, 3, 4]
console.log([1, 2].flatMap(n => [n, n * 10])) // [1, 10, 2, 20]
```

### Object.fromEntries

```js
const entries = [['name', 'Tom'], ['age', 18]]
const user = Object.fromEntries(entries)
console.log(user) // { name: 'Tom', age: 18 }

// 与 Object.entries 互逆，常用于转换 Map
console.log(Object.fromEntries(new Map([['a', 1]]))) // { a: 1 }
```

### 字符串与 Symbol

```js
console.log('  es10  '.trimStart()) // 'es10  '
console.log('  es10  '.trimEnd()) // '  es10'

const symbol = Symbol('desc')
console.log(symbol.description) // 'desc'
```

### 可选 catch 绑定

不需要使用错误对象时可以省略参数：

```js
try {
  JSON.parse('{ invalid')
}
catch {
  console.log('JSON 解析失败')
}
```

### 稳定排序

`Array.prototype.sort()` 保证相等元素的相对顺序不变，排序逻辑不再依赖引擎实现细节。

```js
const list = [
  { name: 'a', score: 2 },
  { name: 'b', score: 1 },
  { name: 'c', score: 2 },
]
list.sort((x, y) => x.score - y.score)
console.log(list.map(item => item.name)) // ['b', 'a', 'c']
```

## ECMAScript 2020 ES11

`ES2020` 于 2020 年 6 月发布，新增了 `BigInt`、动态 `import()`、可选链、空值合并等高频特性。

### 主要特性

- `BigInt`：任意精度整数，字面量以 `n` 结尾
- 动态导入 `import()`：运行时按需加载模块，返回 `Promise`
- `import.meta`：获取当前模块的元信息
- 可选链 `?.`：属性或方法不存在时短路返回 `undefined`
- 空值合并运算符 `??`：仅在左侧为 `null` 或 `undefined` 时取右侧值
- `globalThis`：跨环境统一访问全局对象
- `Promise.allSettled()`：等待全部 Promise 结束，返回每个的结果和状态
- `String.prototype.matchAll()`：返回全部匹配结果的迭代器
- `export * as ns from './module.js'`：命名空间再导出

### BigInt

```js
const max = Number.MAX_SAFE_INTEGER
console.log(max) // 9007199254740991
console.log(BigInt(max) + 2n) // 9007199254740993n
console.log(10n / 3n) // 3n，除法向下取整

// BigInt 与 Number 不能直接混算
// console.log(1n + 1) // TypeError: Cannot mix BigInt and other types
```

### 可选链与空值合并

```js
const user = { profile: { name: 'Tom' } }

console.log(user.profile?.name) // Tom
console.log(user.address?.city) // undefined，不会抛出错误
console.log(user.getName?.()) // undefined，方法不存在时安全返回

// ?? 只判断 null / undefined，0 和空字符串不会被当成空值
const count = 0
console.log(count ?? 10) // 0
console.log(count || 10) // 10
```

### Promise.allSettled

`Promise.allSettled()` 不会因为某个 Promise 失败而中断，全部完成后返回状态数组。

```js
const tasks = [
  Promise.resolve('ok'),
  Promise.reject(new Error('fail')),
]

Promise.allSettled(tasks).then((results) => {
  console.log(results) // [{ status: 'fulfilled', value: 'ok' }, { status: 'rejected', reason: Error }]
})
```

### 字符串 matchAll

```js
const text = 'a1b2c3'
for (const match of text.matchAll(/[a-z](\d)/g)) {
  console.log(match[0], match[1])
}
// a1 1 / b2 2 / c3 3
```

### 动态导入与 import.meta

```js
async function load() {
  const module = await import('./calculator.js')
  console.log(module.add?.(1, 2))
}

console.log(import.meta.url) // 当前模块的 URL
load()
```

### globalThis

```js
console.log(globalThis === globalThis.globalThis) // true
console.log(typeof globalThis.setTimeout) // 'function'
```

## ECMAScript 2021 ES12

`ES2021` 于 2021 年 6 月发布，新增了字符串替换、逻辑赋值、`Promise.any()` 等特性。

### 主要特性

- `String.prototype.replaceAll()`：替换全部匹配项
- `Promise.any()` 与 `AggregateError`：任一成功即返回，全部失败时抛出聚合错误
- 逻辑赋值运算符 `||=`、`&&=`、`??=`
- 数字分隔符 `_`
- `WeakRef` 与 `FinalizationRegistry`：弱引用与垃圾回收后的清理回调

### replaceAll

```js
console.log('a-b-a'.replaceAll('a', 'c')) // c-b-c
// 与 replace 对比：replace 只替换第一个匹配项
console.log('a-b-a'.replace('a', 'c')) // c-b-a
```

### Promise.any 与 AggregateError

`Promise.any()` 与 `Promise.all()` 相反：只要有一个成功就返回；全部失败时抛出 `AggregateError`。

```js
const tasks = [
  Promise.reject(new Error('fail 1')),
  Promise.resolve('ok'),
]

Promise.any(tasks).then(console.log) // ok

Promise.any([Promise.reject(new Error('a')), Promise.reject(new Error('b'))])
  .catch((error) => {
    console.log(error instanceof AggregateError) // true
    console.log(error.errors.length) // 2
  })
```

### 逻辑赋值运算符

逻辑赋值把判断与赋值合并为一步：

```js
let a = null
a ??= 1
console.log(a) // 1，仅当 a 为 null / undefined 时赋值

let b = 0
b ||= 10
console.log(b) // 10，仅当 b 为假值时赋值

let c = 1
c &&= 2
console.log(c) // 2，仅当 c 为真值时赋值
```

### 数字分隔符

```js
const billion = 1_000_000_000
console.log(billion) // 1000000000

const mask = 0b1010_1010
console.log(mask) // 170
```

### WeakRef 与 FinalizationRegistry

`WeakRef` 创建弱引用，不阻止对象被垃圾回收；`FinalizationRegistry` 在对象被回收后触发回调，用于清理关联资源。

```js
let target = { name: 'Tom' }
const ref = new WeakRef(target)

console.log(ref.deref()?.name) // Tom
target = null // 移除强引用后，对象可能被回收

const registry = new FinalizationRegistry((heldValue) => {
  console.log(`资源 ${heldValue} 已回收`)
})
registry.register({ id: 1 }, 'cache-1')
```

## ECMAScript 2022 ES13

`ES2022` 于 2022 年 6 月发布，将类字段、顶层 `await`、`Object.hasOwn()` 等长期流行的写法正式纳入规范。

### 主要特性

- 顶层 `await`：ESM 模块顶层可以直接使用 `await`
- 类字段：公有字段、私有字段 `#x`、静态字段
- 私有方法与私有访问器
- 静态初始化块 `static { ... }`
- 私有字段存在性检查：`#x in obj`
- `Object.hasOwn()`：判断属性是否为对象自身属性
- `Array.prototype.at()`、`String.prototype.at()`：使用负数下标从末尾取值
- `Error` 支持 `cause` 选项
- 正则表达式 `d` 修饰符：返回每个匹配捕获组的起止下标

### 顶层 await

在 ESM 模块顶层可以直接使用 `await`，无需再包裹 `async` 函数。

```js
// config.js（ESM 模块）
const response = await fetch('https://example.com/config.json')
const config = await response.json()

export default config
```

### 类字段与私有成员

```js
class Counter {
  // 公有实例字段
  count = 0
  // 私有实例字段
  #step
  // 静态字段
  static total = 0

  constructor(step = 1) {
    this.#step = step
  }

  increment() {
    this.count += this.#step
    Counter.total++
    return this.count
  }
}

const counter = new Counter(2)
console.log(counter.increment()) // 2
console.log(counter.count) // 2
console.log(Counter.total) // 1
// counter.#step // SyntaxError：私有字段只能在类内部访问
```

### 私有方法、访问器与静态初始化块

```js
class Config {
  static defaults
  #value

  static {
    // 类定义时执行，用于初始化静态成员
    Config.defaults = { timeout: 3000 }
  }

  constructor(value) {
    this.#value = value ?? Config.defaults
  }

  get value() {
    return this.#value
  }

  set value(next) {
    this.#value = next
  }

  // 私有方法
  #validate() {
    return this.#value.timeout > 0
  }

  check() {
    return this.#validate()
  }
}

const config = new Config()
console.log(config.value) // { timeout: 3000 }
console.log(config.check()) // true
```

### 私有字段存在性检查

`#x in obj` 用于判断对象是否包含某个私有字段，常用于在静态方法中做类型判断。

```js
class User {
  #name = 'Tom'

  static isUser(obj) {
    return #name in obj
  }
}

console.log(User.isUser(new User())) // true
console.log(User.isUser({})) // false
```

### Object.hasOwn 与 at

```js
const obj = { a: 1 }
console.log(Object.hasOwn(obj, 'a')) // true
console.log(Object.hasOwn(obj, 'toString')) // false，不会沿原型链查找

console.log([1, 2, 3].at(-1)) // 3
console.log('es13'.at(-2)) // '1'
```

### Error cause

`Error` 构造函数的第二个参数 `cause` 可以记录原始错误，便于错误链排查。

```js
try {
  throw new Error('读取配置失败', { cause: new Error('文件不存在') })
}
catch (error) {
  console.log(error.message) // 读取配置失败
  console.log(error.cause.message) // 文件不存在
}
```

### 正则表达式 d 修饰符

`d` 修饰符让匹配结果带上 `indices` 属性，记录每个捕获组在字符串中的 `[起始, 结束)` 下标。

```js
const match = /(?<year>\d{4})-(?<month>\d{2})/d.exec('2026-12')

console.log(match.indices[0]) // [0, 7]
console.log(match.indices.groups.year) // [0, 4]
console.log(match.indices.groups.month) // [5, 7]
```

## ECMAScript 2023 ES14

`ES2023` 于 2023 年 6 月发布，新增从后往前查找的数组方法、不修改原数组的数组复制方法，并将 Hashbang 语法正式标准化。

### 主要特性

- `Array.prototype.findLast()`、`Array.prototype.findLastIndex()`：从后往前按条件查找
- Change Array by Copy：`toReversed()`、`toSorted()`、`toSpliced()`、`with()`
- Hashbang 语法：脚本首行 `#!` 正式纳入语言规范
- `Symbol` 可以作为 `WeakMap` 的键（非注册的 `Symbol()`）

### findLast 与 findLastIndex

```js
const nums = [1, 2, 3, 4]

console.log(nums.findLast(n => n % 2 === 0)) // 4
console.log(nums.findLastIndex(n => n % 2 === 0)) // 3
console.log(nums.findLast(n => n > 10)) // undefined
```

### 不修改原数组的数组方法

`toReversed()`、`toSorted()`、`toSpliced()`、`with()` 都返回新数组，原数组保持不变。

```js
const arr = [3, 1, 2]

console.log(arr.toReversed()) // [2, 1, 3]
console.log(arr.toSorted()) // [1, 2, 3]
console.log(arr.toSpliced(0, 1)) // [1, 2]
console.log(arr.with(0, 9)) // [9, 1, 2]
console.log(arr) // [3, 1, 2]，原数组未被修改
```

`toSorted()` 同样支持传入比较函数：

```js
const list = [3, 1, 2]
console.log(list.toSorted((a, b) => b - a)) // [3, 2, 1]
```

### Hashbang 语法

脚本首行的 `#!` 由引擎作为注释处理，Node.js 脚本可以直接声明解释器：

```bash
#!/usr/bin/env node
console.log('hello')
```

### Symbol 作为 WeakMap 的键

```js
const key = Symbol('key')
const weakMap = new WeakMap()

weakMap.set(key, { value: 1 })
console.log(weakMap.get(key).value) // 1
```

`Symbol()` 创建的非注册 Symbol 可以作为弱键；`Symbol.for()` 创建的已注册 Symbol 不允许，因为它在全局注册表中始终可达。

```js
// 抛出 TypeError: Invalid value used as weak map key
// new WeakMap().set(Symbol.for('key'), 1)
```

## ECMAScript 2024 ES15

`ES2024` 于 2024 年 6 月发布，新增了分组方法、`Promise.withResolvers()`、正则 `v` 修饰符，以及可调整大小的 `ArrayBuffer`。

### 主要特性

- `Object.groupBy()`、`Map.groupBy()`：按条件分组
- `Promise.withResolvers()`：一次取出 `promise`、`resolve`、`reject`
- `String.prototype.isWellFormed()`、`String.prototype.toWellFormed()`：检测 / 修复孤立代理项
- 正则表达式 `v` 修饰符（Unicode 集合）：支持字符类集合运算
- 可调整大小的 `ArrayBuffer`、可增长的 `SharedArrayBuffer`，以及 `transfer()` 等转移方法
- `Atomics.waitAsync()`：异步等待共享内存的变化

### Object.groupBy 与 Map.groupBy

```js
const users = [
  { name: 'Tom', age: 18 },
  { name: 'Jerry', age: 20 },
  { name: 'Lily', age: 18 },
]

const byAge = Object.groupBy(users, user => user.age)
console.log(byAge[18].map(user => user.name)) // ['Tom', 'Lily']
console.log(byAge[20].map(user => user.name)) // ['Jerry']

const groupMap = Map.groupBy(users, user => user.age >= 18 ? 'adult' : 'teen')
console.log(groupMap.get('adult').length) // 3
```

### Promise.withResolvers

无需手动再保存 `resolve` / `reject` 引用，直接得到三者：

```js
const { promise, resolve, reject } = Promise.withResolvers()

promise.then(value => console.log(value)) // ok
resolve('ok')
console.log(typeof reject) // 'function'
```

### isWellFormed 与 toWellFormed

字符串中出现孤立代理项（lone surrogate）时，`JSON.stringify` 等操作容易出问题。`isWellFormed()` 判断字符串是否良构，`toWellFormed()` 把孤立代理项替换为 U+FFFD。

```js
const broken = '\uD800'
console.log(broken.isWellFormed()) // false
console.log(broken.toWellFormed()) // '\uFFFD'

console.log('中文'.isWellFormed()) // true
```

### RegExp v 修饰符

`v` 修饰符（Unicode Sets）在 `u` 修饰符的基础上支持字符类集合运算（并 `||`、交 `&&`、差 `--`）：

```js
// 交集：ASCII 字符中的字母
console.log(/[\p{ASCII}&&\p{Letter}]/v.test('A')) // true
console.log(/^[\p{ASCII}&&\p{Letter}]+$/v.test('a1')) // false
// 差集：ASCII 字符中排除数字
console.log(/^[\p{ASCII}--\d]+$/v.test('abc')) // true
```

### 可调整大小的 ArrayBuffer

创建时通过 `maxByteLength` 设定上限，之后可以 `resize()` 调整大小；`transfer()` 把内容转移到一个新的 `ArrayBuffer`。

```js
const buffer = new ArrayBuffer(4, { maxByteLength: 16 })
console.log(buffer.byteLength) // 4

buffer.resize(8)
console.log(buffer.byteLength) // 8

const moved = buffer.transfer()
console.log(moved.byteLength) // 8
console.log(buffer.detached) // true，原 buffer 已不可用
```

`SharedArrayBuffer` 同样支持 `grow()` 增长；`Atomics.waitAsync()` 在等待共享内存时返回一个 `Promise`，不阻塞主线程。

```js
const sab = new SharedArrayBuffer(4)
const view = new Int32Array(sab)

const result = Atomics.waitAsync(view, 0, 0, 100)
console.log(result.async) // true
result.value.then(status => console.log(status)) // 'timed-out'
```

## ECMAScript 2025 ES16

`ES2025` 于 2025 年 6 月 25 日经 Ecma 大会批准，对应 ECMA-262 第 16 版。本版补齐了迭代器辅助方法、集合运算，以及 `Promise.try()`、`RegExp.escape()` 等常用工具。

### 主要特性

- Iterator Helpers：迭代器上的 `map`、`filter`、`take`、`drop`、`flatMap`、`reduce`、`toArray` 等方法
- Set Methods：`union`、`intersection`、`difference`、`symmetricDifference`、`isSubsetOf`、`isSupersetOf`、`isDisjointFrom`
- `Promise.try()`：同步异常也转为 rejected Promise
- `RegExp.escape()`：转义字符串中的正则特殊字符
- RegExp Modifiers：正则内联修饰符 `(?i:...)` 等
- Duplicate Named Capture Groups：不同分支允许使用同名捕获组
- `Float16Array` 与 `Math.f16round()`：16 位浮点数组
- Import Attributes 与 JSON Modules：通过 `with { type: 'json' }` 声明导入类型

### Iterator Helpers

迭代器方法返回惰性迭代器，只在消费时逐个求值，适合处理大数据流或无限序列。

```js
const nums = [1, 2, 3, 4, 5]

const result = nums.values()
  .filter(n => n % 2 === 1)
  .map(n => n * 10)
  .take(2)
  .toArray()

console.log(result) // [10, 30]
console.log(Iterator.from('abc').toArray()) // ['a', 'b', 'c']
```

`Iterator.prototype` 的方法还包括 `drop()`、`flatMap()`、`reduce()`、`forEach()`、`some()`、`every()`、`find()`；`Iterator.prototype[Symbol.iterator]` 返回自身，因此迭代器本身也可用于 `for...of`。

### Set 集合方法

```js
const a = new Set([1, 2, 3])
const b = new Set([2, 3, 4])

console.log([...a.union(b)]) // [1, 2, 3, 4]
console.log([...a.intersection(b)]) // [2, 3]
console.log([...a.difference(b)]) // [1]
console.log([...a.symmetricDifference(b)]) // [1, 4]
console.log(a.isSubsetOf(new Set([1, 2, 3, 4]))) // true
console.log(a.isSupersetOf(new Set([1, 2]))) // true
console.log(a.isDisjointFrom(new Set([5, 6]))) // true
```

### Promise.try

`Promise.try(fn)` 执行 `fn` 并始终返回 Promise，同步抛出的异常也会变成 rejected 状态。

```js
Promise.try(() => JSON.parse('invalid'))
  .catch(error => console.log(error instanceof SyntaxError)) // true

Promise.try(() => 'ok').then(console.log) // ok
```

### RegExp.escape

把字符串中的正则特殊字符转义，用于安全地拼接动态正则：

```js
const raw = 'a.b*c'
const pattern = new RegExp(RegExp.escape(raw))
console.log(pattern.test(raw)) // true
```

### 正则内联修饰符

修饰符可以只作用于分组，例如 `(?i:...)` 表示仅该分组忽略大小写：

```js
const pattern = /(?i:abc|xyz)d/
console.log(pattern.test('ABCd')) // true
console.log(pattern.test('XYZd')) // true
console.log(pattern.test('ABCD')) // false：末尾的 d 仍区分大小写
```

### 重复命名捕获组

不同分支中允许出现同名捕获组，命中分支对应的组有值：

```js
const regex = /(?<year>\d{4})-\d{2}|(?<year>\d{4})年/

console.log(regex.exec('2025-06').groups.year) // '2025'
console.log(regex.exec('2025年').groups.year) // '2025'
```

### Float16Array

新增 16 位浮点数组 `Float16Array`，配套 `Math.f16round()` 用于半精度舍入：

```js
const half = new Float16Array([1.5, 2.5])
console.log(half instanceof Float16Array) // true
console.log(half[0] + half[1]) // 4
console.log(Math.f16round(1.5)) // 1.5
```

### Import Attributes 与 JSON Modules

导入模块时使用 `with` 声明模块类型，JSON 模块可以像普通模块一样导入：

```js
import data from './config.json' with { type: 'json' }

console.log(data.name)

async function load() {
  const { default: config } = await import('./config.json', { with: { type: 'json' } })
  console.log(config.name)
}

load()
```

## ECMAScript 2026 ES17

`ES2026` 于 2026 年 6 月 30 日获批，对应 ECMA-262 第 17 版，共 7 个新特性。`Temporal`、显式资源管理（`using` / `await using`）、`Atomics.pause`、Joint Iteration 等提案虽已进入 Stage 4，但出版年份为 2027，不在本版中。

::: tip 兼容性
ES2026 特性在各引擎的落地进度不同，使用前需确认运行环境支持情况（例如截至 Node.js 26.12，`Math.sumPrecise` 尚未实现）。
:::

### 主要特性

- `Array.fromAsync()`：从异步可迭代对象收集数组
- `Error.isError()`：可靠判断是否为真正的 `Error` 实例
- `Math.sumPrecise()`：高精度求和，避免浮点误差累积
- `Uint8Array` 的 base64 / hex 编解码方法
- `Iterator.concat()`：顺序拼接多个迭代器
- `JSON.parse` 源文本访问与 `JSON.rawJSON()`
- `Map` / `WeakMap` 的 `getOrInsert()`、`getOrInsertComputed()`

### Array.fromAsync

`Array.fromAsync()` 与 `Array.from()` 用法一致，额外支持异步可迭代对象，返回 `Promise`。

```js
async function* pages() {
  yield 1
  yield 2
  yield 3
}

async function main() {
  const result = await Array.fromAsync(pages(), n => `page ${n}`)
  console.log(result) // ['page 1', 'page 2', 'page 3']
}

main()
```

### Error.isError

`instanceof Error` 在跨 iframe / realm 时会失效，`Error.isError()` 基于内部标识判断，对 `TypeError`、`RangeError`、`DOMException` 等真正的错误均返回 `true`。

```js
console.log(Error.isError(new Error('boom'))) // true
console.log(Error.isError(new TypeError('boom'))) // true
console.log(Error.isError({ message: 'boom' })) // false
console.log(Error.isError('boom')) // false
```

### Math.sumPrecise

直接累加会因浮点精度丢失小数值，`Math.sumPrecise()` 按精确算法求和：

```js
const values = [1e17, 1, -1e17]

console.log(values.reduce((sum, n) => sum + n, 0)) // 0，大数吃掉了 1
console.log(Math.sumPrecise(values)) // 1
```

### Uint8Array 的 base64 与 hex 方法

`toBase64()`、`toHex()` 用于编码，`Uint8Array.fromBase64()`、`Uint8Array.fromHex()` 用于解码：

```js
const bytes = new Uint8Array([79, 112, 101, 110])

console.log(bytes.toBase64()) // 'T3Blbg=='
console.log(bytes.toHex()) // '4f70656e'
console.log(Uint8Array.fromHex('4f70656e').length) // 4
console.log(new TextDecoder().decode(Uint8Array.fromBase64('T3Blbg=='))) // 'Open'
```

`toBase64()` 支持 `{ alphabet: 'base64url', omitPadding: true }` 输出 URL 安全且无填充的结果。

### Iterator.concat

顺序拼接多个迭代器（中间也可直接传数组）：

```js
const combined = Iterator.concat(
  Iterator.from([1, 2]),
  [3],
  Iterator.from([4]),
)

console.log([...combined]) // [1, 2, 3, 4]
```

### JSON 源文本访问与 JSON.rawJSON

`JSON.parse` 的 reviver 新增第三个参数 `context`，其中 `source` 是未解析的原始文本；`JSON.rawJSON()` 让 `JSON.stringify` 原样输出文本。两者配合可以让 `BigInt` 不丢精度地往返 JSON：

```js
const bigint = JSON.parse('9007199254740993', (key, value, context) => {
  return key === '' ? BigInt(context.source) : value
})
console.log(bigint) // 9007199254740993n

console.log(JSON.stringify(9007199254740993n, (key, value) => JSON.rawJSON(value)))
// 9007199254740993
```

### Map.getOrInsert 与 getOrInsertComputed

`Map` 与 `WeakMap` 新增 `getOrInsert(key, value)`：键已存在时返回原值，不存在时才插入默认值；`getOrInsertComputed(key, callback)` 仅在键不存在时才执行回调计算默认值。

```js
const limits = new Map([['uploads', 25]])

console.log(limits.getOrInsert('exports', 10)) // 10，键不存在，插入后返回
console.log(limits.getOrInsert('uploads', 100)) // 25，键已存在，忽略默认值

console.log(limits.getOrInsertComputed('timeout', () => 30)) // 30
console.log(limits.getOrInsertComputed('uploads', () => {
  throw new Error('回调不会执行')
})) // 25
```
