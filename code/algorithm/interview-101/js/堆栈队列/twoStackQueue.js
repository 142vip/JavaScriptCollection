/**
 * 用两个栈实现队列
 */
export class TwoStackQueue {
  constructor() {
    this.inStack = []
    this.outStack = []
  }

  /**
   * 入队
   * @param {number} value 入队元素
   */
  push(value) {
    this.inStack.push(value)
  }

  /**
   * 出队
   * @returns {number | undefined} 队头元素
   */
  pop() {
    this.moveToOutStack()
    return this.outStack.pop()
  }

  /**
   * 查看队头元素
   * @returns {number} 队头元素
   */
  peek() {
    this.moveToOutStack()
    return this.outStack[this.outStack.length - 1]
  }

  /**
   * 队列是否为空
   * @returns {boolean} 是否为空
   */
  empty() {
    return this.inStack.length === 0 && this.outStack.length === 0
  }

  /**
   * 出栈为空时，把入栈中的元素依次压入出栈
   */
  moveToOutStack() {
    if (this.outStack.length === 0) {
      while (this.inStack.length > 0)
        this.outStack.push(this.inStack.pop())
    }
  }
}
