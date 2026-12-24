/**
 * 比较两个版本号
 * @param {string} version1 版本号1
 * @param {string} version2 版本号2
 * @returns {number} version1 大于返回 1，小于返回 -1，相等返回 0
 */
export function compareVersion(version1, version2) {
  const parts1 = version1.split('.')
  const parts2 = version2.split('.')
  const maxLen = Math.max(parts1.length, parts2.length)

  for (let i = 0; i < maxLen; i++) {
    const num1 = i < parts1.length ? Number.parseInt(parts1[i], 10) : 0
    const num2 = i < parts2.length ? Number.parseInt(parts2[i], 10) : 0
    if (num1 > num2)
      return 1
    if (num1 < num2)
      return -1
  }
  return 0
}
