/**
 * 将字符串中的空格替换为 %20
 * @param s 原字符串
 * @returns 替换后的字符串
 */
export function replaceSpace(s: string): string {
  return s.split(' ').join('%20')
}
