import java.util.Arrays;

/**
 * 打家劫舍(二)
 * 思路：首尾相连成环，分别计算不偷第一个房间和不偷最后一个房间两种情况的最大金额，取较大者
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class RobII {
    /**
     * 线性排列房间能偷到的最大金额
     */
    private static int robLinear(int[] nums) {
        int previous = 0;
        int current = 0;
        for (int num : nums) {
            int next = Math.max(current, previous + num);
            previous = current;
            current = next;
        }
        return current;
    }

    /**
     * 环形排列房间能偷到的最大金额
     */
    public static int robII(int[] nums) {
        int length = nums.length;
        if (length == 0) {
            return 0;
        }
        if (length == 1) {
            return nums[0];
        }
        return Math.max(robLinear(Arrays.copyOfRange(nums, 1, length)),
                robLinear(Arrays.copyOfRange(nums, 0, length - 1)));
    }

    public static void main(String[] args) {
        System.out.println("环形打家劫舍的最大金额（[2, 3, 2]）：" + robII(new int[]{2, 3, 2}));
        System.out.println("环形打家劫舍的最大金额（[1, 2, 3, 1]）：" + robII(new int[]{1, 2, 3, 1}));
    }
}
