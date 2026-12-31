/**
 * 比较版本号
 * 思路：按点号切分版本号，逐段转成整数比较，缺失的段按 0 处理
 * 时间复杂度 O(n + m)，空间复杂度 O(n + m)
 */

/**
 * 比较两个版本号
 */
function compareVersion(version1: string, version2: string): number {
  const parts1: string[] = version1.split('.')
  const parts2: string[] = version2.split('.')
  const maxLen: number = Math.max(parts1.length, parts2.length)

  for (let i: number = 0; i < maxLen; i++) {
    const num1: number = i < parts1.length ? Number.parseInt(parts1[i], 10) : 0
    const num2: number = i < parts2.length ? Number.parseInt(parts2[i], 10) : 0
    if (num1 > num2)
      return 1
    if (num1 < num2)
      return -1
  }
  return 0
}

console.log(`比较 1.02 与 1.2：${compareVersion('1.02', '1.2')}`)
console.log(`比较 1.2 与 1.10：${compareVersion('1.2', '1.10')}`)
console.log(`比较 2.1 与 1.9：${compareVersion('2.1', '1.9')}`)
