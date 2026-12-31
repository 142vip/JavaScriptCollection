/**
 * 二叉树的镜像
 * 思路：递归镜像左右子树，再把当前结点的左右孩子交换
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
 * 求二叉树的镜像（原地修改并返回根结点）
 */
function mirror(root: TreeNode | null): TreeNode | null {
  if (root === null)
    return null
  // 先分别镜像左右子树，再交换
  const left: TreeNode | null = mirror(root.left)
  const right: TreeNode | null = mirror(root.right)
  root.left = right
  root.right = left
  return root
}

/**
 * 前序遍历收集结点值，用于验证镜像结果
 */
function preOrder(node: TreeNode | null, result: number[]): void {
  if (node === null)
    return
  result.push(node.val)
  preOrder(node.left, result)
  preOrder(node.right, result)
}

// 构造示例用的二叉树：1(2(4, null), 3(null, 5))
const root: TreeNode = new TreeNode(1, new TreeNode(2, new TreeNode(4)), new TreeNode(3, null, new TreeNode(5)))
const mirrored: TreeNode | null = mirror(root)
const values: number[] = []
preOrder(mirrored, values)
console.log(`镜像后的前序遍历：${values.join(', ')}`)
