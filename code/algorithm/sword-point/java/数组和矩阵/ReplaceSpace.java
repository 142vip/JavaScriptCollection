/**
 * 替换空格
 * 思路：按字符遍历，遇到空格追加 %20，其余字符原样追加
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */
public class ReplaceSpace {
    /**
     * 将字符串中的空格替换为 %20
     */
    public static String replaceSpace(String s) {
        if (s == null || s.isEmpty()) {
            return "";
        }
        StringBuilder builder = new StringBuilder();
        for (int i = 0; i < s.length(); i++) {
            char current = s.charAt(i);
            if (current == ' ') {
                builder.append("%20");
            } else {
                builder.append(current);
            }
        }
        return builder.toString();
    }

    public static void main(String[] args) {
        System.out.println("替换后的字符串：" + replaceSpace("We Are Happy"));
    }
}
