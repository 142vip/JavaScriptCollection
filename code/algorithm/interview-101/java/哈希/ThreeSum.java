import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

/**
 * 三数之和
 * 思路：排序后固定第一个数，再用左右双指针寻找另外两个数，三数之和为 0 时记录并对左右去重，注意三处去重
 * 时间复杂度 O(n^2)，空间复杂度 O(n)
 */
public class ThreeSum {
    /**
     * 找出所有和为 0 且不重复的三元组
     */
    public static List<int[]> threeSum(int[] num) {
        int[] nums = Arrays.copyOf(num, num.length);
        Arrays.sort(nums);
        List<int[]> result = new ArrayList<>();
        for (int i = 0; i < nums.length - 2; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) {
                continue;
            }
            int left = i + 1;
            int right = nums.length - 1;
            while (left < right) {
                int sum = nums[i] + nums[left] + nums[right];
                if (sum == 0) {
                    result.add(new int[]{nums[i], nums[left], nums[right]});
                    while (left < right && nums[left] == nums[left + 1]) {
                        left += 1;
                    }
                    while (left < right && nums[right] == nums[right - 1]) {
                        right -= 1;
                    }
                    left += 1;
                    right -= 1;
                }
                else if (sum < 0) {
                    left += 1;
                }
                else {
                    right -= 1;
                }
            }
        }
        return result;
    }

    /**
     * 按 [[a, b, c], ...] 格式拼接三元组文本
     */
    private static String format(List<int[]> triples) {
        StringBuilder text = new StringBuilder();
        for (int i = 0; i < triples.size(); i++) {
            if (i > 0) {
                text.append(", ");
            }
            int[] triple = triples.get(i);
            text.append("[").append(triple[0]).append(", ").append(triple[1])
                    .append(", ").append(triple[2]).append("]");
        }
        return "[" + text + "]";
    }

    public static void main(String[] args) {
        System.out.println("所有和为 0 的三元组：" + format(threeSum(new int[]{-1, 0, 1, 2, -1, -4})));
        System.out.println("数组 [1, 2, 3] 中和为 0 的三元组：" + format(threeSum(new int[]{1, 2, 3})));
    }
}
