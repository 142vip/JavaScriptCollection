/**
 * 有重复项数字的全排列
 * 思路：先排序让相同数字相邻，回溯时同一层跳过与前一个相同且前一个未使用的数字，完成去重
 * 时间复杂度 O(n! × n)，空间复杂度 O(n!)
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
 * 求可能包含重复数字数组的所有不重复排列
 * @param nums 可能包含重复数字的数组
 * @returns 去重后的所有排列
 */
function permuteUnique(nums: number[]): number[][] {
  const sorted: number[] = [...nums].sort((a: number, b: number): number => a - b)
  const result: number[][] = []
  const used: boolean[] = Array.from({ length: sorted.length }, (): boolean => false)
  const path: number[] = []

  /**
   * 回溯枚举当前位置可以放置的数字
   */
  function backtrack(): void {
    if (path.length === sorted.length) {
      result.push([...path])
      return
    }
    for (let i: number = 0; i < sorted.length; i++) {
      if (used[i])
        continue
      if (i > 0 && sorted[i] === sorted[i - 1] && !used[i - 1])
        continue
      used[i] = true
      path.push(sorted[i])
      backtrack()
      path.pop()
      used[i] = false
    }
  }

  backtrack()
  return result
}

console.log(`数组 [1, 1, 2] 的所有不重复排列：${formatList(permuteUnique([1, 1, 2]))}`)
