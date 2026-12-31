/**
 * 包含 min 函数的栈
 * 思路：用辅助栈记录每个位置对应的当前最小值，push 和 pop 时同步维护，getMin 直接取辅助栈顶
 * push、pop、top、getMin 时间复杂度均为 O(1)，空间复杂度 O(n)
 */

/**
 * 包含 min 函数的栈
 */
class MinStack {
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

const stack = new MinStack()
stack.push(-2)
stack.push(0)
stack.push(-3)
console.log(`当前最小元素：${stack.getMin()}`)
stack.pop()
console.log(`弹出栈顶后的栈顶元素：${stack.top()}`)
console.log(`弹出后的最小元素：${stack.getMin()}`)
