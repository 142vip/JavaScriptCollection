/**
 * 替换空格
 * 思路：按字符遍历，遇到空格追加 %20，其余字符原样追加
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 将字符串中的空格替换为 %20
 */
function replaceSpace(s: string): string {
  return s.split(' ').join('%20')
}

console.log(`替换后的字符串：${replaceSpace('We Are Happy')}`)
