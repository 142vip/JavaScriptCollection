import java.util.Arrays;

/**
 * 希尔排序
 * 思路：按增量 gap 把元素分组，各组内做插入排序，再不断缩小 gap 直到 1
 * 时间复杂度取决于增量序列，平均约 O(n^1.3)，空间复杂度 O(1)，不稳定排序
 */
public class ShellSort {
    /**
     * 对数组做希尔排序
     */
    public static void shellSort(int[] a) {
        int n = a.length;
        for (int gap = n / 2; gap > 0; gap /= 2) {
            // 对相隔 gap 的元素组成的分组分别做插入排序
            for (int i = gap; i < n; i++) {
                int temp = a[i];
                int j = i;
                while (j >= gap && a[j - gap] > temp) {
                    a[j] = a[j - gap]; // 同组中较大的元素后移 gap 位
                    j -= gap;
                }
                a[j] = temp;
            }
        }
    }

    public static void main(String[] args) {
        int[] a = {49, 38, 65, 97, 76, 13, 27, 49};
        shellSort(a);
        System.out.println("数组 [49, 38, 65, 97, 76, 13, 27, 49] 排序后的结果：" + Arrays.toString(a));
    }
}
