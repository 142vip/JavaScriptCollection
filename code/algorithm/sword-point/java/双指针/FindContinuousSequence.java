import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

/**
 * 和为 S 的连续正数序列
 * 思路：滑动窗口记录 [left, right] 的和，和偏小右指针右移，和偏大左指针右移，相等时收集序列
 * 时间复杂度 O(n)，空间复杂度 O(n)（存放结果）
 */
public class FindContinuousSequence {
    /**
     * 找出所有和为 sum 的连续正数序列
     */
    public static int[][] findContinuousSequence(int sum) {
        List<int[]> result = new ArrayList<>();
        int limit = (sum + 1) / 2;
        int left = 1;
        int right = 2;
        int current = left + right;

        while (left <= limit) {
            if (current == sum) {
                int[] sequence = new int[right - left + 1];
                for (int i = 0; i < sequence.length; i++) {
                    sequence[i] = left + i;
                }
                result.add(sequence);
                current -= left;
                left++;
            } else if (current < sum) {
                right++;
                current += right;
            } else {
                current -= left;
                left++;
            }
        }
        return result.toArray(new int[0][]);
    }

    public static void main(String[] args) {
        System.out.println("和为 15 的连续序列：" + Arrays.deepToString(findContinuousSequence(15)));
    }
}
