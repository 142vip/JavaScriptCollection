import java.util.Arrays;

/**
 * 二路归并排序
 * 思路：分治，先递归排好左右两个子区间，再把两个有序区间合并成一个有序区间
 * 时间复杂度 O(n log n)，空间复杂度 O(n)，稳定排序
 */
public class MergeSort {
    /**
     * 合并 a[low..mid] 与 a[mid + 1..high]，结果写回 a
     */
    private static void merge(int[] a, int[] tmp, int low, int mid, int high) {
        int i = low;
        int j = mid + 1;
        int k = low;
        while (i <= mid && j <= high) {
            if (a[i] <= a[j]) {
                tmp[k++] = a[i++]; // 相等时先取左边，保证稳定
            }
            else {
                tmp[k++] = a[j++];
            }
        }
        while (i <= mid) {
            tmp[k++] = a[i++];
        }
        while (j <= high) {
            tmp[k++] = a[j++];
        }
        for (int t = low; t <= high; t++) {
            a[t] = tmp[t];
        }
    }

    /**
     * 对区间 a[low..high] 做归并排序
     */
    private static void mergeSortRange(int[] a, int[] tmp, int low, int high) {
        if (low >= high) {
            return;
        }
        int mid = low + (high - low) / 2;
        mergeSortRange(a, tmp, low, mid);
        mergeSortRange(a, tmp, mid + 1, high);
        merge(a, tmp, low, mid, high);
    }

    /**
     * 对数组做归并排序
     */
    public static void mergeSort(int[] a) {
        int[] tmp = new int[a.length];
        mergeSortRange(a, tmp, 0, a.length - 1);
    }

    public static void main(String[] args) {
        int[] a = {49, 38, 65, 97, 76, 13, 27, 49};
        mergeSort(a);
        System.out.println("数组 [49, 38, 65, 97, 76, 13, 27, 49] 排序后的结果：" + Arrays.toString(a));
    }
}
