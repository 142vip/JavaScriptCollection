/**
 * 包含 min 函数的栈
 */
export class MinStack {
  constructor() {
    this.stack = []
    this.minStack = []
  }

  /**
   * 入栈
   * @param {number} value 入栈元素
   */
  push(value) {
    this.stack.push(value)
    const lastMin = this.minStack.length === 0 ? value : this.minStack[this.minStack.length - 1]
    this.minStack.push(Math.min(value, lastMin))
  }

  /**
   * 出栈
   */
  pop() {
    this.stack.pop()
    this.minStack.pop()
  }

  /**
   * 查看栈顶元素
   * @returns {number} 栈顶元素
   */
  top() {
    return this.stack[this.stack.length - 1]
  }

  /**
   * 获取栈中最小元素
   * @returns {number} 最小元素
   */
  getMin() {
    return this.minStack[this.minStack.length - 1]
  }
}
