import java.util.ArrayDeque;
import java.util.Deque;

/**
 * 用两个栈实现队列
 * 思路：入队压入入栈，出队或取队头时若出栈为空则把入栈元素依次倒入出栈，再从出栈弹出或取栈顶
 * 均摊时间复杂度 O(1)，空间复杂度 O(n)
 */
public class TwoStackQueue {
    private final Deque<Integer> inStack = new ArrayDeque<>();
    private final Deque<Integer> outStack = new ArrayDeque<>();

    /**
     * 入队
     */
    public void push(int value) {
        inStack.push(value);
    }

    /**
     * 出队
     */
    public int pop() {
        moveToOutStack();
        return outStack.pop();
    }

    /**
     * 查看队头元素
     */
    public int peek() {
        moveToOutStack();
        return outStack.peek();
    }

    /**
     * 队列是否为空
     */
    public boolean empty() {
        return inStack.isEmpty() && outStack.isEmpty();
    }

    /**
     * 出栈为空时，把入栈中的元素依次压入出栈
     */
    private void moveToOutStack() {
        if (outStack.isEmpty()) {
            while (!inStack.isEmpty()) {
                outStack.push(inStack.pop());
            }
        }
    }

    public static void main(String[] args) {
        TwoStackQueue queue = new TwoStackQueue();
        queue.push(1);
        queue.push(2);
        System.out.println("查看队头元素：" + queue.peek());
        System.out.println("出队元素：" + queue.pop());
        System.out.println("队列是否为空：" + queue.empty());
    }
}
