/**
 * 数字在升序数组中出现的次数
 * 思路：分别二分查找第一个大于等于 k 和第一个大于 k 的位置，两者相减就是出现次数
 * 时间复杂度 O(log n)，空间复杂度 O(1)
 */
public class GetNumberOfK {
    /**
     * 查找第一个大于 target 的下标
     */
    static int upperBound(int[] data, int target) {
        int left = 0;
        int right = data.length;
        while (left < right) {
            int mid = left + (right - left) / 2;
            if (data[mid] <= target) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }
        return left;
    }

    /**
     * 统计数字 k 在升序数组中出现的次数
     */
    public static int getNumberOfK(int[] data, int k) {
        if (data.length == 0) {
            return 0;
        }
        // 大于 k 的位置减去大于等于 k 的位置，就是 k 的个数
        return upperBound(data, k) - upperBound(data, k - 1);
    }

    public static void main(String[] args) {
        int[] data = {1, 2, 3, 3, 3, 3, 4, 5};
        System.out.println("3 出现的次数：" + getNumberOfK(data, 3));
    }
}
