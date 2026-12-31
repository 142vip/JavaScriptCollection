/**
 * 包含 min 函数的栈
 * 思路：用辅助栈记录每个位置对应的当前最小值，push 和 pop 时同步维护，getMin 直接取辅助栈顶
 * push、pop、top、getMin 时间复杂度均为 O(1)，空间复杂度 O(n)
 */
public class MinStack {
    private static final int MAX_LENGTH = 100;
    private final int[] stack = new int[MAX_LENGTH];
    private final int[] minStack = new int[MAX_LENGTH];
    private int size = 0;

    /**
     * 入栈，同时把当前最小值压入辅助栈
     */
    public void push(int value) {
        int currentMin = size == 0 ? value : Math.min(minStack[size - 1], value);
        stack[size] = value;
        minStack[size] = currentMin;
        size++;
    }

    /**
     * 出栈，辅助栈同步弹出
     */
    public void pop() {
        if (size > 0) {
            size--;
        }
    }

    /**
     * 查看栈顶元素
     */
    public int top() {
        return stack[size - 1];
    }

    /**
     * 获取栈中最小元素
     */
    public int getMin() {
        return minStack[size - 1];
    }

    public static void main(String[] args) {
        MinStack stack = new MinStack();
        stack.push(-2);
        stack.push(0);
        stack.push(-3);
        System.out.println("当前最小元素：" + stack.getMin());
        stack.pop();
        System.out.println("弹出栈顶后的栈顶元素：" + stack.top());
        System.out.println("弹出后的最小元素：" + stack.getMin());
    }
}
