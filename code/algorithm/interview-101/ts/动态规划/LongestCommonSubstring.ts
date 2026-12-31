/**
 * 最长公共子串
 * 思路：dp[i][j] 表示以 str1 第 i 个字符和 str2 第 j 个字符结尾的最长公共子串长度，字符相同时由左上方加一得到并记录最大值与结束位置
 * 时间复杂度 O(m * n)，空间复杂度 O(m * n)
 */

/**
 * 最长公共子串
 */
function longestCommonSubstring(str1: string, str2: string): string {
  const m: number = str1.length
  const n: number = str2.length
  const dp: number[][] = Array.from({ length: m + 1 }, (): number[] => Array.from({ length: n + 1 }, (): number => 0))
  let maxLength: number = 0
  let endIndex: number = 0
  for (let i: number = 1; i <= m; i++) {
    for (let j: number = 1; j <= n; j++) {
      if (str1[i - 1] === str2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1
        if (dp[i][j] > maxLength) {
          maxLength = dp[i][j]
          endIndex = i
        }
      }
    }
  }
  if (maxLength === 0)
    return '-1'
  return str1.slice(endIndex - maxLength, endIndex)
}

console.log(`最长公共子串：${longestCommonSubstring('abcde', 'bcd')}`)
console.log(`最长公共子串（无公共部分）：${longestCommonSubstring('abc', 'xyz')}`)
