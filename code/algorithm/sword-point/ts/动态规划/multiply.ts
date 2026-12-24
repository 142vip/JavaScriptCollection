/**
 * 构建乘积数组，B[i] 为 A 中除下标 i 外所有元素的乘积
 * @param A 正整数数组
 * @returns 乘积数组 B
 */
export function multiply(A: number[]): number[] {
  const length = A.length
  const B: number[] = Array.from({ length }, () => 1)
  // 先计算每个位置左侧所有元素的乘积
  let prefix = 1
  for (let i = 0; i < length; i++) {
    B[i] = prefix
    prefix *= A[i]
  }
  // 再乘以右侧所有元素的乘积
  let suffix = 1
  for (let i = length - 1; i >= 0; i--) {
    B[i] *= suffix
    suffix *= A[i]
  }
  return B
}
