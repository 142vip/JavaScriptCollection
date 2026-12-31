#include <stdio.h>
#include <stdlib.h>

/**
 * 复杂链表的复制
 * 思路：记录「原结点 -> 新结点」的映射，第一遍建新结点，第二遍按映射连 next 和 random
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 复杂链表结点定义
 */
typedef struct RandomListNode {
    int label;
    struct RandomListNode *next;
    struct RandomListNode *random;
} RandomListNode;

/**
 * 创建值为 label 的结点
 */
static RandomListNode *createNode(int label) {
    RandomListNode *node = (RandomListNode *)malloc(sizeof(RandomListNode));
    node->label = label;
    node->next = NULL;
    node->random = NULL;
    return node;
}

/**
 * 在映射表中查找原结点对应的新结点
 */
static RandomListNode *lookup(RandomListNode *origins[], RandomListNode *copies[], int count, RandomListNode *target) {
    for (int i = 0; i < count; i++) {
        if (origins[i] == target) {
            return copies[i];
        }
    }
    return NULL;
}

/**
 * 复杂链表的深拷贝
 */
static RandomListNode *clone(RandomListNode *pHead) {
    if (pHead == NULL) {
        return NULL;
    }

    // 统计结点个数，准备「原结点 -> 新结点」映射表
    int count = 0;
    for (RandomListNode *cur = pHead; cur != NULL; cur = cur->next) {
        count++;
    }
    RandomListNode **origins = (RandomListNode **)malloc(sizeof(RandomListNode *) * count);
    RandomListNode **copies = (RandomListNode **)malloc(sizeof(RandomListNode *) * count);

    // 第一遍：为每个结点创建对应新结点并记录映射
    int index = 0;
    for (RandomListNode *cur = pHead; cur != NULL; cur = cur->next) {
        origins[index] = cur;
        copies[index] = createNode(cur->label);
        index++;
    }

    // 第二遍：通过映射把新结点的 next 和 random 指向对应的新结点
    for (int i = 0; i < count; i++) {
        RandomListNode *cur = origins[i];
        RandomListNode *copied = copies[i];
        copied->next = cur->next == NULL ? NULL : lookup(origins, copies, count, cur->next);
        copied->random = cur->random == NULL ? NULL : lookup(origins, copies, count, cur->random);
    }
    RandomListNode *result = copies[0];
    free(origins);
    free(copies);
    return result;
}

int main(void) {
    // 构造 1 -> 2 -> 3，random 分别指向 3、1、NULL
    RandomListNode *n1 = createNode(1);
    RandomListNode *n2 = createNode(2);
    RandomListNode *n3 = createNode(3);
    n1->next = n2;
    n2->next = n3;
    n1->random = n3;
    n2->random = n1;

    RandomListNode *copied = clone(n1);

    // 打印复制后的链表，同时检查是否所有结点都是新结点
    RandomListNode *originals[] = {n1, n2, n3};
    int isDeepCopy = 1;
    printf("复制结果：");
    RandomListNode *cursor = copied;
    while (cursor != NULL) {
        printf("%d(%s", cursor->label, cursor->random == NULL ? "null" : "");
        if (cursor->random != NULL) {
            printf("%d", cursor->random->label);
        }
        printf(")");
        for (int i = 0; i < 3; i++) {
            if (originals[i] == cursor || originals[i] == cursor->next || originals[i] == cursor->random) {
                isDeepCopy = 0;
            }
        }
        cursor = cursor->next;
        if (cursor != NULL) {
            printf(" -> ");
        }
    }
    printf("\n是否深拷贝：%s\n", isDeepCopy ? "true" : "false");
    return 0;
}
