/**
 * 字符串的排列
 * @param {string} str 字符串
 * @returns {string[]} 所有不重复的排列（字典序）
 */
export function stringPermutation(str) {
  const chars = [...str].sort()
  const result = []
  if (chars.length === 0)
    return result
  const used = Array.from({ length: chars.length }, () => false)
  const path = []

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
