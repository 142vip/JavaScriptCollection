#include <stdio.h>
#include <stdlib.h>

/**
 * 二叉树的镜像
 * 思路：递归镜像左右子树，再把当前结点的左右孩子交换
 * 时间复杂度 O(n)，空间复杂度 O(h)，h 为树高
 */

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
 * 求二叉树的镜像（原地修改并返回根结点）
 */
static TreeNode *mirror(TreeNode *root) {
    if (root == NULL)
        return NULL;
    // 先分别镜像左右子树，再交换
    TreeNode *left = mirror(root->left);
    TreeNode *right = mirror(root->right);
    root->left = right;
    root->right = left;
    return root;
}

/**
 * 前序遍历输出结点值，first 标记是否为首个输出
 */
static void preOrder(TreeNode *node, int *first) {
    if (node == NULL)
        return;
    if (!*first)
        printf(", ");
    printf("%d", node->val);
    *first = 0;
    preOrder(node->left, first);
    preOrder(node->right, first);
}

int main(void) {
    // 构造示例用的二叉树：1(2(4, null), 3(null, 5))
    TreeNode *root = createNode(1,
        createNode(2, createLeaf(4), NULL),
        createNode(3, NULL, createLeaf(5)));
    root = mirror(root);
    printf("镜像后的前序遍历：");
    int first = 1;
    preOrder(root, &first);
    printf("\n");
    freeTree(root);
    return 0;
}
