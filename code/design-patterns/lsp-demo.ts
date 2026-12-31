/**
 * 里氏替换原则 Demo
 * - 经典反例：Square 继承 Rectangle 后改变了父类方法的行为约定
 */

export class Rectangle {
  protected width: number
  protected height: number

  constructor(width: number, height: number) {
    this.width = width
    this.height = height
  }

  setWidth(width: number): void {
    this.width = width
  }

  setHeight(height: number): void {
    this.height = height
  }

  getArea(): number {
    return this.width * this.height
  }
}

export function printArea(rectangle: Rectangle): void {
  rectangle.setWidth(4)
  rectangle.setHeight(5)
  console.log(`Area: ${rectangle.getArea()}`)
}

class Square extends Rectangle {
  // 正方形要求宽高相等，重写后行为与父类约定不一致
  setWidth(width: number): void {
    this.width = width
    this.height = width
  }

  setHeight(height: number): void {
    this.width = height
    this.height = height
  }
}

// 使用示例
const rectangle = new Rectangle(0, 0)
const square = new Square(0, 0)

printArea(rectangle) // Area: 20
printArea(square) // Area: 25，替换后结果不同，违反里氏替换原则
