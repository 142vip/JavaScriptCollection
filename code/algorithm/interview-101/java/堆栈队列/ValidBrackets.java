import java.util.ArrayDeque;
import java.util.Deque;

/**
 * 有效括号序列
 * 思路：遇到左括号就入栈，遇到右括号时与栈顶配对，不匹配或栈为空则返回 false，遍历结束后栈必须为空
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */
public class ValidBrackets {
    /**
     * 判断括号序列是否合法
     */
    public static boolean validBrackets(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            char current = s.charAt(i);
            if (current == '(' || current == '[' || current == '{') {
                stack.push(current);
            }
            else {
                char expected = ' ';
                if (current == ')') {
                    expected = '(';
                }
                else if (current == ']') {
                    expected = '[';
                }
                else if (current == '}') {
                    expected = '{';
                }
                if (stack.isEmpty() || stack.pop() != expected) {
                    return false;
                }
            }
        }
        return stack.isEmpty();
    }

    public static void main(String[] args) {
        System.out.println("字符串 [] 是否是合法的括号序列：" + validBrackets("[]"));
        System.out.println("字符串 ([)] 是否是合法的括号序列：" + validBrackets("([)]"));
    }
}
