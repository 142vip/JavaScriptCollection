/**
 * 最长公共前缀
 * 思路：以第一个字符串作为初始前缀，依次和后面的每个字符串从左往右比较，不断截断前缀
 * 时间复杂度 O(mn)，空间复杂度 O(1)
 */

/**
 * 求字符串数组的最长公共前缀
 * @param strs 字符串数组
 * @returns 最长公共前缀，不存在返回空字符串
 */
function longestCommonPrefix(strs: string[]): string {
  if (strs.length === 0)
    return ''
  let prefix: string = strs[0]
  for (let i: number = 1; i < strs.length; i++) {
    let j: number = 0
    while (j < prefix.length && j < strs[i].length && prefix[j] === strs[i][j])
      j += 1
    prefix = prefix.slice(0, j)
    if (prefix.length === 0)
      break
  }
  return prefix
}

console.log(`字符串数组 ["abca", "abc", "abca", "abc", "abcc"] 的最长公共前缀：${longestCommonPrefix(['abca', 'abc', 'abca', 'abc', 'abcc'])}`)
console.log(`字符串数组 ["a"] 的最长公共前缀：${longestCommonPrefix(['a'])}`)
console.log(`字符串数组 ["flower", "flow", "flight"] 的最长公共前缀：${longestCommonPrefix(['flower', 'flow', 'flight'])}`)
