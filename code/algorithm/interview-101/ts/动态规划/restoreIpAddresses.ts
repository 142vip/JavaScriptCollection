/**
 * 数字字符串转化成 IP 地址
 * @param nums 数字字符串
 * @returns 所有合法的 IP 地址
 */
export function restoreIpAddresses(nums: string): string[] {
  const result: string[] = []
  const segments: string[] = []

  function backtrack(start: number): void {
    if (segments.length === 4) {
      if (start === nums.length)
        result.push(segments.join('.'))
      return
    }
    for (let length = 1; length <= 3 && start + length <= nums.length; length++) {
      if (nums.length - (start + length) > (4 - segments.length - 1) * 3)
        continue
      if (length > 1 && nums[start] === '0')
        break
      const segment = nums.slice(start, start + length)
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
