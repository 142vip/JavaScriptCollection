/**
 * 翻转句子中的单词顺序
 * @param str 原句子
 * @returns 翻转后的句子
 */
export function reverseSentence(str: string): string {
  return str.trim().split(/\s+/).reverse().join(' ')
}
