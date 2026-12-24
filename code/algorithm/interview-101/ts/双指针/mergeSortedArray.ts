/**
 * 合并两个有序的数组
 * @param a 升序数组 A
 * @param b 升序数组 B
 * @returns 合并后的升序数组
 */
export function mergeSortedArray(a: number[], b: number[]): number[] {
  const result: number[] = []
  let i = 0
  let j = 0
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) {
      result.push(a[i])
      i += 1
    }
    else {
      result.push(b[j])
      j += 1
    }
  }
  while (i < a.length) {
    result.push(a[i])
    i += 1
  }
  while (j < b.length) {
    result.push(b[j])
    j += 1
  }
  return result
}
