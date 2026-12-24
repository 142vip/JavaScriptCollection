export class TreeNode {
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
 * 序列化二叉树，按前序遍历顺序拼接结点值，空结点用 # 表示
 * @param root 二叉树根结点
 * @returns 序列化后的字符串
 */
export function serializeTree(root: TreeNode | null): string {
  if (root === null)
    return '#'
  const left = serializeTree(root.left)
  const right = serializeTree(root.right)
  return `${root.val},${left},${right}`
}

/**
 * 反序列化二叉树
 * @param data serializeTree 生成的字符串
 * @returns 还原后的二叉树根结点
 */
export function deserializeTree(data: string): TreeNode | null {
  const values = data.split(',')
  let index = 0

  function build(): TreeNode | null {
    if (index >= values.length)
      return null
    const value = values[index]
    index += 1
    if (value === '#')
      return null
    const node = new TreeNode(Number(value))
    node.left = build()
    node.right = build()
    return node
  }

  return build()
}
