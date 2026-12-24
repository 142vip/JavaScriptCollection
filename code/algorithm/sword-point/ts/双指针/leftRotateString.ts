/**
 * 循环左移字符串 n 位
 * @param str 原字符串
 * @param n 左移位数
 * @returns 左移后的字符串
 */
export function leftRotateString(str: string, n: number): string {
  if (!str)
    return ''
  const len = str.length
  const shift = ((n % len) + len) % len
  return str.slice(shift) + str.slice(0, shift)
}
