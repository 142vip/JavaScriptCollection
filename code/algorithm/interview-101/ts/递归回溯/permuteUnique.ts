/**
 * 有重复项数字的全排列
 * @param nums 可能包含重复数字的数组
 * @returns 去重后的所有排列
 */
export function permuteUnique(nums: number[]): number[][] {
  const sorted = [...nums].sort((a, b) => a - b)
  const result: number[][] = []
  const used = Array.from({ length: sorted.length }, () => false)
  const path: number[] = []

  function backtrack(): void {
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
