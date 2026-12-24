export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 前序序列化二叉树
 * @param {TreeNode | null} root 二叉树根结点
 * @returns {string} 序列化字符串
 */
export function serialize(root) {
  const parts = []
  function walk(node) {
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
 * @param {string} data 序列化字符串
 * @returns {TreeNode | null} 还原后的根结点
 */
export function deserialize(data) {
  if (!data)
    return null
  const parts = data.split(',')
  let index = 0

  function build() {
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
