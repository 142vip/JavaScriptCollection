#include <stdio.h>

/**
 * 设计LRU缓存结构
 * 思路：数组保存每个键的值和最近访问时间，命中或更新时刷新访问时间，容量满时淘汰最久未使用的记录
 * 时间复杂度 O(n)，空间复杂度 O(n)（n 为缓存容量）
 */

#define MAX_CAPACITY 100

typedef struct {
    int key;
    int value;
    int lastUsed;
} LRUEntry;

typedef struct {
    int capacity;
    int size;
    int timer;
    LRUEntry entries[MAX_CAPACITY];
} LRUCache;

/**
 * 获取缓存中的值，命中后刷新访问时间
 */
static int lruCacheGet(LRUCache *cache, int key) {
    for (int i = 0; i < cache->size; i++) {
        if (cache->entries[i].key == key) {
            cache->entries[i].lastUsed = ++cache->timer;
            return cache->entries[i].value;
        }
    }
    return -1;
}

/**
 * 写入或更新缓存，容量满时淘汰最久未使用的记录
 */
static void lruCachePut(LRUCache *cache, int key, int value) {
    if (cache->capacity <= 0)
        return;
    for (int i = 0; i < cache->size; i++) {
        if (cache->entries[i].key == key) {
            cache->entries[i].value = value;
            cache->entries[i].lastUsed = ++cache->timer;
            return;
        }
    }
    if (cache->size >= cache->capacity) {
        int victim = 0;
        for (int i = 1; i < cache->size; i++) {
            if (cache->entries[i].lastUsed < cache->entries[victim].lastUsed)
                victim = i;
        }
        for (int i = victim; i < cache->size - 1; i++)
            cache->entries[i] = cache->entries[i + 1];
        cache->size--;
    }
    LRUEntry *entry = &cache->entries[cache->size];
    entry->key = key;
    entry->value = value;
    entry->lastUsed = ++cache->timer;
    cache->size++;
}

int main(void) {
    LRUCache cache;
    cache.capacity = 2;
    cache.size = 0;
    cache.timer = 0;
    lruCachePut(&cache, 1, 1);
    lruCachePut(&cache, 2, 2);
    printf("put(1, 1)、put(2, 2) 后 get(1) 的返回值：%d\n", lruCacheGet(&cache, 1));
    lruCachePut(&cache, 3, 3);
    printf("put(3, 3) 后 get(2) 的返回值：%d\n", lruCacheGet(&cache, 2));
    printf("get(3) 的返回值：%d\n", lruCacheGet(&cache, 3));
    return 0;
}
