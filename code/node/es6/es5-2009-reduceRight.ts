import { log } from 'node:console'

const nums = [12, 14, 33, 25, 28]

// 使用字符串拼接，便于观察从右到左的访问顺序。
const result = nums.reduceRight((text, n) => text ? `${text} / ${n}` : String(n), '')
log(result) // 28 / 25 / 33 / 14 / 12
