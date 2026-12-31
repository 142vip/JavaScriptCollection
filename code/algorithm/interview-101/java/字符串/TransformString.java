/**
 * 字符串变形
 * 思路：按空格拆分单词，对每个单词做大小写互换，再进行单词级别的反转并用空格拼接
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */
public class TransformString {
    /**
     * 大小写互换
     */
    private static char swapCase(char c) {
        if (c >= 'A' && c <= 'Z') {
            return (char) (c - 'A' + 'a');
        }
        if (c >= 'a' && c <= 'z') {
            return (char) (c - 'a' + 'A');
        }
        return c;
    }

    /**
     * 字符串变形：单词逆序且大小写互换
     */
    public static String transformString(String s) {
        String[] words = s.split(" ");
        StringBuilder result = new StringBuilder();
        for (int i = words.length - 1; i >= 0; i--) {
            if (i < words.length - 1) {
                result.append(' ');
            }
            for (int j = 0; j < words[i].length(); j++) {
                result.append(swapCase(words[i].charAt(j)));
            }
        }
        return result.toString();
    }

    public static void main(String[] args) {
        System.out.println("字符串 This is a sample 变形后的结果：" + transformString("This is a sample"));
        System.out.println("字符串 Nowcoder 变形后的结果：" + transformString("Nowcoder"));
    }
}
