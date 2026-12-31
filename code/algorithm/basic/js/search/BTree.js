/**
 * B 树
 * 思路：以 4 阶 B 树为例演示查找与插入，每个结点最多 3 个关键字、4 棵子树，
 * 关键字个数达到 4 个时从中间位置分裂，中间关键字上移到父结点
 * 时间复杂度 O(log n)，空间复杂度 O(n)
 */

const ORDER = 4 // B 树的阶

/**
 * 创建结点，叶子结点没有子树
 * @param {boolean} leaf 是否为叶子结点
 * @returns {{ keys: number[], children: object[], leaf: boolean }} B 树结点
 */
function createNode(leaf) {
  return { keys: [], children: [], leaf }
}

/**
 * 查找：返回关键字所在结点和下标，找不到返回 null
 * @param {object} node 子树根结点
 * @param {number} key 目标关键字
 * @returns {{ node: object, pos: number } | null} 查找结果
 */
function search(node, key) {
  let i = 0
  while (i < node.keys.length && key > node.keys[i])
    i++
  if (i < node.keys.length && node.keys[i] === key)
    return { node, pos: i }
  if (node.leaf)
    return null // 到达叶子仍未命中
  return search(node.children[i], key)
}

/**
 * 向以 node 为根的子树插入 key，若发生分裂返回上移的关键字和分裂出的右兄弟，否则返回 null
 * @param {object} node 子树根结点
 * @param {number} key 待插入关键字
 * @returns {{ key: number, right: object } | null} 分裂结果
 */
function insertInto(node, key) {
  if (node.leaf) {
    // 叶子结点：找到插入位置后一次性插入，保持关键字有序
    let i = node.keys.length - 1
    while (i >= 0 && key < node.keys[i])
      i--
    node.keys.splice(i + 1, 0, key)
  }
  else {
    // 内部结点：先下探到对应的子树
    let i = node.keys.length - 1
    while (i >= 0 && key < node.keys[i])
      i--
    const split = insertInto(node.children[i + 1], key)
    if (split !== null) {
      // 子结点分裂，把上移的关键字和右兄弟插入当前结点
      let j = node.keys.length - 1
      while (j >= 0 && split.key < node.keys[j])
        j--
      node.keys.splice(j + 1, 0, split.key)
      node.children.splice(j + 2, 0, split.right)
    }
  }

  if (node.keys.length < ORDER)
    return null // 关键字个数未超过上限，不用分裂

  // 关键字达到 ORDER 个：从中间位置分裂，左半留原结点，右半放到新结点
  const mid = Math.floor(node.keys.length / 2)
  const right = createNode(node.leaf)
  right.keys = node.keys.slice(mid + 1)
  if (!node.leaf) {
    // 右半部分对应的子树一起挪到新结点
    right.children = node.children.slice(mid + 1)
    node.children = node.children.slice(0, mid + 1)
  }
  const promoteKey = node.keys[mid]
  node.keys = node.keys.slice(0, mid)
  return { key: promoteKey, right }
}

let root = createNode(true)

/**
 * 插入入口：根结点分裂时新建根结点，B 树长高一层
 * @param {number} key 待插入关键字
 */
function insert(key) {
  const split = insertInto(root, key)
  if (split === null)
    return
  const newRoot = createNode(false)
  newRoot.keys = [split.key]
  newRoot.children = [root, split.right]
  root = newRoot
}

/**
 * 按层缩进打印整棵树，便于核对结点分裂后的形态
 * @param {object} node 当前结点
 * @param {number} depth 当前深度
 */
function printTree(node, depth) {
  console.log(`${'  '.repeat(depth)}${node.keys.join(' ')}`)
  if (!node.leaf) {
    for (const child of node.children)
      printTree(child, depth + 1)
  }
}

const keys = [10, 20, 5, 6, 12, 30, 7, 17]
for (const key of keys)
  insert(key)

console.log('4 阶 B 树结构：')
printTree(root, 0)

for (const key of [17, 99]) {
  const result = search(root, key)
  console.log(result === null ? `查找 ${key}：失败` : `查找 ${key}：成功，位于结点关键字下标 ${result.pos}`)
}
