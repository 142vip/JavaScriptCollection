/**
 * 折半查找（二分查找）
 * 思路：要求顺序存储且关键字有序，每次取区间中点比较，排除一半元素
 * 时间复杂度 O(log n)，空间复杂度 O(1)
 */
public class BinarySearch {
    /**
     * 在升序数组中折半查找目标关键字，返回下标，未找到返回 -1
     */
    public static int binarySearch(int[] a, int key) {
        int low = 0;
        int high = a.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2; // 防止 low + high 相加溢出
            if (a[mid] == key) {
                return mid;
            }
            if (a[mid] > key) {
                high = mid - 1; // 目标在左半区
            }
            else {
                low = mid + 1; // 目标在右半区
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] a = {7, 10, 13, 16, 19, 29, 32, 33, 37, 41, 43};
        int[] keys = {32, 11};
        for (int key : keys) {
            int pos = binarySearch(a, key);
            if (pos == -1) {
                System.out.println("查找 " + key + " 失败");
            }
            else {
                System.out.println("查找 " + key + " 成功，下标 " + pos);
            }
        }
    }
}
