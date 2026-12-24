/**
 * 判断弹出序列是否合法
 * @param {number[]} pushSequence 压入顺序
 * @param {number[]} popSequence 弹出顺序
 * @returns {boolean} 是否可能为合法的弹出顺序
 */
export function isPopOrder(pushSequence, popSequence) {
  if (pushSequence.length !== popSequence.length)
    return false

  const stack = []
  let popIndex = 0
  for (const value of pushSequence) {
    stack.push(value)
    // 栈顶等于出栈序列当前元素时持续弹出
    while (stack.length > 0 && stack[stack.length - 1] === popSequence[popIndex]) {
      stack.pop()
      popIndex++
    }
  }
  return popIndex === popSequence.length
}
