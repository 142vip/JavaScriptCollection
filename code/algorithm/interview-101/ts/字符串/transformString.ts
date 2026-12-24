/**
 * 大小写互换
 * @param char 单个字符
 * @returns 转换后的字符
 */
function swapCase(char: string): string {
  if (char >= 'A' && char <= 'Z')
    return char.toLowerCase()
  if (char >= 'a' && char <= 'z')
    return char.toUpperCase()
  return char
}

/**
 * 字符串变形
 * @param s 只包含英文字符和空格的字符串
 * @returns 单词逆序且大小写互换后的字符串
 */
export function transformString(s: string): string {
  return s
    .split(' ')
    .map(word => [...word].map(swapCase).join(''))
    .reverse()
    .join(' ')
}
