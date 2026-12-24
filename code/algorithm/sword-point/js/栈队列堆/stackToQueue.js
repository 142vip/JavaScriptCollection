/**
 * 用两个栈实现的队列
 */
export class StackQueue {
  constructor() {
    this.inStack = []
    this.outStack = []
  }

  /**
   * 入队：压入入栈
   * @param {number} value 入队元素
   */
  push(value) {
    this.inStack.push(value)
  }

  /**
   * 出队：出栈为空时先倒入
   * @returns {number | undefined} 队头元素
   */
  pop() {
    if (this.outStack.length === 0) {
      while (this.inStack.length > 0)
        this.outStack.push(this.inStack.pop())
    }
    return this.outStack.pop()
  }
}
