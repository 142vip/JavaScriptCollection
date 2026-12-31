/**
 * 二叉树的序列化与反序列化
 * 思路：前序遍历序列化，空结点用 # 占位，反序列化时按同样的前序顺序递归还原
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
 * 前序序列化二叉树
 */
function serializeTree(root: TreeNode | null): string {
  if (root === null)
    return '#'
  const left: string = serializeTree(root.left)
  const right: string = serializeTree(root.right)
  return `${root.val},${left},${right}`
}

/**
 * 前序反序列化二叉树
 */
function deserializeTree(data: string): TreeNode | null {
  const values: string[] = data.split(',')
  let index: number = 0

  /**
   * 按前序顺序取出一个结点并递归构建子树
   */
  function build(): TreeNode | null {
    if (index >= values.length)
      return null
    const value: string = values[index]
    index += 1
    if (value === '#')
      return null
    const node: TreeNode = new TreeNode(Number(value))
    node.left = build()
    node.right = build()
    return node
  }

  return build()
}

// 构造示例用的二叉树：{1, 2, 3, 4, 5}
const root: TreeNode = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3))
const data: string = serializeTree(root)
console.log(`序列化结果：${data}`)
const restored: TreeNode | null = deserializeTree(data)
console.log(`反序列化后再序列化：${serializeTree(restored)}`)
