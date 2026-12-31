/**
 * 不用加减乘除做加法
 * 思路：异或得到不进位的结果，与运算再左移一位得到进位，循环相加直到进位为 0
 * 时间复杂度 O(1)，空间复杂度 O(1)
 */
public class Add {
    /**
     * 不使用四则运算求两数之和
     */
    public static int add(int num1, int num2) {
        int a = num1;
        int b = num2;
        // 循环直到不再产生进位
        while (b != 0) {
            // 不进位的加法结果
            int sum = a ^ b;
            // 进位结果需要左移一位
            int carry = (a & b) << 1;
            a = sum;
            b = carry;
        }
        return a;
    }

    public static void main(String[] args) {
        System.out.println("3 + 5 的结果：" + add(3, 5));
    }
}
