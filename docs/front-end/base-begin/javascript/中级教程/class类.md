---
title: class类
permalink: /front-end/base-begin/javascript/intermediate/class.html
---

# class 类

`class` 是 ES6 引入的语法糖，底层还是构造函数加原型，但语法更接近传统面向对象语言。这篇整理类定义、继承、静态成员、私有字段和 getter/setter。

## 类定义与实例

```js
class Person {
  // 实例字段，每个实例独立
  city = '北京'

  constructor(name, age) {
    this.name = name
    this.age = age
  }

  introduce() {
    return `我是${this.name}，今年${this.age}岁`
  }
}

const p = new Person('储凡', 18)
console.log(p.introduce())
console.log(p instanceof Person) // true
```

类声明不会提升，必须先定义再使用；类里的方法默认定义在原型上，所有实例共享，不占额外内存。方法体内部默认是严格模式。

## 继承与 super

子类用 `extends` 继承父类，在有构造函数时必须先调用 `super()`，之后才能使用 `this`：

```js
class Animal {
  constructor(name) {
    this.name = name
  }

  speak() {
    return `${this.name} 发出声音`
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name)
    this.breed = breed
  }

  speak() {
    return `${super.speak()}：汪汪`
  }
}

const dog = new Dog('大黄', '柴犬')
console.log(dog.speak())
console.log(dog instanceof Animal) // true，可以向上查找
```

`super` 既能调用父类构造函数，也能调用父类方法。使用 `super.method()` 时，`this` 仍然指向子类实例。

## 静态成员

`static` 修饰的属性和方法属于类本身，不挂在实例上，常用来做工具方法或单例：

```js
class UserFactory {
  static count = 0

  static create(name) {
    UserFactory.count += 1
    return { id: UserFactory.count, name }
  }
}

console.log(UserFactory.create('张三'))
console.log(UserFactory.create('李四'))
console.log(UserFactory.count) // 2
```

## 私有字段与访问器

字段前加 `#` 是真正的私有，外部访问会直接报错；`get` / `set` 用来把属性访问包装成方法，能做校验和计算：

```js
class BankAccount {
  #balance = 0

  constructor(owner) {
    this.owner = owner
  }

  get balance() {
    return this.#balance
  }

  set balance(value) {
    if (typeof value !== 'number' || value < 0) {
      throw new Error('金额不合法')
    }
    this.#balance = value
  }

  deposit(amount) {
    this.balance = this.#balance + amount
  }
}

const account = new BankAccount('储凡')
account.deposit(100)
console.log(account.balance) // 100
```

私有字段不能强行用 `this['#balance']` 访问，外部拿到对象也读不到，比过去用下划线约定更可靠。

## 小结

- `class` 是构造函数加原型的语法糖，`instanceof` 依然沿原型链判断
- 继承时先 `super()` 再用 `this`，子类重写方法可以调 `super.method()`
- 实例字段每个实例一份，方法挂在原型上共享，静态成员挂在类上
- 需要隐藏内部状态时用 `#` 私有字段，简单校验用 getter/setter
