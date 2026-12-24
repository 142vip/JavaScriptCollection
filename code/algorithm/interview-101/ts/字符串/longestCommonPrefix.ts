/**
 * 最长公共前缀
 * @param strs 字符串数组
 * @returns 最长公共前缀，不存在返回空字符串
 */
export function longestCommonPrefix(strs: string[]): string {
  if (strs.length === 0)
    return ''
  let prefix = strs[0]
  for (let i = 1; i < strs.length; i++) {
    let j = 0
    while (j < prefix.length && j < strs[i].length && prefix[j] === strs[i][j])
      j += 1
    prefix = prefix.slice(0, j)
    if (prefix.length === 0)
      break
  }
  return prefix
}
