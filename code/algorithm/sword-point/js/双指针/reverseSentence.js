/**
 * 翻转句子中的单词顺序
 * @param {string} str 原句子
 * @returns {string} 翻转后的句子
 */
export function reverseSentence(str) {
  return str.trim().split(/\s+/).reverse().join(' ')
}
