import java.util.Arrays;

/**
 * 把数组排成最小的数
 * 思路：自定义排序规则，若 a+b 的字典序小于 b+a，则 a 排在 b 前面，排序后依次拼接
 * 时间复杂度 O(n log n)，空间复杂度 O(n)
 */
public class PrintMinNumber {
    /**
     * 把数组中的数字拼接成最小的数
     */
    public static String printMinNumber(int[] numbers) {
        String[] parts = new String[numbers.length];
        for (int i = 0; i < numbers.length; i++) {
            parts[i] = String.valueOf(numbers[i]);
        }
        // 拼接后字典序小的排在前面
        Arrays.sort(parts, (a, b) -> (a + b).compareTo(b + a));
        StringBuilder builder = new StringBuilder();
        for (String part : parts) {
            builder.append(part);
        }
        return builder.toString();
    }

    public static void main(String[] args) {
        System.out.println("最小拼接数字：" + printMinNumber(new int[]{3, 32, 321}));
    }
}
