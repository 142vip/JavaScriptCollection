export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 二叉搜索树中两个结点的最近公共祖先
 * @param {TreeNode | null} root 二叉搜索树根结点
 * @param {number} p 第一个结点的值
 * @param {number} q 第二个结点的值
 * @returns {number} 最近公共祖先结点的值
 */
export function lowestCommonAncestor(root, p, q) {
  let node = root
  while (node !== null) {
    if (p < node.val && q < node.val) {
      node = node.left
    }
    else if (p > node.val && q > node.val) {
      node = node.right
    }
    else {
      // 两点分居两侧，或者其中一个就是当前结点
      return node.val
    }
  }
  return -1
}
