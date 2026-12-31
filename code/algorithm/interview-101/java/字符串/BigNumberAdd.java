/**
 * 大数加法
 * 思路：从两个字符串的末尾逐位相加并处理进位，最后把结果反转
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */
public class BigNumberAdd {
    /**
     * 计算两个非负整数字符串的和
     */
    public static String bigNumberAdd(String s, String t) {
        int i = s.length() - 1;
        int j = t.length() - 1;
        int carry = 0;
        StringBuilder digits = new StringBuilder();
        while (i >= 0 || j >= 0 || carry > 0) {
            int digitS = i >= 0 ? s.charAt(i) - '0' : 0;
            int digitT = j >= 0 ? t.charAt(j) - '0' : 0;
            int sum = digitS + digitT + carry;
            digits.append(sum % 10);
            carry = sum / 10;
            i--;
            j--;
        }
        if (digits.length() == 0) {
            return "0";
        }
        return digits.reverse().toString();
    }

    public static void main(String[] args) {
        System.out.println("字符串 1 与 99 相加的结果：" + bigNumberAdd("1", "99"));
        System.out.println("字符串 0 与 0 相加的结果：" + bigNumberAdd("0", "0"));
        System.out.println("字符串 99999999999999999999 与 1 相加的结果：" + bigNumberAdd("99999999999999999999", "1"));
    }
}
