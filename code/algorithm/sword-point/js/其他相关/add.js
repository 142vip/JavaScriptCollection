/**
 * 不使用四则运算求两数之和
 * @param {number} num1 第一个整数
 * @param {number} num2 第二个整数
 * @returns {number} 两数之和
 */
export function add(num1, num2) {
  let a = num1
  let b = num2
  // 循环直到不再产生进位
  while (b !== 0) {
    // 不进位的加法结果
    const sum = a ^ b
    // 进位结果需要左移一位
    const carry = (a & b) << 1
    a = sum
    b = carry
  }
  return a
}
