/**
 * 包含 min 函数的栈
 */
export class MinStack {
  private stack: number[] = []
  private minStack: number[] = []

  /**
   * 压栈，同时把当前最小值压入辅助栈
   * @param node 入栈元素
   */
  push(node: number): void {
    this.stack.push(node)
    const currentMin = this.minStack.length === 0
      ? node
      : Math.min(this.minStack[this.minStack.length - 1], node)
    this.minStack.push(currentMin)
  }

  /**
   * 弹栈，辅助栈同步弹出
   * @returns 栈顶元素
   */
  pop(): number | undefined {
    this.minStack.pop()
    return this.stack.pop()
  }

  /**
   * 获取栈顶元素
   * @returns 栈顶元素
   */
  top(): number | undefined {
    return this.stack[this.stack.length - 1]
  }

  /**
   * 获取栈中最小元素
   * @returns 最小值，空栈时返回 0
   */
  getMin(): number {
    return this.minStack.length === 0 ? 0 : this.minStack[this.minStack.length - 1]
  }
}
