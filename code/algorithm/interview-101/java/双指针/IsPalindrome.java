/**
 * 判断是否为回文字符串
 * 思路：先过滤掉非字母数字字符并统一转为小写，再用左右双指针向中间比较
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */
public class IsPalindrome {
    /**
     * 判断字符串是否为回文
     */
    public static boolean isPalindrome(String s) {
        StringBuilder filtered = new StringBuilder();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (Character.isLetterOrDigit(c)) {
                filtered.append(Character.toLowerCase(c));
            }
        }
        int left = 0;
        int right = filtered.length() - 1;
        while (left < right) {
            if (filtered.charAt(left) != filtered.charAt(right)) {
                return false;
            }
            left++;
            right--;
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println("字符串 A man, a plan, a canal: Panama 是否是回文字符串："
                + isPalindrome("A man, a plan, a canal: Panama"));
        System.out.println("字符串 race a car 是否是回文字符串：" + isPalindrome("race a car"));
    }
}
