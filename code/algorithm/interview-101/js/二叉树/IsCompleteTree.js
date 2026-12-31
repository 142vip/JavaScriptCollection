/**
 * 判断是否为完全二叉树
 * 思路：层序遍历把空孩子也入队，遇到空结点后若再出现非空结点则不是完全二叉树
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 判断是不是完全二叉树
 * @param {TreeNode | null} root 二叉树根结点
 * @returns {boolean} 是否是完全二叉树
 */
function isCompleteTree(root) {
  if (root === null)
    return true
  const queue = [root]
  let missing = false
  while (queue.length > 0) {
    const current = queue.shift()
    if (current === null) {
      missing = true
      continue
    }
    if (missing)
      return false
    queue.push(current.left, current.right)
  }
  return true
}

// 完全二叉树：{1, 2, 3, 4, 5}
const complete = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3))
// 非完全二叉树：{1, 2, 3, null, 4}
const incomplete = new TreeNode(1, new TreeNode(2, null, new TreeNode(4)), new TreeNode(3))
console.log(`二叉树 [1, 2, 3, 4, 5] 是否为完全二叉树：${isCompleteTree(complete)}`)
console.log(`二叉树 [1, 2, 3, null, 4] 是否为完全二叉树：${isCompleteTree(incomplete)}`)
