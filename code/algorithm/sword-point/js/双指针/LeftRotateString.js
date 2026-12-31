/**
 * 左旋转字符串
 * 思路：位移数先对长度取模，再从第 shift 个字符开始拼接到末尾，最后补上前面 shift 个字符
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 循环左移字符串 n 位
 * @param {string} str 原字符串
 * @param {number} n 左移位数
 * @returns {string} 左移后的字符串
 */
function leftRotateString(str, n) {
  if (!str)
    return ''
  const len = str.length
  const shift = ((n % len) + len) % len
  return str.slice(shift) + str.slice(0, shift)
}

console.log(`循环左移 3 位结果：${leftRotateString('abcXYZdef', 3)}`)
console.log(`位移超过长度结果：${leftRotateString('abcXYZdef', 10)}`)
