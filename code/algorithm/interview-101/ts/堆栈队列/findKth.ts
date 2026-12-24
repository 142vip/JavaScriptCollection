/**
 * 快排划分，返回基准元素的最终下标
 * @param nums 数组
 * @param left 左边界
 * @param right 右边界
 * @returns 基准下标
 */
function partition(nums: number[], left: number, right: number): number {
  const pivot = nums[right]
  let store = left
  for (let i = left; i < right; i++) {
    if (nums[i] < pivot) {
      const temp = nums[i]
      nums[i] = nums[store]
      nums[store] = temp
      store += 1
    }
  }
  const temp = nums[store]
  nums[store] = nums[right]
  nums[right] = temp
  return store
}

/**
 * 寻找第 K 大
 * @param a 数组
 * @param n 数组长度
 * @param K 第 K 大
 * @returns 第 K 大的元素
 */
export function findKth(a: number[], n: number, K: number): number {
  const nums = a.slice(0, n)
  const target = n - K
  let left = 0
  let right = n - 1
  while (left <= right) {
    const pivotIndex = partition(nums, left, right)
    if (pivotIndex === target)
      return nums[pivotIndex]
    if (pivotIndex < target)
      left = pivotIndex + 1
    else
      right = pivotIndex - 1
  }
  return -1
}
