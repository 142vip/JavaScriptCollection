/**
 * 表达式求值（支持 + - * ( ) 与多位数）
 * 思路：递归下降解析，表达式拆成加减项，项拆成乘法因子，因子支持括号、负数与多位数
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 计算表达式字符串的值
 */
function evaluateExpression(expression: string): number {
  const expr: string = expression.replace(/\s+/g, '')
  const length: number = expr.length
  let index: number = 0

  /**
   * 解析加减表达式
   */
  function parseExpression(): number {
    let result: number = parseTerm()
    while (index < length && (expr[index] === '+' || expr[index] === '-')) {
      const operator: string = expr[index]
      index += 1
      const term: number = parseTerm()
      result = operator === '+' ? result + term : result - term
    }
    return result
  }

  /**
   * 解析乘法项
   */
  function parseTerm(): number {
    let result: number = parseFactor()
    while (index < length && expr[index] === '*') {
      index += 1
      result *= parseFactor()
    }
    return result
  }

  /**
   * 解析因子，支持括号、负号与多位数
   */
  function parseFactor(): number {
    if (expr[index] === '(') {
      index += 1
      const result: number = parseExpression()
      index += 1
      return result
    }
    if (expr[index] === '-') {
      index += 1
      return -parseFactor()
    }
    let number: number = 0
    while (index < length && expr[index] >= '0' && expr[index] <= '9') {
      number = number * 10 + Number(expr[index])
      index += 1
    }
    return number
  }

  return parseExpression()
}

console.log(`表达式 1+2*3 的计算结果：${evaluateExpression('1+2*3')}`)
console.log(`表达式 (2*(3-4))*5 的计算结果：${evaluateExpression('(2*(3-4))*5')}`)
console.log(`表达式 3+2*3*4-1 的计算结果：${evaluateExpression('3+2*3*4-1')}`)
