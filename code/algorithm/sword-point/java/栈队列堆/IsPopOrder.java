/**
 * 栈的压入、弹出序列
 * 思路：按压入顺序依次入栈，若栈顶等于弹出序列当前元素就持续弹出，最后看弹出序列是否全部匹配
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */
public class IsPopOrder {
    /**
     * 判断弹出序列是否合法
     */
    public static boolean isPopOrder(int[] pushSequence, int[] popSequence) {
        if (pushSequence.length != popSequence.length) {
            return false;
        }
        int[] stack = new int[pushSequence.length];
        int top = -1;
        int popIndex = 0;
        for (int value : pushSequence) {
            stack[++top] = value;
            // 栈顶等于出栈序列当前元素时持续弹出
            while (top >= 0 && popIndex < popSequence.length && stack[top] == popSequence[popIndex]) {
                top--;
                popIndex++;
            }
        }
        return popIndex == popSequence.length;
    }

    public static void main(String[] args) {
        int[] pushSequence = {1, 2, 3, 4, 5};
        int[] validPop = {4, 5, 3, 2, 1};
        int[] invalidPop = {4, 3, 5, 1, 2};
        System.out.println("弹出序列 [4, 5, 3, 2, 1] 是否合法：" + isPopOrder(pushSequence, validPop));
        System.out.println("弹出序列 [4, 3, 5, 1, 2] 是否合法：" + isPopOrder(pushSequence, invalidPop));
    }
}
