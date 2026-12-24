/**
 * 大小写互换
 * @param {string} char 单个字符
 * @returns {string} 转换后的字符
 */
function swapCase(char) {
  if (char >= 'A' && char <= 'Z')
    return char.toLowerCase()
  if (char >= 'a' && char <= 'z')
    return char.toUpperCase()
  return char
}

/**
 * 字符串变形
 * @param {string} s 只包含英文字符和空格的字符串
 * @returns {string} 单词逆序且大小写互换后的字符串
 */
export function transformString(s) {
  return s
    .split(' ')
    .map(word => [...word].map(swapCase).join(''))
    .reverse()
    .join(' ')
}
