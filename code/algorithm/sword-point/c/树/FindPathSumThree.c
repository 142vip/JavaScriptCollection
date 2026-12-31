#include <stdio.h>
#include <stdlib.h>

/**
 * 二叉树中和为某一值的路径（任意结点出发向下）
 * 思路：DFS 维护根到当前结点的前缀和，用哈希表记录祖先链上前缀和出现的次数
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

#define MAX_PREFIX 200

typedef struct TreeNode {
    int val;
    struct TreeNode *left;
    struct TreeNode *right;
} TreeNode;

/**
 * 前缀和计数表项
 */
typedef struct {
    int prefix;
    int count;
} PrefixEntry;

static PrefixEntry table[MAX_PREFIX];
static int tableSize;

/**
 * 创建结点
 */
static TreeNode *createNode(int val, TreeNode *left, TreeNode *right) {
    TreeNode *node = (TreeNode *)malloc(sizeof(TreeNode));
    node->val = val;
    node->left = left;
    node->right = right;
    return node;
}

/**
 * 创建叶子结点
 */
static TreeNode *createLeaf(int val) {
    return createNode(val, NULL, NULL);
}

/**
 * 释放整棵树
 */
static void freeTree(TreeNode *root) {
    if (root == NULL)
        return;
    freeTree(root->left);
    freeTree(root->right);
    free(root);
}

/**
 * 查询某个前缀和出现的次数
 */
static int getCount(int prefix) {
    for (int i = 0; i < tableSize; i++) {
        if (table[i].prefix == prefix)
            return table[i].count;
    }
    return 0;
}

/**
 * 前缀和计数加 1
 */
static void addPrefix(int prefix) {
    for (int i = 0; i < tableSize; i++) {
        if (table[i].prefix == prefix) {
            table[i].count++;
            return;
        }
    }
    table[tableSize].prefix = prefix;
    table[tableSize].count = 1;
    tableSize++;
}

/**
 * 前缀和计数减 1，减到 0 时移除
 */
static void removePrefix(int prefix) {
    for (int i = 0; i < tableSize; i++) {
        if (table[i].prefix == prefix) {
            table[i].count--;
            if (table[i].count == 0) {
                table[i] = table[tableSize - 1];
                tableSize--;
            }
            return;
        }
    }
}

/**
 * DFS 统计路径条数
 */
static void dfs(TreeNode *node, int prefix, int sum, int *count) {
    if (node == NULL)
        return;
    int current = prefix + node->val;
    // 当前前缀和减去 sum 出现过几次，就有几条路径以当前结点结尾
    *count += getCount(current - sum);
    addPrefix(current);
    dfs(node->left, current, sum, count);
    dfs(node->right, current, sum, count);
    // 离开当前子树时恢复计数
    removePrefix(current);
}

/**
 * 统计二叉树中和为 sum 的向下路径条数
 */
static int findPathSumThree(TreeNode *root, int sum) {
    tableSize = 0;
    addPrefix(0);
    int count = 0;
    dfs(root, 0, sum, &count);
    return count;
}

int main(void) {
    // 构造示例用的二叉树：{10, 5, -3, 3, 2, null, 11, 3, -2, null, 1}
    TreeNode *root = createNode(10,
        createNode(5,
            createNode(3, createLeaf(3), createLeaf(-2)),
            createNode(2, NULL, createLeaf(1))),
        createNode(-3,
            NULL,
            createLeaf(11)));
    printf("和为 8 的路径条数：%d\n", findPathSumThree(root, 8));
    freeTree(root);
    return 0;
}
