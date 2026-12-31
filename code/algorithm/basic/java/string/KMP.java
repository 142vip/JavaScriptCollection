/**
 * KMP 模式匹配
 * 思路：先求模式串的 next 数组，记录每个位置失配时下一次与主串比较的位置，匹配时失配只回退模式串指针，主串指针不回溯
 * 为贴合教材，字符串下标从 1 开始，返回主串中第一次匹配的 1-based 位置，未匹配返回 0
 * 时间复杂度 O(n + m)，空间复杂度 O(m)，n 为主串长度，m 为模式串长度
 */
public class KMP {
    /**
     * 求 next 数组：next[j] 表示第 j 个字符失配时，下一次与主串比较的位置
     */
    public static int[] buildNext(String pattern) {
        int m = pattern.length();
        int[] next = new int[m + 1];
        next[1] = 0;
        int j = 1; // 当前已匹配到的位置
        int k = 0; // 当前最长相等前后缀长度
        while (j < m) {
            // 下标从 1 开始，pattern.charAt(j - 1) 即教材中的第 j 个字符
            if (k == 0 || pattern.charAt(j - 1) == pattern.charAt(k - 1)) {
                j++;
                k++;
                next[j] = k;
            }
            else {
                k = next[k]; // 前后缀无法继续延长，回退到更短的候选
            }
        }
        return next;
    }

    /**
     * KMP 匹配：返回模式串第一次出现的位置（1-based），未匹配返回 0
     */
    public static int indexKMP(String text, String pattern, int[] next) {
        int n = text.length();
        int m = pattern.length();
        int i = 1; // 主串指针
        int j = 1; // 模式串指针
        while (i <= n && j <= m) {
            if (j == 0 || text.charAt(i - 1) == pattern.charAt(j - 1)) {
                i++;
                j++;
            }
            else {
                j = next[j]; // 只回退模式串指针，主串指针不动
            }
        }
        return j > m ? i - m : 0;
    }

    public static void main(String[] args) {
        String pattern = "abaabc";
        String text = "ababaabaabc";
        int[] next = buildNext(pattern);

        System.out.print("next 数组：");
        for (int j = 1; j <= pattern.length(); j++) {
            System.out.print((j == 1 ? "" : " ") + next[j]);
        }
        System.out.println();
        System.out.println("匹配位置：" + indexKMP(text, pattern, next));
    }
}
