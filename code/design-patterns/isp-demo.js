/**
 * 接口隔离原则 Demo
 * - JavaScript 实现：eat 与 fly 分离，Dog 无需实现不需要的 fly 方法
 */
class Bird {
  eat() {
    console.log('Bird is eating...')
  }

  fly() {
    console.log('Bird is flying...')
  }
}

class Dog {
  eat() {
    console.log('Dog is eating...')
  }
}

// 使用示例
const bird = new Bird()
bird.eat()
bird.fly()

const dog = new Dog()
dog.eat()
