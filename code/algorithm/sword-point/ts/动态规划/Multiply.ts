/**
 * 构建乘积数组
 * 思路：先正向遍历求出每个位置左侧元素的乘积，再反向遍历乘上右侧元素的乘积，全程不使用除法
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 构建乘积数组，B[i] 为 A 中除下标 i 外所有元素的乘积
 */
function multiply(A: number[]): number[] {
  const length: number = A.length
  const B: number[] = Array.from({ length }, () => 1)
  // 先计算每个位置左侧所有元素的乘积
  let prefix: number = 1
  for (let i: number = 0; i < length; i++) {
    B[i] = prefix
    prefix *= A[i]
  }
  // 再乘以右侧所有元素的乘积
  let suffix: number = 1
  for (let i: number = length - 1; i >= 0; i--) {
    B[i] *= suffix
    suffix *= A[i]
  }
  return B
}

console.log(`乘积数组：[${multiply([1, 2, 3, 4, 5]).join(', ')}]`)
