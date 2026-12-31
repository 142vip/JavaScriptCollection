/**
 * B 树
 * 思路：以 4 阶 B 树为例演示查找与插入，每个结点最多 3 个关键字、4 棵子树，
 * 关键字个数达到 4 个时从中间位置分裂，中间关键字上移到父结点
 * 时间复杂度 O(log n)，空间复杂度 O(n)
 */

const ORDER: number = 4 // B 树的阶

interface BTreeNode {
  keys: number[]
  children: BTreeNode[]
  leaf: boolean
}

interface SplitResult {
  key: number
  right: BTreeNode
}

interface SearchResult {
  node: BTreeNode
  pos: number
}

/**
 * 创建结点，叶子结点没有子树
 * @param leaf 是否为叶子结点
 * @returns B 树结点
 */
function createNode(leaf: boolean): BTreeNode {
  return { keys: [], children: [], leaf }
}

/**
 * 查找：返回关键字所在结点和下标，找不到返回 null
 * @param node 子树根结点
 * @param key 目标关键字
 * @returns 查找结果，未命中返回 null
 */
function search(node: BTreeNode, key: number): SearchResult | null {
  let i: number = 0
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
 * @param node 子树根结点
 * @param key 待插入关键字
 * @returns 分裂结果，未分裂返回 null
 */
function insertInto(node: BTreeNode, key: number): SplitResult | null {
  if (node.leaf) {
    // 叶子结点：找到插入位置后一次性插入，保持关键字有序
    let i: number = node.keys.length - 1
    while (i >= 0 && key < node.keys[i])
      i--
    node.keys.splice(i + 1, 0, key)
  }
  else {
    // 内部结点：先下探到对应的子树
    let i: number = node.keys.length - 1
    while (i >= 0 && key < node.keys[i])
      i--
    const split: SplitResult | null = insertInto(node.children[i + 1], key)
    if (split !== null) {
      // 子结点分裂，把上移的关键字和右兄弟插入当前结点
      let j: number = node.keys.length - 1
      while (j >= 0 && split.key < node.keys[j])
        j--
      node.keys.splice(j + 1, 0, split.key)
      node.children.splice(j + 2, 0, split.right)
    }
  }

  if (node.keys.length < ORDER)
    return null // 关键字个数未超过上限，不用分裂

  // 关键字达到 ORDER 个：从中间位置分裂，左半留原结点，右半放到新结点
  const mid: number = Math.floor(node.keys.length / 2)
  const right: BTreeNode = createNode(node.leaf)
  right.keys = node.keys.slice(mid + 1)
  if (!node.leaf) {
    // 右半部分对应的子树一起挪到新结点
    right.children = node.children.slice(mid + 1)
    node.children = node.children.slice(0, mid + 1)
  }
  const promoteKey: number = node.keys[mid]
  node.keys = node.keys.slice(0, mid)
  return { key: promoteKey, right }
}

let root: BTreeNode = createNode(true)

/**
 * 插入入口：根结点分裂时新建根结点，B 树长高一层
 * @param key 待插入关键字
 */
function insert(key: number): void {
  const split: SplitResult | null = insertInto(root, key)
  if (split === null)
    return
  const newRoot: BTreeNode = createNode(false)
  newRoot.keys = [split.key]
  newRoot.children = [root, split.right]
  root = newRoot
}

/**
 * 按层缩进打印整棵树，便于核对结点分裂后的形态
 * @param node 当前结点
 * @param depth 当前深度
 */
function printTree(node: BTreeNode, depth: number): void {
  console.log(`${'  '.repeat(depth)}${node.keys.join(' ')}`)
  if (!node.leaf) {
    for (const child of node.children)
      printTree(child, depth + 1)
  }
}

const keys: number[] = [10, 20, 5, 6, 12, 30, 7, 17]
for (const key of keys)
  insert(key)

console.log('4 阶 B 树结构：')
printTree(root, 0)

const queries: number[] = [17, 99]
for (const key of queries) {
  const result: SearchResult | null = search(root, key)
  console.log(result === null ? `查找 ${key}：失败` : `查找 ${key}：成功，位于结点关键字下标 ${result.pos}`)
}
