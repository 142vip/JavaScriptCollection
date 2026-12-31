/**
 * 开闭原则 Demo
 * - JavaScript 实现
 */
class Rectangle {
  constructor(width, height) {
    this.width = width
    this.height = height
  }

  calculateArea() {
    return this.width * this.height
  }
}

class Circle {
  constructor(radius) {
    this.radius = radius
  }

  calculateArea() {
    return Math.PI * this.radius * this.radius
  }
}

class AreaCalculator {
  calculateTotalArea(shapes) {
    let totalArea = 0
    for (const shape of shapes) {
      totalArea += shape.calculateArea()
    }
    return totalArea
  }
}

// 使用示例
const rectangle = new Rectangle(5, 10)
const circle = new Circle(7)

const areaCalculator = new AreaCalculator()
const totalArea = areaCalculator.calculateTotalArea([rectangle, circle])
console.log('Total Area:', totalArea)
