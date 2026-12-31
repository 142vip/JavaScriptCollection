import java.util.ArrayDeque;
import java.util.Deque;

/**
 * 用两个栈实现队列
 * 思路：入队压入入栈，出队时若出栈为空则把入栈元素依次倒入出栈，再从出栈弹出
 * 均摊时间复杂度 O(1)，空间复杂度 O(n)
 */
public class StackToQueue {
    /**
     * 用两个栈实现的队列
     */
    static class StackQueue {
        private final Deque<Integer> inStack = new ArrayDeque<>();
        private final Deque<Integer> outStack = new ArrayDeque<>();

        /**
         * 入队：压入入栈
         */
        void push(int value) {
            inStack.push(value);
        }

        /**
         * 出队：出栈为空时先倒入
         */
        int pop() {
            if (outStack.isEmpty()) {
                while (!inStack.isEmpty()) {
                    outStack.push(inStack.pop());
                }
            }
            return outStack.pop();
        }
    }

    public static void main(String[] args) {
        StackQueue queue = new StackQueue();
        queue.push(1);
        queue.push(2);
        int first = queue.pop();
        int second = queue.pop();
        System.out.println("出队元素：" + first + ", " + second);
    }
}
