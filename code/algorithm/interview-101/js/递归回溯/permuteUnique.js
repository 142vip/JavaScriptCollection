/**
 * 有重复项数字的全排列
 * @param {number[]} nums 可能包含重复数字的数组
 * @returns {number[][]} 去重后的所有排列
 */
export function permuteUnique(nums) {
  const sorted = [...nums].sort((a, b) => a - b)
  const result = []
  const used = Array.from({ length: sorted.length }, () => false)
  const path = []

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
