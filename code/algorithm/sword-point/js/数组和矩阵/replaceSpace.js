/**
 * 将字符串中的空格替换为 %20
 * @param {string} s 原字符串
 * @returns {string} 替换后的字符串
 */
export function replaceSpace(s) {
  return s.split(' ').join('%20')
}
