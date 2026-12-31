/**
 * 验证 IP 地址
 * 思路：按分隔符分别校验，包含 . 时按 IPv4 校验 4 段十进制数，包含 : 时按 IPv6 校验 8 段十六进制数
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class IsValidIP {
    /**
     * 校验 IPv4 地址
     */
    private static boolean isValidIPv4(String ip) {
        String[] parts = ip.split("\\.", -1);
        if (parts.length != 4) {
            return false;
        }
        for (String part : parts) {
            if (part.length() == 0 || part.length() > 3) {
                return false;
            }
            if (part.length() > 1 && part.charAt(0) == '0') {
                return false;
            }
            for (int i = 0; i < part.length(); i++) {
                char c = part.charAt(i);
                if (c < '0' || c > '9') {
                    return false;
                }
            }
            if (Integer.parseInt(part) > 255) {
                return false;
            }
        }
        return true;
    }

    /**
     * 校验 IPv6 地址
     */
    private static boolean isValidIPv6(String ip) {
        String[] parts = ip.split(":", -1);
        if (parts.length != 8) {
            return false;
        }
        for (String part : parts) {
            if (part.length() == 0 || part.length() > 4) {
                return false;
            }
            for (int i = 0; i < part.length(); i++) {
                char c = part.charAt(i);
                boolean isDigit = c >= '0' && c <= '9';
                boolean isLower = c >= 'a' && c <= 'f';
                boolean isUpper = c >= 'A' && c <= 'F';
                if (!isDigit && !isLower && !isUpper) {
                    return false;
                }
            }
        }
        return true;
    }

    /**
     * 验证 IP 地址，返回 IPv4、IPv6 或 Neither
     */
    public static String isValidIP(String ip) {
        if (ip.contains(".")) {
            return isValidIPv4(ip) ? "IPv4" : "Neither";
        }
        if (ip.contains(":")) {
            return isValidIPv6(ip) ? "IPv6" : "Neither";
        }
        return "Neither";
    }

    public static void main(String[] args) {
        System.out.println("字符串 202.205.10.1 的 IP 类型：" + isValidIP("202.205.10.1"));
        System.out.println("字符串 2001:db8:85a3:0:0:8A2E:370:7334 的 IP 类型：" + isValidIP("2001:db8:85a3:0:0:8A2E:370:7334"));
        System.out.println("字符串 256.256.256.256 的 IP 类型：" + isValidIP("256.256.256.256"));
    }
}
