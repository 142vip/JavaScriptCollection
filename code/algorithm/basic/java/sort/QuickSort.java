import java.util.Arrays;

/**
 * 快速排序
 * 思路：取区间首元素为基准，右边找小于基准的填到左边空位，左边找大于基准的填到右边空位，
 * 两个指针相遇处就是基准的最终位置，再递归处理左右子区间
 * 时间复杂度 O(n log n)，最坏 O(n^2)，空间复杂度 O(log n)，不稳定排序
 */
public class QuickSort {
    /**
     * 一次划分：返回基准元素的最终下标
     */
    private static int partition(int[] a, int low, int high) {
        int pivot = a[low]; // 暂存基准，a[low] 位置空出
        while (low < high) {
            // 从右往左找第一个小于基准的元素
            while (low < high && a[high] >= pivot) {
                high--;
            }
            a[low] = a[high];
            // 从左往右找第一个大于基准的元素
            while (low < high && a[low] <= pivot) {
                low++;
            }
            a[high] = a[low];
        }
        a[low] = pivot; // 基准归位
        return low;
    }

    /**
     * 对区间 a[low..high] 做快速排序
     */
    private static void quickSortRange(int[] a, int low, int high) {
        if (low < high) {
            int pos = partition(a, low, high);
            quickSortRange(a, low, pos - 1);
            quickSortRange(a, pos + 1, high);
        }
    }

    /**
     * 对数组做快速排序
     */
    public static void quickSort(int[] a) {
        quickSortRange(a, 0, a.length - 1);
    }

    public static void main(String[] args) {
        int[] a = {49, 38, 65, 97, 76, 13, 27, 49};
        quickSort(a);
        System.out.println("数组 [49, 38, 65, 97, 76, 13, 27, 49] 排序后的结果：" + Arrays.toString(a));
    }
}
