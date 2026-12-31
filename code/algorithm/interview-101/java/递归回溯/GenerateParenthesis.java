import java.util.ArrayList;
import java.util.List;

/**
 * 括号生成
 * 思路：回溯构造括号字符串，左括号数量小于 n 时可以加左括号，右括号数量小于左括号数量时可以加右括号
 * 时间复杂度 O(2^n)，空间复杂度 O(n)
 */
public class GenerateParenthesis {
    /**
     * 生成所有由 n 对括号组成的合法组合
     */
    public static List<String> generateParenthesis(int n) {
        List<String> result = new ArrayList<>();
        backtrack(result, new StringBuilder(), 0, 0, n);
        return result;
    }

    /**
     * 回溯构造括号字符串
     */
    private static void backtrack(List<String> result, StringBuilder current, int open, int close, int n) {
        if (current.length() == n * 2) {
            result.add(current.toString());
            return;
        }
        if (open < n) {
            current.append('(');
            backtrack(result, current, open + 1, close, n);
            current.deleteCharAt(current.length() - 1);
        }
        if (close < open) {
            current.append(')');
            backtrack(result, current, open, close + 1, n);
            current.deleteCharAt(current.length() - 1);
        }
    }

    public static void main(String[] args) {
        List<String> valid = generateParenthesis(3);
        StringBuilder formatted = new StringBuilder("[");
        for (int i = 0; i < valid.size(); i++) {
            if (i > 0) {
                formatted.append(", ");
            }
            formatted.append("\"").append(valid.get(i)).append("\"");
        }
        formatted.append("]");
        System.out.println("n = 3 时生成的所有合法括号组合：" + formatted);
    }
}
