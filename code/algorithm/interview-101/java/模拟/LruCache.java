import java.util.LinkedHashMap;
import java.util.Map;

/**
 * 设计LRU缓存结构
 * 思路：使用访问顺序的 LinkedHashMap，get 和 put 会把 key 移到末尾，容量超出时移除头部的最久未使用记录
 * 获取和写入时间复杂度 O(1)，空间复杂度 O(n)
 */
public class LruCache {
    private final int capacity;
    private final Map<Integer, Integer> cache;

    /**
     * @param capacity 缓存容量
     */
    public LruCache(int capacity) {
        this.capacity = capacity;
        this.cache = new LinkedHashMap<>(16, 0.75f, true);
    }

    /**
     * 获取缓存中的值
     */
    public int get(int key) {
        Integer value = cache.get(key);
        return value == null ? -1 : value;
    }

    /**
     * 写入或更新缓存
     */
    public void put(int key, int value) {
        if (capacity <= 0) {
            return;
        }
        cache.put(key, value);
        if (cache.size() > capacity) {
            int oldest = cache.keySet().iterator().next();
            cache.remove(oldest);
        }
    }

    public static void main(String[] args) {
        LruCache cache = new LruCache(2);
        cache.put(1, 1);
        cache.put(2, 2);
        System.out.println("put(1, 1)、put(2, 2) 后 get(1) 的返回值：" + cache.get(1));
        cache.put(3, 3);
        System.out.println("put(3, 3) 后 get(2) 的返回值：" + cache.get(2));
        System.out.println("get(3) 的返回值：" + cache.get(3));
    }
}
