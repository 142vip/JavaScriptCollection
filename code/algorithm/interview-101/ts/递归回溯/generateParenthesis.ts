/**
 * 括号生成
 * @param n 括号对数
 * @returns 所有有效的括号组合
 */
export function generateParenthesis(n: number): string[] {
  const result: string[] = []

  function backtrack(current: string, open: number, close: number): void {
    if (current.length === n * 2) {
      result.push(current)
      return
    }
    if (open < n)
      backtrack(`${current}(`, open + 1, close)
    if (close < open)
      backtrack(`${current})`, open, close + 1)
  }

  backtrack('', 0, 0)
  return result
}
