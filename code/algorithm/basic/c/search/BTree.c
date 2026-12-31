#include <stdio.h>
#include <stdlib.h>

/**
 * B 树
 * 思路：以 4 阶 B 树为例演示查找与插入，每个结点最多 3 个关键字、4 棵子树，
 * 关键字个数达到 4 个时从中间位置分裂，中间关键字上移到父结点
 * 时间复杂度 O(log n)，空间复杂度 O(n)
 */

#define ORDER 4 // B 树的阶

/**
 * B 树结点
 */
typedef struct BTreeNode {
    int keys[ORDER];                       // 关键字，插入时临时存满 ORDER 个再分裂
    struct BTreeNode *children[ORDER + 1]; // 子树指针，比关键字多一个
    int n;                                 // 当前关键字个数
    int leaf;                              // 1 表示叶子结点
} BTreeNode;

/**
 * 创建结点，叶子结点没有子树
 */
static BTreeNode *createNode(int leaf) {
    BTreeNode *node = (BTreeNode *)malloc(sizeof(BTreeNode));
    if (node == NULL)
        exit(1);
    node->n = 0;
    node->leaf = leaf;
    for (int i = 0; i <= ORDER; i++)
        node->children[i] = NULL;
    return node;
}

/**
 * 查找：返回关键字所在结点，pos 带出它在结点中的下标，找不到返回 NULL
 */
static BTreeNode *search(BTreeNode *node, int key, int *pos) {
    int i = 0;
    while (i < node->n && key > node->keys[i])
        i++;
    if (i < node->n && node->keys[i] == key) {
        *pos = i;
        return node;
    }
    if (node->leaf)
        return NULL; // 到达叶子仍未命中
    return search(node->children[i], key, pos);
}

/**
 * 向以 node 为根的子树插入 key
 * 若发生分裂，通过 promoteKey 返回上移的关键字、promoteRight 返回分裂出的右兄弟并返回 1；否则返回 0
 */
static int insertInto(BTreeNode *node, int key, int *promoteKey, BTreeNode **promoteRight) {
    if (node->leaf) {
        // 叶子结点：找到插入位置，右侧关键字统一后移
        int i = node->n - 1;
        while (i >= 0 && key < node->keys[i]) {
            node->keys[i + 1] = node->keys[i];
            i--;
        }
        node->keys[i + 1] = key;
        node->n++;
    } else {
        // 内部结点：先下探到对应的子树
        int i = node->n - 1;
        while (i >= 0 && key < node->keys[i])
            i--;
        int childKey = 0;
        BTreeNode *childRight = NULL;
        if (insertInto(node->children[i + 1], key, &childKey, &childRight)) {
            // 子结点分裂，把上移的关键字插入当前结点的有序位置
            int j = node->n - 1;
            while (j >= 0 && childKey < node->keys[j]) {
                node->keys[j + 1] = node->keys[j];
                node->children[j + 2] = node->children[j + 1];
                j--;
            }
            node->keys[j + 1] = childKey;
            node->children[j + 2] = childRight;
            node->n++;
        }
    }

    if (node->n < ORDER)
        return 0; // 关键字个数未超过上限，不用分裂

    // 关键字达到 ORDER 个：从中间位置分裂，左半留原结点，右半放到新结点
    int mid = node->n / 2;
    BTreeNode *right = createNode(node->leaf);
    *promoteKey = node->keys[mid];
    for (int i = mid + 1; i < node->n; i++)
        right->keys[right->n++] = node->keys[i];
    if (!node->leaf) {
        // 右半部分对应的子树一起挪到新结点
        for (int i = mid + 1; i <= node->n; i++)
            right->children[i - mid - 1] = node->children[i];
    }
    node->n = mid;
    *promoteRight = right;
    return 1;
}

/**
 * 插入入口：根结点分裂时新建根结点，B 树长高一层
 */
static BTreeNode *insert(BTreeNode *root, int key) {
    int promoteKey = 0;
    BTreeNode *promoteRight = NULL;
    if (!insertInto(root, key, &promoteKey, &promoteRight))
        return root;
    BTreeNode *newRoot = createNode(0);
    newRoot->keys[0] = promoteKey;
    newRoot->children[0] = root;
    newRoot->children[1] = promoteRight;
    newRoot->n = 1;
    return newRoot;
}

/**
 * 按层缩进打印整棵树，便于核对结点分裂后的形态
 */
static void printTree(BTreeNode *node, int depth) {
    if (node == NULL)
        return;
    for (int i = 0; i < depth; i++)
        printf("  ");
    for (int i = 0; i < node->n; i++)
        printf("%s%d", i == 0 ? "" : " ", node->keys[i]);
    printf("\n");
    if (!node->leaf) {
        for (int i = 0; i <= node->n; i++)
            printTree(node->children[i], depth + 1);
    }
}

/**
 * 释放整棵树
 */
static void destroyTree(BTreeNode *node) {
    if (node == NULL)
        return;
    if (!node->leaf) {
        for (int i = 0; i <= node->n; i++)
            destroyTree(node->children[i]);
    }
    free(node);
}

int main(void) {
    BTreeNode *root = createNode(1);
    const int keys[] = {10, 20, 5, 6, 12, 30, 7, 17};
    const int keyCount = (int)(sizeof(keys) / sizeof(keys[0]));
    for (int i = 0; i < keyCount; i++)
        root = insert(root, keys[i]);

    printf("4 阶 B 树结构：\n");
    printTree(root, 0);

    const int queries[] = {17, 99};
    for (int i = 0; i < 2; i++) {
        int pos = 0;
        BTreeNode *found = search(root, queries[i], &pos);
        if (found == NULL)
            printf("查找 %d：失败\n", queries[i]);
        else
            printf("查找 %d：成功，位于结点关键字下标 %d\n", queries[i], pos);
    }

    destroyTree(root);
    return 0;
}
