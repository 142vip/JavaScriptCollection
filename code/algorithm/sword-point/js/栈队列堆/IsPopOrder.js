/**
 * 栈的压入、弹出序列
 * 思路：按压入顺序依次入栈，若栈顶等于弹出序列当前元素就持续弹出，最后看弹出序列是否全部匹配
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 判断弹出序列是否合法
 * @param {number[]} pushSequence 压入顺序
 * @param {number[]} popSequence 弹出顺序
 * @returns {boolean} 是否可能为合法的弹出顺序
 */
function isPopOrder(pushSequence, popSequence) {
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

console.log(`弹出序列 [4, 5, 3, 2, 1] 是否合法：${isPopOrder([1, 2, 3, 4, 5], [4, 5, 3, 2, 1])}`)
console.log(`弹出序列 [4, 3, 5, 1, 2] 是否合法：${isPopOrder([1, 2, 3, 4, 5], [4, 3, 5, 1, 2])}`)
