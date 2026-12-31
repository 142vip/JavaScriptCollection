/**
 * 字符串的排列
 * 思路：把字符串按「有重复项全排列」处理，先排序让相同字符相邻，回溯时跳过同一层重复字符
 * 时间复杂度 O(n! × n)，空间复杂度 O(n!)
 */

/**
 * 求字符串的所有不重复排列
 * @param str 字符串
 * @returns 所有不重复的排列（字典序）
 */
function stringPermutation(str: string): string[] {
  const chars: string[] = [...str].sort()
  const result: string[] = []
  if (chars.length === 0)
    return result
  const used: boolean[] = Array.from({ length: chars.length }, (): boolean => false)
  const path: string[] = []

  /**
   * 回溯枚举当前位置可以放置的字符
   */
  function backtrack(): void {
    if (path.length === chars.length) {
      result.push(path.join(''))
      return
    }
    for (let i: number = 0; i < chars.length; i++) {
      if (used[i])
        continue
      if (i > 0 && chars[i] === chars[i - 1] && !used[i - 1])
        continue
      used[i] = true
      path.push(chars[i])
      backtrack()
      path.pop()
      used[i] = false
    }
  }

  backtrack()
  return result
}

const permutations: string[] = stringPermutation('aab')
console.log(`字符串 aab 的所有不重复排列：[${permutations.map((item: string): string => `"${item}"`).join(', ')}]`)
