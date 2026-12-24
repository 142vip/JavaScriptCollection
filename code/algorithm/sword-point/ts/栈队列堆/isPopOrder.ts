/**
 * 判断弹出序列是否合法
 * @param pushSequence 压入顺序
 * @param popSequence 弹出顺序
 * @returns 是否可能为合法的弹出顺序
 */
export function isPopOrder(pushSequence: number[], popSequence: number[]): boolean {
  if (pushSequence.length !== popSequence.length)
    return false

  const stack: number[] = []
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
