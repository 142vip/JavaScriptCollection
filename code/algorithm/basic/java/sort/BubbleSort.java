import java.util.Arrays;

/**
 * 冒泡排序
 * 思路：相邻元素两两比较，逆序就交换，每趟把当前区间最大的元素冒到末尾，某一趟没有发生交换就提前结束
 * 时间复杂度 O(n^2)，最好 O(n)，空间复杂度 O(1)，稳定排序
 */
public class BubbleSort {
    /**
     * 对数组做冒泡排序
     */
    public static void bubbleSort(int[] a) {
        int n = a.length;
        for (int i = 0; i < n - 1; i++) {
            boolean swapped = false;
            // 末尾 i 个元素已经排好，只需比较前 n - 1 - i 个
            for (int j = 0; j < n - 1 - i; j++) {
                if (a[j] > a[j + 1]) {
                    int temp = a[j];
                    a[j] = a[j + 1];
                    a[j + 1] = temp;
                    swapped = true;
                }
            }
            // 本趟一次交换都没有，说明序列已经有序，提前退出
            if (!swapped) {
                break;
            }
        }
    }

    public static void main(String[] args) {
        int[] a = {49, 38, 65, 97, 76, 13, 27, 49};
        bubbleSort(a);
        System.out.println("数组 [49, 38, 65, 97, 76, 13, 27, 49] 排序后的结果：" + Arrays.toString(a));
    }
}
