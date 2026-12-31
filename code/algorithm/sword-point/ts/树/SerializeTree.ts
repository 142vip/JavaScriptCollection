/**
 * 序列化二叉树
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
function serialize(root: TreeNode | null): string {
  const parts: string[] = []
  /**
   * 前序遍历收集结点文本
   */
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
 */
function deserialize(data: string): TreeNode | null {
  if (!data)
    return null
  const parts: string[] = data.split(',')
  let index: number = 0

  /**
   * 按前序顺序取出一个结点并递归构建子树
   */
  function build(): TreeNode | null {
    const value: string | undefined = parts[index++]
    if (value === undefined || value === '#')
      return null
    const node: TreeNode = new TreeNode(Number(value))
    node.left = build()
    node.right = build()
    return node
  }

  return build()
}

// 构造示例用的二叉树：{1, 2, 3, null, null, 4, 5}
const root: TreeNode = new TreeNode(1, new TreeNode(2), new TreeNode(3, new TreeNode(4), new TreeNode(5)))
const data: string = serialize(root)
console.log(`序列化结果：${data}`)
const restored: TreeNode | null = deserialize(data)
console.log(`反序列化后再序列化：${serialize(restored)}`)
