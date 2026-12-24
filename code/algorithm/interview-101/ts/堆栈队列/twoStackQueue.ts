/**
 * 用两个栈实现队列
 */
export class TwoStackQueue {
  private inStack: number[] = []
  private outStack: number[] = []

  /**
   * 入队
   * @param value 入队元素
   */
  push(value: number): void {
    this.inStack.push(value)
  }

  /**
   * 出队
   * @returns 队头元素，队列为空时返回 -1
   */
  pop(): number {
    this.moveToOutStack()
    const value = this.outStack.pop()
    return value === undefined ? -1 : value
  }

  /**
   * 查看队头元素
   * @returns 队头元素
   */
  peek(): number {
    this.moveToOutStack()
    return this.outStack[this.outStack.length - 1]
  }

  /**
   * 队列是否为空
   * @returns 是否为空
   */
  empty(): boolean {
    return this.inStack.length === 0 && this.outStack.length === 0
  }

  /**
   * 出栈为空时，把入栈中的元素依次压入出栈
   */
  private moveToOutStack(): void {
    if (this.outStack.length === 0) {
      while (this.inStack.length > 0) {
        const value = this.inStack.pop()
        if (value !== undefined)
          this.outStack.push(value)
      }
    }
  }
}
