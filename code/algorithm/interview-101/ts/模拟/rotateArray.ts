/**
 * 数组翻转辅助函数
 * @param arr 数组
 * @param start 起始下标
 * @param end 结束下标
 */
function reverseRange(arr: number[], start: number, end: number): void {
  let left = start
  let right = end
  while (left < right) {
    const temp = arr[left]
    arr[left] = arr[right]
    arr[right] = temp
    left += 1
    right -= 1
  }
}

/**
 * 旋转数组
 * @param nums 原数组
 * @param k 向右旋转的位数
 * @returns 旋转后的新数组
 */
export function rotateArray(nums: number[], k: number): number[] {
  const n = nums.length
  if (n === 0)
    return []
  const step = k % n
  const result = [...nums]
  if (step === 0)
    return result
  reverseRange(result, 0, n - 1)
  reverseRange(result, 0, step - 1)
  reverseRange(result, step, n - 1)
  return result
}
