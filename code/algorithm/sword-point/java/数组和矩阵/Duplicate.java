/**
 * 数组中重复的数字
 * 思路：元素取值在 0 ~ n-1，用一个标记数组记录是否出现过，第二次遇到即为重复
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */
public class Duplicate {
    /**
     * 找出数组中任意一个重复的数字
     * 输入不合法或没有重复时返回 -1
     */
    public static int duplicate(int[] numbers) {
        if (numbers == null || numbers.length == 0) {
            return -1;
        }
        int n = numbers.length;
        // 先校验元素范围是否合法
        for (int num : numbers) {
            if (num < 0 || num >= n) {
                return -1;
            }
        }
        boolean[] seen = new boolean[n];
        for (int num : numbers) {
            if (seen[num]) {
                return num;
            }
            seen[num] = true;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] numbers = {2, 3, 1, 0, 2, 5, 3};
        System.out.println("重复的数字：" + duplicate(numbers));
    }
}
