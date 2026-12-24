/**
 * 最长公共子序列
 * @param s1 字符串一
 * @param s2 字符串二
 * @returns 最长公共子序列，不存在则返回 '-1'
 */
export function longestCommonSubsequence(s1: string, s2: string): string {
  const m = s1.length
  const n = s2.length
  const dp = Array.from({ length: m + 1 }, () => Array.from({ length: n + 1 }, () => 0))
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (s1[i - 1] === s2[j - 1])
        dp[i][j] = dp[i - 1][j - 1] + 1
      else
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1])
    }
  }
  if (dp[m][n] === 0)
    return '-1'
  let i = m
  let j = n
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
