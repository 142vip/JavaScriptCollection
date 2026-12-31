/**
 * 连续子数组的最大和
 * 思路：动态规划，currentSum 表示以当前元素结尾的子数组最大和，为负贡献时从当前元素重新开始
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class FindGreatestSumOfSubArray {
    /**
     * 求连续子数组的最大和
     */
    public static int findGreatestSumOfSubArray(int[] array) {
        if (array.length == 0) {
            return 0;
        }
        // 初始值取第一个元素，数组全为负数时也正确
        int maxSum = array[0];
        int currentSum = array[0];
        for (int i = 1; i < array.length; i++) {
            // 前面累计为负贡献时，从当前元素重新开始
            currentSum = Math.max(array[i], currentSum + array[i]);
            maxSum = Math.max(maxSum, currentSum);
        }
        return maxSum;
    }

    public static void main(String[] args) {
        int[] array = {1, -2, 3, 10, -4, 7, 2, -5};
        System.out.println("连续子数组的最大和：" + findGreatestSumOfSubArray(array));
    }
}
