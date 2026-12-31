export const AlgorithmSidebar = [
  {
    text: '基础算法',
    icon: 'lucide:brain-circuit',
    children: [
      {
        text: '算法时间、空间复杂度分析',
        link: '/algorithm/complexity.html',
      },
      {
        text: '查找算法',
        icon: 'lucide:scan-search',
        children: [
          { text: '顺序查找', link: '/algorithm/search/sequential.html' },
          { text: '折半查找', link: '/algorithm/search/binary.html' },
          { text: '分块查找', link: '/algorithm/search/block.html' },
          { text: 'B 树和 B+ 树', link: '/algorithm/search/b-tree.html' },
          { text: '散列（Hash）表', link: '/algorithm/search/hash-table.html' },
          { text: '字符串模式匹配（KMP）', link: '/algorithm/search/kmp.html' },
        ],
      },
      {
        text: '排序算法',
        icon: 'lucide:arrow-down-wide-narrow',
        children: [
          { text: '插入排序', link: '/algorithm/sort/insertion.html' },
          { text: '交换排序', link: '/algorithm/sort/swap.html' },
          { text: '选择排序', link: '/algorithm/sort/selection.html' },
          { text: '归并排序', link: '/algorithm/sort/merge.html' },
          { text: '基数排序', link: '/algorithm/sort/radix.html' },
        ],
      },
    ],
  },
]
