/**
 * 二叉树的序列化与反序列化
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
 * @returns {string} 序列化后的字符串
 */
function serializeTree(root) {
  if (root === null)
    return '#'
  const left = serializeTree(root.left)
  const right = serializeTree(root.right)
  return `${root.val},${left},${right}`
}

/**
 * 前序反序列化二叉树
 * @param {string} data serializeTree 生成的字符串
 * @returns {TreeNode | null} 还原后的二叉树根结点
 */
function deserializeTree(data) {
  const values = data.split(',')
  let index = 0

  /**
   * 按前序顺序取出一个结点并递归构建子树
   * @returns {TreeNode | null} 构建出的子树根结点
   */
  function build() {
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

// 构造示例用的二叉树：{1, 2, 3, 4, 5}
const root = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3))
const data = serializeTree(root)
console.log(`序列化结果：${data}`)
const restored = deserializeTree(data)
console.log(`反序列化后再序列化：${serializeTree(restored)}`)
