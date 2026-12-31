/**
 * 简单工厂模式
 * - JavaScript 实现
 */
class ConcreteProductA {
  operation() {
    console.log('ConcreteProductA operation.')
  }
}

class ConcreteProductB {
  operation() {
    console.log('ConcreteProductB operation.')
  }
}

class SimpleFactory {
  createProduct(type) {
    if (type === 'A') {
      return new ConcreteProductA()
    }
    else if (type === 'B') {
      return new ConcreteProductB()
    }
    else {
      throw new Error('Invalid product type.')
    }
  }
}

// 使用示例
const factory = new SimpleFactory()

const productA = factory.createProduct('A')
productA.operation() // 输出: ConcreteProductA operation.

const productB = factory.createProduct('B')
productB.operation() // 输出: ConcreteProductB operation.
