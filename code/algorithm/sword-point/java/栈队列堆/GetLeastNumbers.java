import java.util.Arrays;

/**
 * 最小的 k 个数
 * 思路：复制一份数组升序排序后取前 k 个，不修改原数组
 * 时间复杂度 O(n log n)，空间复杂度 O(n)
 */
public class GetLeastNumbers {
    /**
     * 找出数组中最小的 k 个数（升序返回）
     */
    public static int[] getLeastNumbers(int[] input, int k) {
        if (input == null || input.length == 0 || k <= 0) {
            return new int[0];
        }
        int[] sorted = input.clone();
        Arrays.sort(sorted);
        return Arrays.copyOf(sorted, Math.min(k, sorted.length));
    }

    public static void main(String[] args) {
        int[] input = {4, 5, 1, 6, 2, 7, 3, 8};
        System.out.println("最小的 4 个数：" + Arrays.toString(getLeastNumbers(input, 4)));
    }
}
