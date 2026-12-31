/**
 * 有效括号序列
 * 思路：遇到左括号就入栈，遇到右括号时与栈顶配对，不匹配或栈为空则返回 false，遍历结束后栈必须为空
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 判断括号序列是否合法
 * @param {string} s 只包含 ()[]{} 的字符串
 * @returns {boolean} 是否是合法的括号序列
 */
function validBrackets(s) {
  const pairs = {
    ')': '(',
    ']': '[',
    '}': '{',
  }
  const stack = []
  for (const char of s) {
    if (char === '(' || char === '[' || char === '{') {
      stack.push(char)
    }
    else {
      if (stack.pop() !== pairs[char])
        return false
    }
  }
  return stack.length === 0
}

console.log(`字符串 [] 是否是合法的括号序列：${validBrackets('[]')}`)
console.log(`字符串 ([)] 是否是合法的括号序列：${validBrackets('([)]')}`)
