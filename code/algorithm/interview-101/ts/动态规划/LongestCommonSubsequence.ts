/**
 * 最长公共子序列
 * 思路：dp[i][j] 表示 s1 前 i 个字符与 s2 前 j 个字符的最长公共子序列长度，填表后从右下角回溯出具体子序列
 * 时间复杂度 O(m * n)，空间复杂度 O(m * n)
 */

/**
 * 最长公共子序列
 */
function longestCommonSubsequence(s1: string, s2: string): string {
  const m: number = s1.length
  const n: number = s2.length
  const dp: number[][] = Array.from({ length: m + 1 }, (): number[] => Array.from({ length: n + 1 }, (): number => 0))
  for (let i: number = 1; i <= m; i++) {
    for (let j: number = 1; j <= n; j++) {
      if (s1[i - 1] === s2[j - 1])
        dp[i][j] = dp[i - 1][j - 1] + 1
      else
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1])
    }
  }
  if (dp[m][n] === 0)
    return '-1'
  let i: number = m
  let j: number = n
  const chars: string[] = []
  while (i > 0 && j > 0) {
    if (s1[i - 1] === s2[j - 1]) {
      chars.push(s1[i - 1])
      i -= 1
      j -= 1
    }
    else if (dp[i - 1][j] >= dp[i][j - 1]) {
      i -= 1
    }
    else {
      j -= 1
    }
  }
  return chars.reverse().join('')
}

console.log(`最长公共子序列：${longestCommonSubsequence('abcde', 'ace')}`)
console.log(`最长公共子序列（无公共部分）：${longestCommonSubsequence('abc', 'def')}`)
