/**
 * 字符串的排列
 * 思路：把字符串按「有重复项全排列」处理，先排序让相同字符相邻，回溯时跳过同一层重复字符
 * 时间复杂度 O(n! × n)，空间复杂度 O(n!)
 */

/**
 * 求字符串的所有不重复排列
 * @param {string} str 字符串
 * @returns {string[]} 所有不重复的排列（字典序）
 */
function stringPermutation(str) {
  const chars = [...str].sort()
  const result = []
  if (chars.length === 0)
    return result
  const used = Array.from({ length: chars.length }, () => false)
  const path = []

  /**
   * 回溯枚举当前位置可以放置的字符
   */
  function backtrack() {
    if (path.length === chars.length) {
      result.push(path.join(''))
      return
    }
    for (let i = 0; i < chars.length; i++) {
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

const permutations = stringPermutation('aab')
console.log(`字符串 aab 的所有不重复排列：[${permutations.map(item => `"${item}"`).join(', ')}]`)
