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
 * 前序序列化二叉树
 * @param root 二叉树根结点
 * @returns 序列化字符串
 */
export function serialize(root: TreeNode | null): string {
  const parts: string[] = []
  function walk(node: TreeNode | null): void {
    if (node === null) {
      parts.push('#')
      return
    }
    parts.push(String(node.val))
    walk(node.left)
    walk(node.right)
  }
  walk(root)
  return parts.join(',')
}

/**
 * 前序反序列化二叉树
 * @param data 序列化字符串
 * @returns 还原后的根结点
 */
export function deserialize(data: string): TreeNode | null {
  if (!data)
    return null
  const parts = data.split(',')
  let index = 0

  function build(): TreeNode | null {
    const value = parts[index++]
    if (value === undefined || value === '#')
      return null
    const node = new TreeNode(Number(value))
    node.left = build()
    node.right = build()
    return node
  }

  return build()
}
