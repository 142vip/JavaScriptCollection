/**
 * 表达式求值，支持 + - * ( ) 与多位数
 * @param {string} expression 表达式字符串
 * @returns {number} 计算结果
 */
export function evaluateExpression(expression) {
  const expr = expression.replace(/\s+/g, '')
  const length = expr.length
  let index = 0

  function parseExpression() {
    let result = parseTerm()
    while (index < length && (expr[index] === '+' || expr[index] === '-')) {
      const operator = expr[index]
      index += 1
      const term = parseTerm()
      result = operator === '+' ? result + term : result - term
    }
    return result
  }

  function parseTerm() {
    let result = parseFactor()
    while (index < length && expr[index] === '*') {
      index += 1
      result *= parseFactor()
    }
    return result
  }

  function parseFactor() {
    if (expr[index] === '(') {
      index += 1
      const result = parseExpression()
      index += 1
      return result
    }
    if (expr[index] === '-') {
      index += 1
      return -parseFactor()
    }
    let number = 0
    while (index < length && expr[index] >= '0' && expr[index] <= '9') {
      number = number * 10 + Number(expr[index])
      index += 1
    }
    return number
  }

  return parseExpression()
}
