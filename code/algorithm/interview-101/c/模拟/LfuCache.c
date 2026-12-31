#include <stdio.h>

/**
 * 设计LFU缓存结构
 * 思路：数组保存每个键的值、访问频次和最近访问时间，淘汰时选择频次最低且最久未使用的记录
 * 时间复杂度 O(n)，空间复杂度 O(n)（n 为缓存容量）
 */

#define MAX_CAPACITY 100

typedef struct {
    int key;
    int value;
    int freq;
    int lastUsed;
} LFUEntry;

typedef struct {
    int capacity;
    int size;
    int timer;
    LFUEntry entries[MAX_CAPACITY];
} LFUCache;

/**
 * 获取缓存中的值，命中后频次加一
 */
static int lfuCacheGet(LFUCache *cache, int key) {
    for (int i = 0; i < cache->size; i++) {
        if (cache->entries[i].key == key) {
            cache->entries[i].freq++;
            cache->entries[i].lastUsed = ++cache->timer;
            return cache->entries[i].value;
        }
    }
    return -1;
}

/**
 * 写入或更新缓存，容量满时淘汰频次最低且最久未使用的记录
 */
static void lfuCachePut(LFUCache *cache, int key, int value) {
    if (cache->capacity <= 0)
        return;
    for (int i = 0; i < cache->size; i++) {
        if (cache->entries[i].key == key) {
            cache->entries[i].value = value;
            cache->entries[i].freq++;
            cache->entries[i].lastUsed = ++cache->timer;
            return;
        }
    }
    if (cache->size >= cache->capacity) {
        int victim = 0;
        for (int i = 1; i < cache->size; i++) {
            if (cache->entries[i].freq < cache->entries[victim].freq
                || (cache->entries[i].freq == cache->entries[victim].freq
                    && cache->entries[i].lastUsed < cache->entries[victim].lastUsed))
                victim = i;
        }
        for (int i = victim; i < cache->size - 1; i++)
            cache->entries[i] = cache->entries[i + 1];
        cache->size--;
    }
    LFUEntry *entry = &cache->entries[cache->size];
    entry->key = key;
    entry->value = value;
    entry->freq = 1;
    entry->lastUsed = ++cache->timer;
    cache->size++;
}

int main(void) {
    LFUCache cache;
    cache.capacity = 2;
    cache.size = 0;
    cache.timer = 0;
    lfuCachePut(&cache, 1, 1);
    lfuCachePut(&cache, 2, 2);
    printf("put(1, 1)、put(2, 2) 后 get(1) 的返回值：%d\n", lfuCacheGet(&cache, 1));
    lfuCachePut(&cache, 3, 3);
    printf("put(3, 3) 后 get(2) 的返回值：%d\n", lfuCacheGet(&cache, 2));
    printf("get(3) 的返回值：%d\n", lfuCacheGet(&cache, 3));
    lfuCachePut(&cache, 4, 4);
    printf("put(4, 4) 后 get(1) 的返回值：%d\n", lfuCacheGet(&cache, 1));
    printf("get(3) 的返回值：%d\n", lfuCacheGet(&cache, 3));
    printf("get(4) 的返回值：%d\n", lfuCacheGet(&cache, 4));
    return 0;
}
