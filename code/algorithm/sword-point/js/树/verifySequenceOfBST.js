/**
 * 判断数组是否为二叉搜索树的后序遍历序列
 * @param {number[]} sequence 后序遍历序列
 * @returns {boolean} 是否为合法的后序遍历
 */
export function verifySequenceOfBST(sequence) {
  if (sequence.length === 0)
    return true

  const root = sequence[sequence.length - 1]
  // 找到左、右子树的分界点
  let split = 0
  while (split < sequence.length - 1 && sequence[split] < root)
    split++

  // 右子树中的值必须都大于根结点
  for (let i = split; i < sequence.length - 1; i++) {
    if (sequence[i] < root)
      return false
  }

  const left = sequence.slice(0, split)
  const right = sequence.slice(split, sequence.length - 1)
  return verifySequenceOfBST(left) && verifySequenceOfBST(right)
}
