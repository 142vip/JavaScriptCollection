/**
 * 包含 min 函数的栈
 * 思路：用辅助栈记录每个位置对应的当前最小值，push 和 pop 时同步维护，getMin 直接取辅助栈顶
 * push、pop、top、getMin 时间复杂度均为 O(1)，空间复杂度 O(n)
 */

/**
 * 包含 min 函数的栈
 */
class MinStack {
  private stack: number[]
  private minStack: number[]

  constructor() {
    this.stack = []
    this.minStack = []
  }

  /**
   * 入栈
   * @param value 入栈元素
   */
  push(value: number): void {
    this.stack.push(value)
    const lastMin: number = this.minStack.length === 0 ? value : this.minStack[this.minStack.length - 1]
    this.minStack.push(Math.min(value, lastMin))
  }

  /**
   * 出栈
   */
  pop(): void {
    this.stack.pop()
    this.minStack.pop()
  }

  /**
   * 查看栈顶元素
   * @returns 栈顶元素
   */
  top(): number {
    return this.stack[this.stack.length - 1]
  }

  /**
   * 获取栈中最小元素
   * @returns 最小元素
   */
  getMin(): number {
    return this.minStack[this.minStack.length - 1]
  }
}

const stack: MinStack = new MinStack()
stack.push(-2)
stack.push(0)
stack.push(-3)
console.log(`当前最小元素：${stack.getMin()}`)
stack.pop()
console.log(`弹出栈顶后的栈顶元素：${stack.top()}`)
console.log(`弹出后的最小元素：${stack.getMin()}`)
