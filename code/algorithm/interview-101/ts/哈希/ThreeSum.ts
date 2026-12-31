/**
 * 三数之和
 * 思路：排序后固定第一个数，再用左右双指针寻找另外两个数，三数之和为 0 时记录并对左右去重，注意三处去重
 * 时间复杂度 O(n^2)，空间复杂度 O(n)
 */

/**
 * 找出所有和为 0 且不重复的三元组
 */
function threeSum(num: number[]): number[][] {
  const nums: number[] = [...num].sort((a, b): number => a - b)
  const result: number[][] = []
  for (let i: number = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1])
      continue
    let left: number = i + 1
    let right: number = nums.length - 1
    while (left < right) {
      const sum: number = nums[i] + nums[left] + nums[right]
      if (sum === 0) {
        result.push([nums[i], nums[left], nums[right]])
        while (left < right && nums[left] === nums[left + 1])
          left += 1
        while (left < right && nums[right] === nums[right - 1])
          right -= 1
        left += 1
        right -= 1
      }
      else if (sum < 0) {
        left += 1
      }
      else {
        right -= 1
      }
    }
  }
  return result
}

const first: number[][] = threeSum([-1, 0, 1, 2, -1, -4])
const firstText: string = first.map((triple): string => `[${triple.join(', ')}]`).join(', ')
console.log(`所有和为 0 的三元组：[${firstText}]`)
const second: number[][] = threeSum([1, 2, 3])
const secondText: string = second.map((triple): string => `[${triple.join(', ')}]`).join(', ')
console.log(`数组 [1, 2, 3] 中和为 0 的三元组：[${secondText}]`)
