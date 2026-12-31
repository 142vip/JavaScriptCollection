/**
 * 二叉搜索树的后序遍历序列
 * 思路：后序最后一个值是根，前面部分按小于根、大于根划分左右子树，右子树出现小于根的值则不合法，再递归校验左右两段
 * 时间复杂度 O(n^2)，空间复杂度 O(n)
 */

/**
 * 判断数组是否为二叉搜索树的后序遍历序列
 */
function verifySequenceOfBST(sequence: number[]): boolean {
  if (sequence.length === 0)
    return true

  const root: number = sequence[sequence.length - 1]
  // 找到左、右子树的分界点
  let split: number = 0
  while (split < sequence.length - 1 && sequence[split] < root)
    split++

  // 右子树中的值必须都大于根结点
  for (let i = split; i < sequence.length - 1; i++) {
    if (sequence[i] < root)
      return false
  }

  const left: number[] = sequence.slice(0, split)
  const right: number[] = sequence.slice(split, sequence.length - 1)
  return verifySequenceOfBST(left) && verifySequenceOfBST(right)
}

/**
 * 打印序列及其校验结果
 */
function printVerify(sequence: number[]): void {
  console.log(`[${sequence.join(', ')}] 是否合法：${verifySequenceOfBST(sequence)}`)
}

printVerify([1, 3, 2])
printVerify([5, 7, 6, 9, 11, 10, 8])
printVerify([7, 4, 6, 5])
