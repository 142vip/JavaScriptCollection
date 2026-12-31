import java.util.Arrays;

/**
 * 折半插入排序
 * 思路：在有序区里用折半查找定位插入位置，再把插入点之后的元素统一后移一位
 * 时间复杂度 O(n^2)（比较次数降为 O(n log n)，移动次数仍是 O(n^2)），空间复杂度 O(1)，稳定排序
 */
public class BinaryInsertSort {
    /**
     * 对数组做折半插入排序
     */
    public static void binaryInsertSort(int[] a) {
        int n = a.length;
        for (int i = 1; i < n; i++) {
            int temp = a[i];
            int low = 0;
            int high = i - 1;
            // 折半查找第一个大于 temp 的位置
            while (low <= high) {
                int mid = low + (high - low) / 2;
                if (a[mid] > temp) {
                    high = mid - 1; // 插入点在左半区
                }
                else {
                    low = mid + 1; // 相等时向右，保证相等元素顺序不变
                }
            }
            // 插入点之后的元素统一后移一位
            for (int j = i - 1; j >= low; j--) {
                a[j + 1] = a[j];
            }
            a[low] = temp;
        }
    }

    public static void main(String[] args) {
        int[] a = {49, 38, 65, 97, 76, 13, 27, 49};
        binaryInsertSort(a);
        System.out.println("数组 [49, 38, 65, 97, 76, 13, 27, 49] 排序后的结果：" + Arrays.toString(a));
    }
}
