/**
 * 跳台阶
 * 思路：到达第 n 级台阶只能从第 n-1 级或第 n-2 级跳上来，跳法数满足 f(n) = f(n-1) + f(n-2)
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class JumpFloor {
    /**
     * 跳 n 级台阶的跳法数，每次可跳 1 级或 2 级
     */
    public static int jumpFloor(int number) {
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
        System.out.println("跳 4 级台阶的跳法数：" + jumpFloor(4));
    }
}
