/**
 * 最长的括号子串
 * 思路：栈中存放下标，初始压入 -1 作为哨兵，遇到左括号入栈，遇到右括号出栈，栈空时压入当前位置，否则用当前位置减去栈顶得到有效括号长度
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */
public class LongestValidParentheses {
    /**
     * 最长有效括号子串的长度
     */
    public static int longestValidParentheses(String s) {
        int[] stack = new int[s.length() + 1];
        int top = -1;
        stack[++top] = -1;
        int max = 0;
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == '(') {
                stack[++top] = i;
            }
            else {
                top--;
                if (top < 0) {
                    stack[++top] = i;
                }
                else {
                    max = Math.max(max, i - stack[top]);
                }
            }
        }
        return max;
    }

    public static void main(String[] args) {
        System.out.println("最长有效括号子串长度：" + longestValidParentheses("(()"));
    }
}
