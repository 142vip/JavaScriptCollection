/**
 * 没有重复项数字的全排列
 * @param nums 不含重复数字的数组
 * @returns 所有排列
 */
export function permute(nums: number[]): number[][] {
  const result: number[][] = []
  const used = Array.from({ length: nums.length }, () => false)
  const path: number[] = []

  function backtrack(): void {
    if (path.length === nums.length) {
      result.push([...path])
      return
    }
    for (let i = 0; i < nums.length; i++) {
      if (used[i])
        continue
      used[i] = true
      path.push(nums[i])
      backtrack()
      path.pop()
      used[i] = false
    }
  }

  backtrack()
  return result
}
