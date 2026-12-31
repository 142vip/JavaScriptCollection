/**
 * 有重复项数字的全排列
 * 思路：先排序让相同数字相邻，回溯时同一层跳过与前一个相同且前一个未使用的数字，完成去重
 * 时间复杂度 O(n! × n)，空间复杂度 O(n!)
 */

/**
 * 把二维数组格式化为 [[1, 2], [3, 4]] 形式的字符串
 * @param {number[][]} list 二维数组
 * @returns {string} 格式化后的字符串
 */
function formatList(list) {
  return `[${list.map(item => `[${item.join(', ')}]`).join(', ')}]`
}

/**
 * 求可能包含重复数字数组的所有不重复排列
 * @param {number[]} nums 可能包含重复数字的数组
 * @returns {number[][]} 去重后的所有排列
 */
function permuteUnique(nums) {
  const sorted = [...nums].sort((a, b) => a - b)
  const result = []
  const used = Array.from({ length: sorted.length }, () => false)
  const path = []

  /**
   * 回溯枚举当前位置可以放置的数字
   */
  function backtrack() {
    if (path.length === sorted.length) {
      result.push([...path])
      return
    }
    for (let i = 0; i < sorted.length; i++) {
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
