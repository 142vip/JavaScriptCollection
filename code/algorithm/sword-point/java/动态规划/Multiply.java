import java.util.Arrays;

/**
 * 构建乘积数组
 * 思路：先正向遍历求出每个位置左侧元素的乘积，再反向遍历乘上右侧元素的乘积，全程不使用除法
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */
public class Multiply {
    /**
     * 构建乘积数组，B[i] 为 A 中除下标 i 外所有元素的乘积
     */
    public static int[] multiply(int[] A) {
        int length = A.length;
        int[] B = new int[length];
        // 先计算每个位置左侧所有元素的乘积
        int prefix = 1;
        for (int i = 0; i < length; i++) {
            B[i] = prefix;
            prefix *= A[i];
        }
        // 再乘以右侧所有元素的乘积
        int suffix = 1;
        for (int i = length - 1; i >= 0; i--) {
            B[i] *= suffix;
            suffix *= A[i];
        }
        return B;
    }

    public static void main(String[] args) {
        int[] A = {1, 2, 3, 4, 5};
        System.out.println("乘积数组：" + Arrays.toString(multiply(A)));
    }
}
