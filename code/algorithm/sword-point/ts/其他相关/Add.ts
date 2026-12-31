/**
 * 不用加减乘除做加法
 * 思路：异或得到不进位的结果，与运算再左移一位得到进位，循环相加直到进位为 0
 * 时间复杂度 O(1)，空间复杂度 O(1)
 */

/**
 * 不使用四则运算求两数之和
 */
function add(num1: number, num2: number): number {
  let a = num1
  let b = num2
  // 循环直到不再产生进位
  while (b !== 0) {
    // 不进位的加法结果
    const sum: number = a ^ b
    // 进位结果需要左移一位
    const carry: number = (a & b) << 1
    a = sum
    b = carry
  }
  return a
}

console.log(`3 + 5 的结果：${add(3, 5)}`)
