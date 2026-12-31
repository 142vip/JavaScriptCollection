#include <stdio.h>
#include <stdlib.h>

/**
 * 散列表（拉链法）
 * 思路：用除留余数法计算散列地址，同义词挂到同一个单链表中，插入时头插，查找时顺链逐个比较
 * 时间复杂度 平均 O(1)，最坏 O(n)，空间复杂度 O(n)
 */

#define TABLE_SIZE 11

/**
 * 拉链法中的链表结点
 */
typedef struct HashNode {
    int key;
    struct HashNode *next;
} HashNode;

/**
 * 散列函数（除留余数法），对负关键字也取到非负地址
 */
static int hashFunc(int key) {
    return ((key % TABLE_SIZE) + TABLE_SIZE) % TABLE_SIZE;
}

/**
 * 插入关键字：头插到对应桶的链表中
 */
static void insertKey(HashNode **table, int key) {
    int bucket = hashFunc(key);
    HashNode *node = (HashNode *)malloc(sizeof(HashNode));
    if (node == NULL)
        return;
    node->key = key;
    node->next = table[bucket];
    table[bucket] = node;
}

/**
 * 查找关键字：命中返回 1，否则返回 0
 */
static int searchKey(HashNode **table, int key) {
    for (HashNode *cur = table[hashFunc(key)]; cur != NULL; cur = cur->next) {
        if (cur->key == key)
            return 1;
    }
    return 0;
}

/**
 * 打印每个槽位的链表，用于观察冲突分布
 */
static void printTable(HashNode **table) {
    for (int i = 0; i < TABLE_SIZE; i++) {
        printf("%2d:", i);
        for (HashNode *cur = table[i]; cur != NULL; cur = cur->next)
            printf(" %d", cur->key);
        printf("\n");
    }
}

/**
 * 释放所有链表结点
 */
static void destroyTable(HashNode **table) {
    for (int i = 0; i < TABLE_SIZE; i++) {
        HashNode *cur = table[i];
        while (cur != NULL) {
            HashNode *next = cur->next;
            free(cur);
            cur = next;
        }
        table[i] = NULL;
    }
}

int main(void) {
    HashNode *table[TABLE_SIZE] = {NULL};
    const int keys[] = {19, 14, 23, 1, 68, 20, 84, 27, 55, 11, 10};
    const int keyCount = (int)(sizeof(keys) / sizeof(keys[0]));
    for (int i = 0; i < keyCount; i++)
        insertKey(table, keys[i]);

    printf("散列表（key %% %d + 拉链法）：\n", TABLE_SIZE);
    printTable(table);

    const int queries[] = {23, 99};
    for (int i = 0; i < 2; i++)
        printf("查找 %d：%s\n", queries[i], searchKey(table, queries[i]) ? "成功" : "失败");

    destroyTable(table);
    return 0;
}
