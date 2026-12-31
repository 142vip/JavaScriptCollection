/**
 * 数字字符串转化成 IP 地址
 * 思路：回溯枚举每段 1~3 位数字，剪枝处理剩余长度不足或超出、前导零以及大于 255 的情况，切满 4 段且用完字符时收集结果
 * 时间复杂度 O(3^4)，空间复杂度 O(4)
 */

/**
 * 求数字字符串对应的所有合法 IP 地址
 */
function restoreIpAddresses(nums: string): string[] {
  const result: string[] = []
  const segments: string[] = []

  function backtrack(start: number): void {
    if (segments.length === 4) {
      if (start === nums.length)
        result.push(segments.join('.'))
      return
    }
    for (let length: number = 1; length <= 3 && start + length <= nums.length; length++) {
      if (nums.length - (start + length) > (4 - segments.length - 1) * 3)
        continue
      if (length > 1 && nums[start] === '0')
        break
      const segment: string = nums.slice(start, start + length)
      if (Number(segment) > 255)
        break
      segments.push(segment)
      backtrack(start + length)
      segments.pop()
    }
  }

  backtrack(0)
  return result
}

console.log(`合法 IP 地址：[${restoreIpAddresses('25525511135').join(', ')}]`)
