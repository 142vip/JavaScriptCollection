import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

/**
 * 字符串的排列
 * 思路：把字符串按「有重复项全排列」处理，先排序让相同字符相邻，回溯时跳过同一层重复字符
 * 时间复杂度 O(n! × n)，空间复杂度 O(n!)
 */
public class StringPermutation {
    /**
     * 求字符串的所有不重复排列
     */
    public static List<String> stringPermutation(String str) {
        List<String> result = new ArrayList<>();
        if (str.isEmpty()) {
            return result;
        }
        char[] chars = str.toCharArray();
        Arrays.sort(chars);
        boolean[] used = new boolean[chars.length];
        StringBuilder path = new StringBuilder();
        backtrack(chars, used, path, result);
        return result;
    }

    /**
     * 回溯枚举当前位置可以放置的字符
     */
    private static void backtrack(char[] chars, boolean[] used, StringBuilder path, List<String> result) {
        if (path.length() == chars.length) {
            result.add(path.toString());
            return;
        }
        for (int i = 0; i < chars.length; i++) {
            if (used[i]) {
                continue;
            }
            if (i > 0 && chars[i] == chars[i - 1] && !used[i - 1]) {
                continue;
            }
            used[i] = true;
            path.append(chars[i]);
            backtrack(chars, used, path, result);
            path.deleteCharAt(path.length() - 1);
            used[i] = false;
        }
    }

    public static void main(String[] args) {
        List<String> permutations = stringPermutation("aab");
        StringBuilder formatted = new StringBuilder("[");
        for (int i = 0; i < permutations.size(); i++) {
            if (i > 0) {
                formatted.append(", ");
            }
            formatted.append("\"").append(permutations.get(i)).append("\"");
        }
        formatted.append("]");
        System.out.println("字符串 aab 的所有不重复排列：" + formatted);
    }
}
