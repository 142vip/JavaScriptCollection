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
   * 压栈，同时把当前最小值压入辅助栈
   * @param {number} node 入栈元素
   */
  push(node) {
    this.stack.push(node)
    const currentMin = this.minStack.length === 0
      ? node
      : Math.min(this.minStack[this.minStack.length - 1], node)
    this.minStack.push(currentMin)
  }

  /**
   * 弹栈，辅助栈同步弹出
   * @returns {number | undefined} 栈顶元素
   */
  pop() {
    this.minStack.pop()
    return this.stack.pop()
  }

  /**
   * 获取栈顶元素
   * @returns {number | undefined} 栈顶元素
   */
  top() {
    return this.stack[this.stack.length - 1]
  }

  /**
   * 获取栈中最小元素
   * @returns {number} 最小值，空栈时返回 0
   */
  getMin() {
    return this.minStack.length === 0 ? 0 : this.minStack[this.minStack.length - 1]
  }
}

const stack = new MinStack()
stack.push(3)
stack.push(4)
stack.push(2)
console.log(`当前最小值：${stack.getMin()}`)
console.log(`弹出栈顶：${stack.pop()}`)
console.log(`弹出后最小值：${stack.getMin()}`)
console.log(`栈顶元素：${stack.top()}`)
