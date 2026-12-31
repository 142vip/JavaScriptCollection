#include <stdio.h>
#include <stdlib.h>

/**
 * 二叉树的之字形层序遍历
 * 思路：在层序遍历的基础上，从第二层开始交替将每层结果反转
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

#define MAX_LEVEL_SIZE 100

typedef struct TreeNode {
    int val;
    struct TreeNode *left;
    struct TreeNode *right;
} TreeNode;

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
 * 二叉树之字形层序遍历，写入每一层的结点值与个数，返回总层数
 */
static int zigzagLevelOrder(TreeNode *root, int levels[][MAX_LEVEL_SIZE], int *sizes) {
    if (root == NULL)
        return 0;
    TreeNode *queue[MAX_LEVEL_SIZE];
    int head = 0;
    int tail = 0;
    queue[tail++] = root;
    int levelCount = 0;
    while (head < tail) {
        int size = tail - head;
        int index = 0;
        for (int i = 0; i < size; i++) {
            TreeNode *node = queue[head++];
            levels[levelCount][index++] = node->val;
            if (node->left != NULL)
                queue[tail++] = node->left;
            if (node->right != NULL)
                queue[tail++] = node->right;
        }
        // 第二层开始交替反向
        if (levelCount % 2 == 1) {
            int left = 0;
            int right = index - 1;
            while (left < right) {
                int temp = levels[levelCount][left];
                levels[levelCount][left] = levels[levelCount][right];
                levels[levelCount][right] = temp;
                left++;
                right--;
            }
        }
        sizes[levelCount] = index;
        levelCount++;
    }
    return levelCount;
}

int main(void) {
    // 构造示例用的二叉树：{1, 2, 3, 4, 5}
    TreeNode *root = createNode(1,
        createNode(2, createLeaf(4), createLeaf(5)),
        createLeaf(3));
    int levels[MAX_LEVEL_SIZE][MAX_LEVEL_SIZE];
    int sizes[MAX_LEVEL_SIZE];
    int levelCount = zigzagLevelOrder(root, levels, sizes);
    printf("之字形层序遍历结果：[");
    for (int i = 0; i < levelCount; i++) {
        if (i > 0)
            printf(", ");
        printf("[");
        for (int j = 0; j < sizes[i]; j++) {
            if (j > 0)
                printf(", ");
            printf("%d", levels[i][j]);
        }
        printf("]");
    }
    printf("]\n");
    freeTree(root);
    return 0;
}
