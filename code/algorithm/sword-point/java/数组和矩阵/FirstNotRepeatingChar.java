/**
 * 第一个只出现一次的字符
 * 思路：先用计数数组统计每个字符出现的次数，再从头找到第一个计数为 1 的位置
 * 时间复杂度 O(n)，空间复杂度 O(1)（字符集固定）
 */
public class FirstNotRepeatingChar {
    /**
     * 找到第一个只出现一次的字符的位置，不存在时返回 -1
     */
    public static int firstNotRepeatingChar(String str) {
        if (str == null || str.isEmpty()) {
            return -1;
        }
        int[] counts = new int[256];
        for (int i = 0; i < str.length(); i++) {
            counts[str.charAt(i)]++;
        }
        for (int i = 0; i < str.length(); i++) {
            if (counts[str.charAt(i)] == 1) {
                return i;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        System.out.println("第一个只出现一次的字符位置：" + firstNotRepeatingChar("google"));
    }
}
