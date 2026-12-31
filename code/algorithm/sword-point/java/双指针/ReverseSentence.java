/**
 * 翻转单词顺序列
 * 思路：去掉首尾空白后按连续空白切分单词，从后往前拼接单词，单词之间只保留一个空格
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */
public class ReverseSentence {
    /**
     * 翻转句子中的单词顺序
     */
    public static String reverseSentence(String str) {
        if (str == null || str.isEmpty()) {
            return "";
        }
        String trimmed = str.trim();
        if (trimmed.isEmpty()) {
            return "";
        }
        String[] words = trimmed.split("\\s+");
        StringBuilder builder = new StringBuilder();
        for (int i = words.length - 1; i >= 0; i--) {
            if (builder.length() > 0) {
                builder.append(' ');
            }
            builder.append(words[i]);
        }
        return builder.toString();
    }

    public static void main(String[] args) {
        System.out.println("翻转结果：" + reverseSentence("student. a am I"));
        System.out.println("多空格结果：" + reverseSentence("  hello   world  "));
    }
}
