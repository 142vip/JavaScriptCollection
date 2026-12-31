/**
 * 用两个栈实现队列
 * 思路：入队压入入栈，出队时若出栈为空则把入栈元素依次倒入出栈，再从出栈弹出
 * 均摊时间复杂度 O(1)，空间复杂度 O(n)
 */

/**
 * 用两个栈实现的队列
 */
class StackQueue {
  private inStack: number[]
  private outStack: number[]

  constructor() {
    this.inStack = []
    this.outStack = []
  }

  /**
   * 入队：压入入栈
   */
  push(value: number): void {
    this.inStack.push(value)
  }

  /**
   * 出队：出栈为空时先倒入
   */
  pop(): number | undefined {
    if (this.outStack.length === 0) {
      while (this.inStack.length > 0)
        this.outStack.push(this.inStack.pop()!)
    }
    return this.outStack.pop()
  }
}

const queue: StackQueue = new StackQueue()
queue.push(1)
queue.push(2)
console.log(`出队元素：${queue.pop()}, ${queue.pop()}`)
