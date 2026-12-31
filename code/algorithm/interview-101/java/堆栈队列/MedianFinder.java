/**
 * 数据流中的中位数
 * 思路：维护一个有序数组，插入时用二分查找定位插入位置，奇数长度取中间元素，偶数长度取中间两个元素的平均值
 * 插入时间复杂度 O(n)，获取中位数时间复杂度 O(1)，空间复杂度 O(n)
 */
public class MedianFinder {
    private static final int MAX_LENGTH = 100;
    private final int[] nums = new int[MAX_LENGTH];
    private int length = 0;

    /**
     * 插入一个数字，保持数组有序
     */
    public void insert(int num) {
        int left = 0;
        int right = length;
        while (left < right) {
            int middle = (left + right) / 2;
            if (nums[middle] < num) {
                left = middle + 1;
            }
            else {
                right = middle;
            }
        }
        for (int i = length; i > left; i--) {
            nums[i] = nums[i - 1];
        }
        nums[left] = num;
        length++;
    }

    /**
     * 获取当前数据流的中位数
     */
    public double getMedian() {
        if (length == 0) {
            return 0;
        }
        if (length % 2 == 1) {
            return nums[(length - 1) / 2];
        }
        int middle = length / 2;
        return (nums[middle - 1] + nums[middle]) / 2.0;
    }

    /**
     * 格式化中位数：整数值去掉小数部分，否则保留小数
     */
    private static String format(double value) {
        long truncated = (long) value;
        if (value == truncated) {
            return String.valueOf(truncated);
        }
        return String.valueOf(value);
    }

    public static void main(String[] args) {
        MedianFinder finder = new MedianFinder();
        finder.insert(5);
        finder.insert(2);
        System.out.println("依次插入 5、2 后的中位数：" + format(finder.getMedian()));
        finder.insert(3);
        System.out.println("再插入 3 后的中位数：" + format(finder.getMedian()));
    }
}
