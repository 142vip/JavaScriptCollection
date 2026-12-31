/**
 * 左旋转字符串
 * 思路：位移数先对长度取模，再从第 shift 个字符开始截取到末尾，最后补上前面 shift 个字符
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */
public class LeftRotateString {
    /**
     * 循环左移字符串 n 位
     */
    public static String leftRotateString(String str, int n) {
        if (str == null || str.isEmpty()) {
            return "";
        }
        int len = str.length();
        int shift = ((n % len) + len) % len;
        return str.substring(shift) + str.substring(0, shift);
    }

    public static void main(String[] args) {
        System.out.println("循环左移 3 位结果：" + leftRotateString("abcXYZdef", 3));
        System.out.println("位移超过长度结果：" + leftRotateString("abcXYZdef", 10));
    }
}
