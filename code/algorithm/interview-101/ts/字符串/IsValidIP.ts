/**
 * 验证 IP 地址
 * 思路：按分隔符分别校验，包含 . 时按 IPv4 校验 4 段十进制数，包含 : 时按 IPv6 校验 8 段十六进制数
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 校验 IPv4 地址
 * @param ip 待校验字符串
 * @returns 是否是合法的 IPv4 地址
 */
function isValidIPv4(ip: string): boolean {
  const parts: string[] = ip.split('.')
  if (parts.length !== 4)
    return false
  for (const part of parts) {
    if (part.length === 0 || part.length > 3)
      return false
    if (part.length > 1 && part[0] === '0')
      return false
    for (const char of part) {
      if (char < '0' || char > '9')
        return false
    }
    if (Number(part) > 255)
      return false
  }
  return true
}

/**
 * 校验 IPv6 地址
 * @param ip 待校验字符串
 * @returns 是否是合法的 IPv6 地址
 */
function isValidIPv6(ip: string): boolean {
  const parts: string[] = ip.split(':')
  if (parts.length !== 8)
    return false
  for (const part of parts) {
    if (part.length === 0 || part.length > 4)
      return false
    for (const char of part) {
      const isDigit: boolean = char >= '0' && char <= '9'
      const isLower: boolean = char >= 'a' && char <= 'f'
      const isUpper: boolean = char >= 'A' && char <= 'F'
      if (!isDigit && !isLower && !isUpper)
        return false
    }
  }
  return true
}

/**
 * 验证 IP 地址
 * @param ip 待校验字符串
 * @returns 'IPv4'、'IPv6' 或 'Neither'
 */
function isValidIP(ip: string): string {
  if (ip.includes('.'))
    return isValidIPv4(ip) ? 'IPv4' : 'Neither'
  if (ip.includes(':'))
    return isValidIPv6(ip) ? 'IPv6' : 'Neither'
  return 'Neither'
}

console.log(`字符串 202.205.10.1 的 IP 类型：${isValidIP('202.205.10.1')}`)
console.log(`字符串 2001:db8:85a3:0:0:8A2E:370:7334 的 IP 类型：${isValidIP('2001:db8:85a3:0:0:8A2E:370:7334')}`)
console.log(`字符串 256.256.256.256 的 IP 类型：${isValidIP('256.256.256.256')}`)
