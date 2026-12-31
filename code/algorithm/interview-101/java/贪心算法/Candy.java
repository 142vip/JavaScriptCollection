import java.util.Arrays;

/**
 * 分糖果问题
 * 思路：两次贪心遍历，从左往右保证左邻居约束，从右往左保证右邻居约束，每个位置取两侧约束的较大值
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */
public class Candy {
    /**
     * 计算最少需要的糖果数量
     */
    public static int candy(int[] arr) {
        int n = arr.length;
        if (n == 0) {
            return 0;
        }
        int[] left = new int[n];
        int[] right = new int[n];
        Arrays.fill(left, 1);
        Arrays.fill(right, 1);
        for (int i = 1; i < n; i++) {
            if (arr[i] > arr[i - 1]) {
                left[i] = left[i - 1] + 1;
            }
        }
        for (int i = n - 2; i >= 0; i--) {
            if (arr[i] > arr[i + 1]) {
                right[i] = right[i + 1] + 1;
            }
        }
        int result = 0;
        for (int i = 0; i < n; i++) {
            result += Math.max(left[i], right[i]);
        }
        return result;
    }

    public static void main(String[] args) {
        System.out.println("孩子得分为 [1, 1, 2] 时最少需要的糖果数量：" + candy(new int[]{1, 1, 2}));
        System.out.println("孩子得分为 [1, 0, 2] 时最少需要的糖果数量：" + candy(new int[]{1, 0, 2}));
    }
}
