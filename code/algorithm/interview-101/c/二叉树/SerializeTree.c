#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/**
 * 二叉树的序列化与反序列化
 * 思路：前序遍历序列化，空结点用 # 占位，反序列化时按同样的前序顺序递归还原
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
 * 前序遍历序列化单个子树，index 记录当前写入位置
 */
static void serializeNode(TreeNode *node, char *buffer, int *index) {
    char part[16];
    if (node == NULL) {
        part[0] = '#';
        part[1] = ',';
        part[2] = '\0';
        memcpy(buffer + *index, part, 2);
        *index += 2;
        return;
    }
    int len = snprintf(part, sizeof(part), "%d,", node->val);
    memcpy(buffer + *index, part, (size_t)len);
    *index += len;
    serializeNode(node->left, buffer, index);
    serializeNode(node->right, buffer, index);
}

/**
 * 前序序列化二叉树，结果写入 buffer
 */
static void serializeTree(TreeNode *root, char *buffer) {
    int index = 0;
    serializeNode(root, buffer, &index);
    // 去掉最后一个多余的逗号
    if (index > 0)
        index--;
    buffer[index] = '\0';
}

/**
 * 从序列化字符串中按前序顺序还原子树，cursor 记录当前读取位置
 */
static TreeNode *buildFromData(const char *data, int *cursor) {
    if (data[*cursor] == '\0')
        return NULL;
    if (data[*cursor] == '#') {
        (*cursor)++;
        if (data[*cursor] == ',')
            (*cursor)++;
        return NULL;
    }
    int sign = 1;
    if (data[*cursor] == '-') {
        sign = -1;
        (*cursor)++;
    }
    int value = 0;
    while (data[*cursor] >= '0' && data[*cursor] <= '9') {
        value = value * 10 + (data[*cursor] - '0');
        (*cursor)++;
    }
    if (data[*cursor] == ',')
        (*cursor)++;
    TreeNode *node = createNode(sign * value, NULL, NULL);
    node->left = buildFromData(data, cursor);
    node->right = buildFromData(data, cursor);
    return node;
}

/**
 * 前序反序列化二叉树
 */
static TreeNode *deserializeTree(const char *data) {
    if (data == NULL || data[0] == '\0')
        return NULL;
    int cursor = 0;
    return buildFromData(data, &cursor);
}

int main(void) {
    // 构造示例用的二叉树：{1, 2, 3, 4, 5}
    TreeNode *root = createNode(1,
        createNode(2, createLeaf(4), createLeaf(5)),
        createLeaf(3));
    char buffer[256];
    serializeTree(root, buffer);
    printf("序列化结果：%s\n", buffer);
    TreeNode *restored = deserializeTree(buffer);
    char again[256];
    serializeTree(restored, again);
    printf("反序列化后再序列化：%s\n", again);
    freeTree(root);
    freeTree(restored);
    return 0;
}
