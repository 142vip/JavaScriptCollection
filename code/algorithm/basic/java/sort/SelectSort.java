import java.util.Arrays;

/**
 * 简单选择排序
 * 思路：每趟从未排序区间中找出最小元素，与区间首元素交换
 * 时间复杂度 O(n^2)，空间复杂度 O(1)，不稳定排序
 */
public class SelectSort {
    /**
     * 对数组做简单选择排序
     */
    public static void selectSort(int[] a) {
        int n = a.length;
        for (int i = 0; i < n - 1; i++) {
            int minIndex = i; // 记录本轮最小元素的下标
            for (int j = i + 1; j < n; j++) {
                if (a[j] < a[minIndex]) {
                    minIndex = j;
                }
            }
            if (minIndex != i) {
                int temp = a[i];
                a[i] = a[minIndex];
                a[minIndex] = temp;
            }
        }
    }

    public static void main(String[] args) {
        int[] a = {49, 38, 65, 97, 76, 13, 27, 49};
        selectSort(a);
        System.out.println("数组 [49, 38, 65, 97, 76, 13, 27, 49] 排序后的结果：" + Arrays.toString(a));
    }
}
