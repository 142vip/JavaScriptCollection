/**
 * 顺序查找（线性查找）
 * 思路：从数组首元素开始逐个比较关键字，命中就返回下标
 * 时间复杂度 O(n)，空间复杂度 O(1)，对有序性没有要求
 */
public class SequentialSearch {
    /**
     * 在数组中顺序查找目标关键字，返回下标，未找到返回 -1
     */
    public static int sequentialSearch(int[] a, int key) {
        for (int i = 0; i < a.length; i++) {
            if (a[i] == key) {
                return i; // 找到目标，返回下标
            }
        }
        return -1; // 遍历结束仍未找到
    }

    public static void main(String[] args) {
        int[] a = {7, 10, 13, 16, 19, 29, 32, 33, 37, 41, 43};
        int[] keys = {32, 11};
        for (int key : keys) {
            int pos = sequentialSearch(a, key);
            if (pos == -1) {
                System.out.println("查找 " + key + " 失败");
            }
            else {
                System.out.println("查找 " + key + " 成功，下标 " + pos);
            }
        }
    }
}
