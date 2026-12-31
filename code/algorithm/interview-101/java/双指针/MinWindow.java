/**
 * 最小覆盖子串
 * 思路：滑动窗口维护字符频次，右指针扩展直到窗口覆盖目标串所有字符，再收缩左指针不断更新最短子串
 * 时间复杂度 O(m + n)，空间复杂度 O(1)（字符集固定为 ASCII）
 */
public class MinWindow {
    /**
     * 求覆盖目标串所有字符的最小子串
     */
    public static String minWindow(String s, String t) {
        if (t.length() == 0 || s.length() < t.length()) {
            return "";
        }
        int[] need = new int[128];
        int[] window = new int[128];
        int needCount = 0;
        for (int i = 0; i < t.length(); i++) {
            char c = t.charAt(i);
            if (need[c] == 0) {
                needCount++;
            }
            need[c]++;
        }
        int left = 0;
        int valid = 0;
        int start = 0;
        int minLength = s.length() + 1;
        for (int right = 0; right < s.length(); right++) {
            char rightChar = s.charAt(right);
            window[rightChar]++;
            if (need[rightChar] > 0 && window[rightChar] == need[rightChar]) {
                valid++;
            }
            while (valid == needCount) {
                if (right - left + 1 < minLength) {
                    minLength = right - left + 1;
                    start = left;
                }
                char leftChar = s.charAt(left);
                window[leftChar]--;
                if (need[leftChar] > 0 && window[leftChar] < need[leftChar]) {
                    valid--;
                }
                left++;
            }
        }
        if (minLength > s.length()) {
            return "";
        }
        return s.substring(start, start + minLength);
    }

    public static void main(String[] args) {
        System.out.println("字符串 ADOBECODEBANC 中覆盖 ABC 的最小子串：" + minWindow("ADOBECODEBANC", "ABC"));
    }
}
