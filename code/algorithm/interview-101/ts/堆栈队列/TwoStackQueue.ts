/**
 * 用两个栈实现队列
 * 思路：入队压入入栈，出队或取队头时若出栈为空则把入栈元素依次倒入出栈，再从出栈弹出或取栈顶
 * 均摊时间复杂度 O(1)，空间复杂度 O(n)
 */

/**
 * 用两个栈实现队列
 */
class TwoStackQueue {
  private inStack: number[]
  private outStack: number[]

  constructor() {
    this.inStack = []
    this.outStack = []
  }

  /**
   * 入队
   * @param value 入队元素
   */
  push(value: number): void {
    this.inStack.push(value)
  }

  /**
   * 出队
   * @returns 队头元素
   */
  pop(): number | undefined {
    this.moveToOutStack()
    return this.outStack.pop()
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
  moveToOutStack(): void {
    if (this.outStack.length === 0) {
      while (this.inStack.length > 0)
        this.outStack.push(this.inStack.pop()!)
    }
  }
}

const queue: TwoStackQueue = new TwoStackQueue()
queue.push(1)
queue.push(2)
console.log(`查看队头元素：${queue.peek()}`)
console.log(`出队元素：${queue.pop()}`)
console.log(`队列是否为空：${queue.empty()}`)
