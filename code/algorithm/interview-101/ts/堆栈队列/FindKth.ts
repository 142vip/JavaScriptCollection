/**
 * 寻找第 K 大
 * 思路：快排划分思想做快速选择，把第 K 大转换为第 n - K 小的目标下标，每次划分后只进入目标下标所在的一侧
 * 平均时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 快排划分，返回基准元素的最终下标
 */
function partition(nums: number[], left: number, right: number): number {
  const pivot: number = nums[right]
  let store: number = left
  for (let i: number = left; i < right; i++) {
    if (nums[i] < pivot) {
      const temp: number = nums[i]
      nums[i] = nums[store]
      nums[store] = temp
      store += 1
    }
  }
  const temp: number = nums[store]
  nums[store] = nums[right]
  nums[right] = temp
  return store
}

/**
 * 寻找数组中第 K 大的元素
 */
function findKth(a: number[], n: number, k: number): number {
  const nums: number[] = a.slice(0, n)
  const target: number = n - k
  let left: number = 0
  let right: number = n - 1
  while (left <= right) {
    const pivotIndex: number = partition(nums, left, right)
    if (pivotIndex === target)
      return nums[pivotIndex]
    if (pivotIndex < target)
      left = pivotIndex + 1
    else
      right = pivotIndex - 1
  }
  return -1
}

console.log(`数组 [1, 3, 5, 2, 2] 中第 3 大的元素：${findKth([1, 3, 5, 2, 2], 5, 3)}`)
