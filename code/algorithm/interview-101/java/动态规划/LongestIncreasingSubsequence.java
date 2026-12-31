/**
 * 最长上升子序列(一)
 * 思路：维护 tails 数组，tails[k] 表示长度为 k + 1 的递增子序列末尾最小值，遍历时二分查找替换位置
 * 时间复杂度 O(n log n)，空间复杂度 O(n)
 */
public class LongestIncreasingSubsequence {
    /**
     * 最长严格递增子序列的长度
     */
    public static int longestIncreasingSubsequence(int[] arr) {
        if (arr.length == 0) {
            return 0;
        }
        int[] tails = new int[arr.length];
        int size = 0;
        for (int i = 0; i < arr.length; i++) {
            int left = 0;
            int right = size;
            while (left < right) {
                int middle = (left + right) / 2;
                if (tails[middle] < arr[i]) {
                    left = middle + 1;
                }
                else {
                    right = middle;
                }
            }
            tails[left] = arr[i];
            if (left == size) {
                size++;
            }
        }
        return size;
    }

    public static void main(String[] args) {
        int[] data = {6, 3, 1, 5, 2, 3, 7};
        StringBuilder text = new StringBuilder();
        for (int i = 0; i < data.length; i++) {
            if (i > 0) {
                text.append(", ");
            }
            text.append(data[i]);
        }
        System.out.println("数组 [" + text + "] 的最长严格递增子序列长度：" + longestIncreasingSubsequence(data));
    }
}
