/**
 * KMP 模式匹配
 * 思路：先求模式串的 next 数组，记录每个位置失配时下一次与主串比较的位置，匹配时失配只回退模式串指针，主串指针不回溯
 * 为贴合教材，字符串下标从 1 开始，返回主串中第一次匹配的 1-based 位置，未匹配返回 0
 * 时间复杂度 O(n + m)，空间复杂度 O(m)，n 为主串长度，m 为模式串长度
 */

/**
 * 求 next 数组：next[j] 表示第 j 个字符失配时，下一次与主串比较的位置
 * @param pattern 模式串
 * @returns next 数组，下标从 1 开始，next[0] 占位不用
 */
function buildNext(pattern: string): number[] {
  const m: number = pattern.length
  const next: number[] = Array.from({ length: m + 1 }, () => 0)
  next[1] = 0
  let j: number = 1 // 当前已匹配到的位置
  let k: number = 0 // 当前最长相等前后缀长度
  while (j < m) {
    // 下标从 1 开始，pattern[j - 1] 即教材中的第 j 个字符
    if (k === 0 || pattern[j - 1] === pattern[k - 1]) {
      j++
      k++
      next[j] = k
    }
    else {
      k = next[k] // 前后缀无法继续延长，回退到更短的候选
    }
  }
  return next
}

/**
 * KMP 匹配：返回模式串第一次出现的位置（1-based），未匹配返回 0
 * @param text 主串
 * @param pattern 模式串
 * @param next 模式串的 next 数组
 * @returns 匹配位置（1-based），未匹配返回 0
 */
function indexKMP(text: string, pattern: string, next: number[]): number {
  const n: number = text.length
  const m: number = pattern.length
  let i: number = 1 // 主串指针
  let j: number = 1 // 模式串指针
  while (i <= n && j <= m) {
    if (j === 0 || text[i - 1] === pattern[j - 1]) {
      i++
      j++
    }
    else {
      j = next[j] // 只回退模式串指针，主串指针不动
    }
  }
  return j > m ? i - m : 0
}

const pattern: string = 'abaabc'
const text: string = 'ababaabaabc'
const next: number[] = buildNext(pattern)

console.log(`next 数组：${next.slice(1).join(' ')}`)
console.log(`匹配位置：${indexKMP(text, pattern, next)}`)
