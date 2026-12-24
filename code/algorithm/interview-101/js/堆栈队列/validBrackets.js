/**
 * 有效括号序列
 * @param {string} s 只包含 ()[]{} 的字符串
 * @returns {boolean} 是否是合法的括号序列
 */
export function validBrackets(s) {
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
