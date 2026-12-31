/**
 * 最长的括号子串
 * 思路：栈中存放下标，初始压入 -1 作为哨兵，遇到左括号入栈，遇到右括号出栈，栈空时压入当前位置，否则用当前位置减去栈顶得到有效括号长度
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 最长有效括号子串的长度
 * @param {string} s 只包含 '(' 和 ')' 的字符串
 * @returns {number} 最长有效括号子串的长度
 */
function longestValidParentheses(s) {
  const stack = [-1]
  let max = 0
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(') {
      stack.push(i)
    }
    else {
      stack.pop()
      if (stack.length === 0)
        stack.push(i)
      else
        max = Math.max(max, i - stack[stack.length - 1])
    }
  }
  return max
}

console.log(`最长有效括号子串长度：${longestValidParentheses('(()')}`)
