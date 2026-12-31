/**
 * 序列化二叉树
 * 思路：前序遍历序列化，空结点用 # 占位，反序列化时按同样的前序顺序递归还原
 * 时间复杂度 O(n)，空间复杂度 O(h)，h 为树高
 */

class TreeNode {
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
function serialize(root) {
  const parts = []
  /**
   * 前序遍历收集结点文本
   * @param {TreeNode | null} node 当前结点
   */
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
function deserialize(data) {
  if (!data)
    return null
  const parts = data.split(',')
  let index = 0

  /**
   * 按前序顺序取出一个结点并递归构建子树
   * @returns {TreeNode | null} 构建出的结点
   */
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

// 构造示例用的二叉树：{1, 2, 3, null, null, 4, 5}
const root = new TreeNode(1, new TreeNode(2), new TreeNode(3, new TreeNode(4), new TreeNode(5)))
const data = serialize(root)
console.log(`序列化结果：${data}`)
const restored = deserialize(data)
console.log(`反序列化后再序列化：${serialize(restored)}`)
