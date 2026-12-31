/**
 * 字符串变形
 * 思路：按空格拆分单词，对每个单词做大小写互换，再进行单词级别的反转并用空格拼接
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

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
 * 字符串变形：单词逆序且大小写互换
 * @param s 只包含英文字符和空格的字符串
 * @returns 变形后的字符串
 */
function transformString(s: string): string {
  return s
    .split(' ')
    .map((word: string): string => [...word].map(swapCase).join(''))
    .reverse()
    .join(' ')
}

console.log(`字符串 This is a sample 变形后的结果：${transformString('This is a sample')}`)
console.log(`字符串 Nowcoder 变形后的结果：${transformString('Nowcoder')}`)
