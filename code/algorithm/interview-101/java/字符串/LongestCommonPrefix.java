/**
 * 最长公共前缀
 * 思路：以第一个字符串作为初始前缀，依次和后面的每个字符串从左往右比较，不断截断前缀
 * 时间复杂度 O(mn)，空间复杂度 O(1)
 */
public class LongestCommonPrefix {
    /**
     * 求字符串数组的最长公共前缀
     */
    public static String longestCommonPrefix(String[] strs) {
        if (strs.length == 0) {
            return "";
        }
        String prefix = strs[0];
        for (int i = 1; i < strs.length; i++) {
            int j = 0;
            while (j < prefix.length() && j < strs[i].length() && prefix.charAt(j) == strs[i].charAt(j)) {
                j++;
            }
            prefix = prefix.substring(0, j);
            if (prefix.isEmpty()) {
                break;
            }
        }
        return prefix;
    }

    public static void main(String[] args) {
        String[] strs1 = {"abca", "abc", "abca", "abc", "abcc"};
        System.out.println("字符串数组 [\"abca\", \"abc\", \"abca\", \"abc\", \"abcc\"] 的最长公共前缀：" + longestCommonPrefix(strs1));
        String[] strs2 = {"a"};
        System.out.println("字符串数组 [\"a\"] 的最长公共前缀：" + longestCommonPrefix(strs2));
        String[] strs3 = {"flower", "flow", "flight"};
        System.out.println("字符串数组 [\"flower\", \"flow\", \"flight\"] 的最长公共前缀：" + longestCommonPrefix(strs3));
    }
}
