/**
 * 用两个栈实现的队列
 */
export class StackQueue {
  private inStack: number[] = []
  private outStack: number[] = []

  /**
   * 入队：压入入栈
   * @param value 入队元素
   */
  push(value: number): void {
    this.inStack.push(value)
  }

  /**
   * 出队：出栈为空时先倒入
   * @returns 队头元素，队列为空时返回 undefined
   */
  pop(): number | undefined {
    if (this.outStack.length === 0) {
      while (this.inStack.length > 0)
        this.outStack.push(this.inStack.pop() as number)
    }
    return this.outStack.pop()
  }
}
