/**
 * 反转字符串
 * 思路：将字符串转成字符数组，使用左右双指针交换首尾字符后向中间收缩
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */
public class ReverseString {
    /**
     * 反转字符串
     */
    public static String reverseString(String s) {
        char[] chars = s.toCharArray();
        int left = 0;
        int right = chars.length - 1;
        while (left < right) {
            char temp = chars[left];
            chars[left] = chars[right];
            chars[right] = temp;
            left += 1;
            right -= 1;
        }
        return new String(chars);
    }

    public static void main(String[] args) {
        System.out.println("字符串 hello 反转后的结果：" + reverseString("hello"));
    }
}
