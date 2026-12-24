/**
 * 包含 min 函数的栈
 */
export class MinStack {
  private stack: number[] = []
  private minStack: number[] = []

  /**
   * 入栈
   * @param value 入栈元素
   */
  push(value: number): void {
    this.stack.push(value)
    const lastMin = this.minStack.length === 0 ? value : this.minStack[this.minStack.length - 1]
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
