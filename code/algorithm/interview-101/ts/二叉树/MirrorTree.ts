/**
 * 二叉树的镜像
 * 思路：递归交换每个结点的左右子树
 * 时间复杂度 O(n)，空间复杂度 O(h)，h 为树高
 */

class TreeNode {
  val: number
  left: TreeNode | null
  right: TreeNode | null

  constructor(val: number, left: TreeNode | null = null, right: TreeNode | null = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 求二叉树的镜像（原地交换左右子树）
 */
function mirrorTree(root: TreeNode | null): TreeNode | null {
  if (root === null)
    return null
  const left: TreeNode | null = root.left
  root.left = root.right
  root.right = left
  mirrorTree(root.left)
  mirrorTree(root.right)
  return root
}

/**
 * 二叉树前序遍历
 */
function preorder(root: TreeNode | null): number[] {
  const result: number[] = []

  /**
   * 递归收集结点值
   */
  function dfs(node: TreeNode | null): void {
    if (node === null)
      return
    result.push(node.val)
    dfs(node.left)
    dfs(node.right)
  }

  dfs(root)
  return result
}

// 构造示例用的二叉树：{1, 2, 3, 4, 5}
const root: TreeNode = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3))
const mirrored: TreeNode | null = mirrorTree(root)
console.log(`镜像后的前序遍历：[${preorder(mirrored).join(', ')}]`)
