import java.util.HashMap;
import java.util.LinkedHashSet;
import java.util.Map;
import java.util.Set;

/**
 * 设计LFU缓存结构
 * 思路：维护 values、freqs、buckets 三张表，buckets 按访问频次分组并用 LinkedHashSet 保持同频次内的先后顺序
 * 获取和写入时间复杂度 O(1)，空间复杂度 O(n)
 */
public class LfuCache {
    private final int capacity;
    private final Map<Integer, Integer> values = new HashMap<>();
    private final Map<Integer, Integer> freqs = new HashMap<>();
    private final Map<Integer, Set<Integer>> buckets = new HashMap<>();
    private int minFreq = 0;

    /**
     * @param capacity 缓存容量
     */
    public LfuCache(int capacity) {
        this.capacity = capacity;
    }

    /**
     * 获取缓存中的值
     */
    public int get(int key) {
        if (!values.containsKey(key)) {
            return -1;
        }
        increaseFreq(key);
        Integer value = values.get(key);
        return value == null ? -1 : value;
    }

    /**
     * 写入或更新缓存
     */
    public void put(int key, int value) {
        if (capacity <= 0) {
            return;
        }
        if (values.containsKey(key)) {
            values.put(key, value);
            increaseFreq(key);
            return;
        }
        if (values.size() >= capacity) {
            Set<Integer> minBucket = buckets.get(minFreq);
            if (minBucket != null && !minBucket.isEmpty()) {
                int oldest = minBucket.iterator().next();
                minBucket.remove(oldest);
                values.remove(oldest);
                freqs.remove(oldest);
                if (minBucket.isEmpty()) {
                    buckets.remove(minFreq);
                }
            }
        }
        values.put(key, value);
        freqs.put(key, 1);
        buckets.computeIfAbsent(1, k -> new LinkedHashSet<>()).add(key);
        minFreq = 1;
    }

    /**
     * 提高指定 key 的访问频次
     */
    private void increaseFreq(int key) {
        int freq = freqs.get(key);
        Set<Integer> oldBucket = buckets.get(freq);
        if (oldBucket != null) {
            oldBucket.remove(key);
            if (oldBucket.isEmpty()) {
                buckets.remove(freq);
            }
        }
        int nextFreq = freq + 1;
        freqs.put(key, nextFreq);
        buckets.computeIfAbsent(nextFreq, k -> new LinkedHashSet<>()).add(key);
        if (minFreq == freq && !buckets.containsKey(freq)) {
            minFreq = nextFreq;
        }
    }

    public static void main(String[] args) {
        LfuCache cache = new LfuCache(2);
        cache.put(1, 1);
        cache.put(2, 2);
        System.out.println("put(1, 1)、put(2, 2) 后 get(1) 的返回值：" + cache.get(1));
        cache.put(3, 3);
        System.out.println("put(3, 3) 后 get(2) 的返回值：" + cache.get(2));
        System.out.println("get(3) 的返回值：" + cache.get(3));
        cache.put(4, 4);
        System.out.println("put(4, 4) 后 get(1) 的返回值：" + cache.get(1));
        System.out.println("get(3) 的返回值：" + cache.get(3));
        System.out.println("get(4) 的返回值：" + cache.get(4));
    }
}
