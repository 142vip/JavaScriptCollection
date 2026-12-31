/**
 * 没有重复项数字的全排列
 * 思路：回溯枚举每个位置，跳过已使用的数字，选择后递归、返回时撤销选择
 * 时间复杂度 O(n!)，空间复杂度 O(n!)
 */

/**
 * 把二维数组格式化为 [[1, 2], [3, 4]] 形式的字符串
 * @param list 二维数组
 * @returns 格式化后的字符串
 */
function formatList(list: number[][]): string {
  return `[${list.map((item: number[]): string => `[${item.join(', ')}]`).join(', ')}]`
}

/**
 * 求不含重复数字数组的所有排列
 * @param nums 不含重复数字的数组
 * @returns 所有排列
 */
function permute(nums: number[]): number[][] {
  const result: number[][] = []
  const used: boolean[] = Array.from({ length: nums.length }, (): boolean => false)
  const path: number[] = []

  /**
   * 回溯枚举当前位置可以放置的数字
   */
  function backtrack(): void {
    if (path.length === nums.length) {
      result.push([...path])
      return
    }
    for (let i: number = 0; i < nums.length; i++) {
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

console.log(`数组 [1, 2, 3] 的所有排列：${formatList(permute([1, 2, 3]))}`)
