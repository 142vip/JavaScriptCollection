import java.util.HashMap;
import java.util.Map;

/**
 * 两数之和
 * 思路：用哈希表记录已遍历数字及其下标，遍历时先查目标差值是否出现过，命中则返回两个数的 1 基下标
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */
public class TwoSum {
    /**
     * 找出数组中两数之和等于目标值的两个数下标（1 基，升序）
     */
    public static int[] twoSum(int[] numbers, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < numbers.length; i++) {
            Integer index = map.get(target - numbers[i]);
            if (index != null) {
                return new int[]{index + 1, i + 1};
            }
            map.put(numbers[i], i);
        }
        return new int[0];
    }

    public static void main(String[] args) {
        int[] indices = twoSum(new int[]{3, 2, 4}, 6);
        System.out.println("数组 [3, 2, 4] 中和为 6 的两个数下标：[" + indices[0] + ", " + indices[1] + "]");
    }
}
