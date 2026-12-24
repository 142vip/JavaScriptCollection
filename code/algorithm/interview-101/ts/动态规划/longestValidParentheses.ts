/**
 * 最长的括号子串
 * @param s 只包含 '(' 和 ')' 的字符串
 * @returns 最长有效括号子串的长度
 */
export function longestValidParentheses(s: string): number {
  const stack: number[] = [-1]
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
