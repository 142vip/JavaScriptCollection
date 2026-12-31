/**
 * 括号生成
 * 思路：回溯构造括号字符串，左括号数量小于 n 时可以加左括号，右括号数量小于左括号数量时可以加右括号
 * 时间复杂度 O(2^n)，空间复杂度 O(n)
 */

/**
 * 生成所有由 n 对括号组成的合法组合
 * @param n 括号对数
 * @returns 所有有效的括号组合
 */
function generateParenthesis(n: number): string[] {
  const result: string[] = []

  /**
   * 回溯构造括号字符串
   * @param current 当前已构造的字符串
   * @param open 已使用的左括号数量
   * @param close 已使用的右括号数量
   */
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

const valid: string[] = generateParenthesis(3)
console.log(`n = 3 时生成的所有合法括号组合：[${valid.map((item: string): string => `"${item}"`).join(', ')}]`)
