/**
 * 翻转单词顺序列
 * 思路：去掉首尾空格后按连续空白切分单词，反转单词数组再用单个空格拼接
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 翻转句子中的单词顺序
 * @param {string} str 原句子
 * @returns {string} 翻转后的句子
 */
function reverseSentence(str) {
  return str.trim().split(/\s+/).reverse().join(' ')
}

console.log(`翻转结果：${reverseSentence('student. a am I')}`)
console.log(`多空格结果：${reverseSentence('  hello   world  ')}`)
