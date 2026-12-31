import java.util.LinkedHashMap;
import java.util.Map;

/**
 * 字符流中第一个不重复的字符
 * 思路：用 LinkedHashMap 按插入顺序记录每个字符出现的次数，查询时取第一个计数为 1 的字符
 * 插入时间复杂度 O(1)，查询 O(n)，空间复杂度 O(n)
 */
public class FirstAppearingOnce {
    private final Map<Character, Integer> counts = new LinkedHashMap<>();

    /**
     * 读入一个字符
     */
    public void insert(char ch) {
        counts.put(ch, counts.getOrDefault(ch, 0) + 1);
    }

    /**
     * 获取当前第一个只出现一次的字符，不存在时返回 '#'
     */
    public char firstAppearingOnce() {
        for (Map.Entry<Character, Integer> entry : counts.entrySet()) {
            if (entry.getValue() == 1) {
                return entry.getKey();
            }
        }
        return '#';
    }

    public static void main(String[] args) {
        FirstAppearingOnce stream = new FirstAppearingOnce();
        char[] input = {'g', 'o', 'o', 'g', 'l'};
        StringBuilder outputs = new StringBuilder();
        for (int i = 0; i < input.length; i++) {
            stream.insert(input[i]);
            if (i > 0) {
                outputs.append(", ");
            }
            outputs.append(stream.firstAppearingOnce());
        }
        System.out.println("字符流结果：" + outputs);
    }
}
