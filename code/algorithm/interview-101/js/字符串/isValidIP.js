/**
 * 校验 IPv4 地址
 * @param {string} ip 待校验字符串
 * @returns {boolean} 是否是合法的 IPv4 地址
 */
function isValidIPv4(ip) {
  const parts = ip.split('.')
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
 * @param {string} ip 待校验字符串
 * @returns {boolean} 是否是合法的 IPv6 地址
 */
function isValidIPv6(ip) {
  const parts = ip.split(':')
  if (parts.length !== 8)
    return false
  for (const part of parts) {
    if (part.length === 0 || part.length > 4)
      return false
    for (const char of part) {
      const isDigit = char >= '0' && char <= '9'
      const isLower = char >= 'a' && char <= 'f'
      const isUpper = char >= 'A' && char <= 'F'
      if (!isDigit && !isLower && !isUpper)
        return false
    }
  }
  return true
}

/**
 * 验证 IP 地址
 * @param {string} ip 待校验字符串
 * @returns {string} 'IPv4'、'IPv6' 或 'Neither'
 */
export function isValidIP(ip) {
  if (ip.includes('.'))
    return isValidIPv4(ip) ? 'IPv4' : 'Neither'
  if (ip.includes(':'))
    return isValidIPv6(ip) ? 'IPv6' : 'Neither'
  return 'Neither'
}
