import java.util.Arrays;

/**
 * 堆排序
 * 思路：先自底向上建成大根堆，再反复把堆顶最大值换到未排序区间末尾，并对堆顶做向下调整
 * 时间复杂度 O(n log n)，空间复杂度 O(1)，不稳定排序
 */
public class HeapSort {
    /**
     * 向下调整：把 a[k] 下沉到合适的位置，n 为当前堆的大小
     */
    private static void siftDown(int[] a, int k, int n) {
        int temp = a[k];
        for (int i = 2 * k + 1; i < n; i = 2 * i + 1) {
            // 选出左右孩子中较大的一个
            if (i + 1 < n && a[i + 1] > a[i]) {
                i++;
            }
            if (temp >= a[i]) {
                break; // 父结点已经不小于孩子，调整结束
            }
            a[k] = a[i]; // 较大孩子上移
            k = i;
        }
        a[k] = temp;
    }

    /**
     * 对数组做堆排序
     */
    public static void heapSort(int[] a) {
        int n = a.length;
        // 建大根堆：从最后一个非叶结点开始自底向上调整
        for (int i = n / 2 - 1; i >= 0; i--) {
            siftDown(a, i, n);
        }
        // 每趟把堆顶最大值换到未排序区间末尾，再调整剩余元素
        for (int i = n - 1; i > 0; i--) {
            int temp = a[0];
            a[0] = a[i];
            a[i] = temp;
            siftDown(a, 0, i);
        }
    }

    public static void main(String[] args) {
        int[] a = {49, 38, 65, 97, 76, 13, 27, 49};
        heapSort(a);
        System.out.println("数组 [49, 38, 65, 97, 76, 13, 27, 49] 排序后的结果：" + Arrays.toString(a));
    }
}
