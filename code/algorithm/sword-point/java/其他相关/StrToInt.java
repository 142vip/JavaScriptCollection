/**
 * 把字符串转换成整数
 * 思路：跳过前导空格和符号位后逐字符解析，遇到非法字符停止，累加过程中判断 32 位溢出
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class StrToInt {
    /**
     * 把字符串转换成整数
     */
    public static int strToInt(String s) {
        final int INT_MAX_VALUE = 2147483647;
        final int INT_MIN_VALUE = -2147483648;
        int index = 0;
        int sign = 1;
        long result = 0;
        int length = s.length();

        // 跳过前导空格
        while (index < length && s.charAt(index) == ' ') {
            index++;
        }
        // 处理符号位
        if (index < length && (s.charAt(index) == '+' || s.charAt(index) == '-')) {
            sign = s.charAt(index) == '-' ? -1 : 1;
            index++;
        }
        while (index < length) {
            char current = s.charAt(index);
            // 非数字字符停止解析
            if (current < '0' || current > '9') {
                break;
            }
            result = result * 10 + (current - '0');
            // 及时处理溢出
            if (sign == 1 && result > INT_MAX_VALUE) {
                return INT_MAX_VALUE;
            }
            if (sign == -1 && -result < INT_MIN_VALUE) {
                return INT_MIN_VALUE;
            }
            index++;
        }
        return (int)(sign * result);
    }

    public static void main(String[] args) {
        System.out.println("\"1a33\" 转换结果：" + strToInt("1a33"));
        System.out.println("\"+2147483647\" 转换结果：" + strToInt("+2147483647"));
    }
}
