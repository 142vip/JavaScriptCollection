/**
 * 最小花费爬楼梯
 * 思路：到达第 i 级台阶的花费等于到达前两级台阶的较小花费加上当前台阶代价，用滚动变量维护
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class MinCostClimbingStairs {
    /**
     * 最小花费爬楼梯
     */
    public static int minCostClimbingStairs(int[] cost) {
        int length = cost.length;
        int previous2 = 0;
        int previous1 = 0;
        for (int i = 2; i <= length; i++) {
            int current = Math.min(previous1 + cost[i - 1], previous2 + cost[i - 2]);
            previous2 = previous1;
            previous1 = current;
        }
        return previous1;
    }

    public static void main(String[] args) {
        int[] cost = {10, 15, 20};
        System.out.println("爬楼梯的最小花费：" + minCostClimbingStairs(cost));
    }
}
