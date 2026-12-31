/**
 * 包含 min 函数的栈
 * 思路：用辅助栈记录每个位置对应的当前最小值，push 和 pop 时同步维护，getMin 直接取辅助栈顶
 * push、pop、top、getMin 时间复杂度均为 O(1)，空间复杂度 O(n)
 */
public class GetMinInJSStack {
    /**
     * 包含 min 函数的栈
     */
    static class MinStack {
        private final int[] stack = new int[100];
        private final int[] minStack = new int[100];
        private int size = 0;

        /**
         * 压栈，同时把当前最小值压入辅助栈
         */
        void push(int node) {
            int currentMin = size == 0 ? node : Math.min(minStack[size - 1], node);
            stack[size] = node;
            minStack[size] = currentMin;
            size++;
        }

        /**
         * 弹栈，辅助栈同步弹出
         */
        int pop() {
            size--;
            return stack[size];
        }

        /**
         * 获取栈顶元素
         */
        int top() {
            return stack[size - 1];
        }

        /**
         * 获取栈中最小元素，空栈时返回 0
         */
        int getMin() {
            return size == 0 ? 0 : minStack[size - 1];
        }
    }

    public static void main(String[] args) {
        MinStack stack = new MinStack();
        stack.push(3);
        stack.push(4);
        stack.push(2);
        System.out.println("当前最小值：" + stack.getMin());
        System.out.println("弹出栈顶：" + stack.pop());
        System.out.println("弹出后最小值：" + stack.getMin());
        System.out.println("栈顶元素：" + stack.top());
    }
}
