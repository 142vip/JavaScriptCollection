/**
 * 数据流中的中位数
 * 思路：维护一个有序数组，插入时用二分查找定位位置再后移插入，取中位数时按奇偶长度直接计算
 * 插入时间复杂度 O(n)，取中位数 O(1)，空间复杂度 O(n)
 */
public class InsertAndGetMedian {
    /**
     * 数据流中的中位数
     */
    static class MedianFinder {
        private final int[] nums = new int[100];
        private int size = 0;

        /**
         * 读入一个整数，用二分查找定位插入位置
         */
        void insert(int num) {
            int low = 0;
            int high = size;
            while (low < high) {
                int mid = (low + high) >> 1;
                if (nums[mid] < num) {
                    low = mid + 1;
                } else {
                    high = mid;
                }
            }
            // 从插入位置开始把后面的元素整体后移
            for (int i = size; i > low; i--) {
                nums[i] = nums[i - 1];
            }
            nums[low] = num;
            size++;
        }

        /**
         * 获取当前数据流的中位数
         */
        double getMedian() {
            if (size == 0) {
                return 0;
            }
            int mid = size >> 1;
            if (size % 2 == 1) {
                return nums[mid];
            }
            return (nums[mid - 1] + nums[mid]) / 2.0;
        }
    }

    /**
     * 中位数只可能是整数或 x.5，整数值去掉小数部分
     */
    private static String formatMedian(double value) {
        long truncated = (long) value;
        if (value == truncated) {
            return String.valueOf(truncated);
        }
        return truncated + ".5";
    }

    public static void main(String[] args) {
        MedianFinder finder = new MedianFinder();
        finder.insert(5);
        System.out.println("读入 5 后中位数：" + formatMedian(finder.getMedian()));
        finder.insert(2);
        System.out.println("读入 2 后中位数：" + formatMedian(finder.getMedian()));
        finder.insert(4);
        System.out.println("读入 4 后中位数：" + formatMedian(finder.getMedian()));
    }
}
