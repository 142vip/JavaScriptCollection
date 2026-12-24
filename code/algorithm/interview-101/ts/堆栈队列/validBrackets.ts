/**
 * 有效括号序列
 * @param s 只包含 ()[]{} 的字符串
 * @returns 是否是合法的括号序列
 */
export function validBrackets(s: string): boolean {
  const pairs: Record<string, string> = {
    ')': '(',
    ']': '[',
    '}': '{',
  }
  const stack: string[] = []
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
