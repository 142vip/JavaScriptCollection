/**
 * 表达式求值（支持 + - * ( ) 与多位数）
 * 思路：递归下降解析，表达式拆成加减项，项拆成乘法因子，因子支持括号、负数与多位数
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */
public class EvaluateExpression {
    /**
     * 解析加减表达式
     */
    private static int parseExpression(String expr, int[] index) {
        int result = parseTerm(expr, index);
        while (index[0] < expr.length() && (expr.charAt(index[0]) == '+' || expr.charAt(index[0]) == '-')) {
            char operator = expr.charAt(index[0]);
            index[0] += 1;
            int term = parseTerm(expr, index);
            result = operator == '+' ? result + term : result - term;
        }
        return result;
    }

    /**
     * 解析乘法项
     */
    private static int parseTerm(String expr, int[] index) {
        int result = parseFactor(expr, index);
        while (index[0] < expr.length() && expr.charAt(index[0]) == '*') {
            index[0] += 1;
            result *= parseFactor(expr, index);
        }
        return result;
    }

    /**
     * 解析因子，支持括号、负号与多位数
     */
    private static int parseFactor(String expr, int[] index) {
        if (expr.charAt(index[0]) == '(') {
            index[0] += 1;
            int result = parseExpression(expr, index);
            index[0] += 1;
            return result;
        }
        if (expr.charAt(index[0]) == '-') {
            index[0] += 1;
            return -parseFactor(expr, index);
        }
        int number = 0;
        while (index[0] < expr.length() && expr.charAt(index[0]) >= '0' && expr.charAt(index[0]) <= '9') {
            number = number * 10 + (expr.charAt(index[0]) - '0');
            index[0] += 1;
        }
        return number;
    }

    /**
     * 计算表达式字符串的值
     */
    public static int evaluateExpression(String expression) {
        String expr = expression.replaceAll("\\s+", "");
        int[] index = {0};
        return parseExpression(expr, index);
    }

    public static void main(String[] args) {
        System.out.println("表达式 1+2*3 的计算结果：" + evaluateExpression("1+2*3"));
        System.out.println("表达式 (2*(3-4))*5 的计算结果：" + evaluateExpression("(2*(3-4))*5"));
        System.out.println("表达式 3+2*3*4-1 的计算结果：" + evaluateExpression("3+2*3*4-1"));
    }
}
