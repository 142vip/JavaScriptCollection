/**
 * 矩形覆盖
 * 思路：第一块竖着放时剩下 2×(n-1) 区域，横着放时剩下 2×(n-2) 区域，方法数为两者之和
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class RectCover {
    /**
     * 用 n 个 2×1 小矩形覆盖 2×n 大矩形的方法数
     */
    public static int rectCover(int number) {
        if (number <= 0) {
            return 0;
        }
        if (number <= 2) {
            return number;
        }
        int prev = 1;
        int curr = 2;
        for (int i = 3; i <= number; i++) {
            int next = prev + curr;
            prev = curr;
            curr = next;
        }
        return curr;
    }

    public static void main(String[] args) {
        System.out.println("覆盖 2×3 矩形的方法数：" + rectCover(3));
    }
}
