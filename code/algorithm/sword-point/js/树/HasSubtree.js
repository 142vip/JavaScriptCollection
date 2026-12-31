/**
 * 树的子结构
 * 思路：先遍历树 A 的每个结点，用 isSame 判断以该结点为根的子树是否与树 B 匹配
 * 时间复杂度 O(n * m)，空间复杂度 O(h)，h 为树高
 */

class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 判断 rootB 是否为 rootA 的子结构
 * @param {TreeNode | null} pRoot1 树 A 的根结点
 * @param {TreeNode | null} pRoot2 树 B 的根结点
 * @returns {boolean} 是否为子结构
 */
function hasSubtree(pRoot1, pRoot2) {
  if (pRoot1 === null || pRoot2 === null)
    return false
  return isSame(pRoot1, pRoot2)
    || hasSubtree(pRoot1.left, pRoot2)
    || hasSubtree(pRoot1.right, pRoot2)
}

/**
 * 判断两棵树从当前结点开始是否结构相同
 * @param {TreeNode | null} a 树 A 的结点
 * @param {TreeNode | null} b 树 B 的结点
 * @returns {boolean} 是否匹配
 */
function isSame(a, b) {
  if (b === null)
    return true
  if (a === null)
    return false
  if (a.val !== b.val)
    return false
  return isSame(a.left, b.left) && isSame(a.right, b.right)
}

// 构造示例用的树 A：8(8(9, 2(4, 7)), 7)
const treeA = new TreeNode(8, new TreeNode(8, new TreeNode(9), new TreeNode(2, new TreeNode(4), new TreeNode(7))), new TreeNode(7))
// 构造示例用的树 B：8(9, 2)
const treeB = new TreeNode(8, new TreeNode(9), new TreeNode(2))
console.log(`B 是否为 A 的子结构：${hasSubtree(treeA, treeB)}`)
