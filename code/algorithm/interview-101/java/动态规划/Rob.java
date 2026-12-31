/**
 * 打家劫舍(一)
 * 思路：dp[i] 表示偷到第 i 个房间时的最大金额，等于不偷当前房间与偷当前房间加前前个房间最大值中的较大者，用滚动变量优化空间
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class Rob {
    /**
     * 线性排列房间能偷到的最大金额
     */
    public static int rob(int[] nums) {
        int previous = 0;
        int current = 0;
        for (int num : nums) {
            int next = Math.max(current, previous + num);
            previous = current;
            current = next;
        }
        return current;
    }

    public static void main(String[] args) {
        int[] nums = {2, 7, 9, 3, 1};
        System.out.println("打家劫舍的最大金额：" + rob(nums));
    }
}
