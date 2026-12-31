---
title: VuePress
permalink: /front-end/vuepress/vuepress-tutorial.html
---

# VuePress：从 Markdown 到站点页面

## 一篇笔记是怎样变成页面的？

以本站为例，源文件是 `docs/front-end/front-framework/vuepress/README.md`，访问路径却是 `/front-end/vuepress/vuepress-tutorial.html`。排查「文件已经写了，为什么访问不到」时，需要分清三件事：VuePress 有没有读到文件、页面生成在哪个地址、部署时又加了什么前缀。

本站使用 core-x 的 `@142vip/vuepress`，版本锁定为 `0.0.1-alpha.37`。与[从 docs 目录启动的示例](/front-end/front-framework/vuepress.html)不同，本站的 `pnpm dev` 执行 `vuepress dev`，以仓库根目录为源目录。入口是根目录的 `vuepress.config.ts`，开发端口由 `.vuepress/config/site.ts` 指定为 `7100`。

### 先查收录范围，再查地址

下面摘出本站的页面和 Markdown 配置，省略了站点信息与主题选项。`defineVipVuepressConfig` 会补上默认的 Vite 打包器和站点主题。

```ts
import { defineVipVuepressConfig, handleImportCodePath } from '@142vip/vuepress'
import { isLinkWithProtocol } from 'vuepress/shared'

export default defineVipVuepressConfig({
  pagePatterns: [
    'docs/**/*.md',
    '!docs/solo-algorithm/template.md',
    'learning-path/**/*.md',
  ],
  markdown: {
    links: { isExternal: isLinkWithProtocol },
    importCode: {
      handleImportPath: handleImportCodePath([
        ['@code', 'code'],
        ['@algorithm', 'code/algorithm'],
      ]),
    },
    headers: { level: [2, 3, 4] },
  },
})
```

- [`pagePatterns`](https://vuejs.press/zh/reference/config.html#pagepatterns) 相对源目录匹配。根目录的 `README.md` 和 `CHANGELOG.md` 不在这两组收录范围内。给未收录的文件加链接不会生成页面。
- 来到页面顶部，看两行 `---` 之间的 [`permalink`](https://vuejs.press/zh/reference/frontmatter.html#permalink)。本页显式指定了地址，因此不能按文件夹名猜链接。能直接访问、却在侧栏找不到时，再对照侧栏链接与该地址。
- `headers.level` 选择二至四级标题作为页面标题索引。正文中的五级标题依然会渲染，不能以目录里是否出现它判断内容有没有生成。

### 引用现有文件，不复制第二份代码

[静态文件部署](/front-end/server-deploy/static-deploy.html)中的 Nginx 配置来自仓库里的真实文件，原文只写一行：

```md
@[code nginx](@code/nginx/static-dist-deploy.conf)
```

[导入代码块](https://vuejs.press/zh/guide/markdown.html#导入代码块)时，`handleImportCodePath` 按配置顺序查找，命中第一条就替换并返回。从仓库根目录运行时，例子会读取 `code/nginx/static-dist-deploy.conf`。若提示文件不存在，先看启动位置和文件名大小写；这里的 `@code` 属于代码导入规则，并没有声明同名的 TypeScript 路径别名。

## 主题选项写在哪一层？

本站把页面外观和行为分成两组参数。以下片段只保留与阅读体验有关的设置：

```ts
import { defineVipVuepressConfig, getVipHopeTheme } from '@142vip/vuepress'

export default defineVipVuepressConfig({
  theme: getVipHopeTheme({
    editLink: false,
    contributors: false,
    changelog: false,
    plugins: {
      slimsearch: {
        indexContent: true,
        locales: { '/': { placeholder: '搜索文章、方法名或框架' } },
      },
    },
  }, {
    closedSource: true,
    table: { header: true, stripe: true },
    business: { confirmExternal: true },
    dock: { columns: false },
  }),
})
```

第一个参数设置主题：本站允许搜索正文，同时显式关闭编辑入口、贡献者和更新记录，所以开发预览里也看不到这些入口。第二个参数控制包提供的行为，例如表头样式、隔行底色、外链确认以及关闭悬浮工具栏中的专栏入口。

`closedSource` 在生产构建时还会清理仓库相关信息，但**不会限制谁能读取静态文件**。不应公开的内容不能靠隐藏链接保护，尤其要留意被导入正文的代码和可被搜索的文字。

### 导航与侧栏共用入口

“能力提升”下的两个考试入口也出现在考试页侧栏。把标题、图标和地址写在同一份列表里，两处都用它：

```ts
import { defineVipNavbarConfig, defineVipSidebarConfig } from '@142vip/vuepress'

const exams = [
  { text: '软件设计师（中级）', icon: 'lucide:monitor-cog', link: '/ruan-kao/soft-design.html' },
  { text: '系统架构设计师（高级）', icon: 'lucide:layers', link: '/ruan-kao/architect.html' },
]

export const navbar = defineVipNavbarConfig([
  { text: '考试', icon: 'lucide:clipboard-check', link: '/ruan-kao.html', children: exams },
])
export const sidebar = defineVipSidebarConfig({ '/ruan-kao.html': exams })
```

以 `/` 开头的链接直接指向站内页面。只有子项使用相对地址时，才需要用 `prefix` 补齐路径。桌面端默认展开各组，手机上可点组名或箭头切换，无需自己监听窗口宽度。

### 标题改了，为什么侧栏没变？

保存文章后，在搜索框输入新标题。搜索索引默认会更新，无需再写 `hotReload: true`。本站的侧栏是手写的，标题改名后还要修改栏目对应的 `.sidebar.ts`。修改站点配置会触发开发服务重启，等终端重新显示预览地址后再看结果。

如果搜索不到，先看 `pagePatterns`，再检查是否禁用了搜索热更新。只有按文件结构生成的侧栏才会随文章增删自动调整。

## 给一篇文章加表格和图

[Redis 首页](/server-end/database/redis/)把缓存命中与回源画成了流程图。图里的节点要短，过期时间、删除失败和读写并发这些细节留给正文。写一个 `mermaid` 代码块就能用站点的全屏和缩放工具，无需在页面里再初始化一次绘图库。

````md
```mermaid
flowchart LR
  A[读缓存] --> B{命中？}
  B -->|是| C[返回缓存值]
  B -->|否| D[查数据库]
```
````

普通对照表直接写 Markdown。列比较多时，在表前加一行注释，固定首列、缩小行高；它只影响紧接着的这一张表。

```md
<!-- vip-table size=small fixed-first -->
| 阶段 | 耗时（ms） |
| --- | ---: |
| 等待连接 | 260 |
| 执行查询 | 35 |
```

实际效果：

<!-- vip-table size=small fixed-first -->
| 阶段 | 耗时（ms） |
| --- | ---: |
| 等待连接 | 260 |
| 执行查询 | 35 |

需要读者自己排序时再用 `VipTable`。打开[接口耗时分析](/battle-interview/end-interview.html)，点三次“耗时”列，依次查看升序、降序和原顺序。给组件传数字 `260`，把单位写在列名里；传入 `'260 ms'` 就成了字符串。

## 本地正常，部署后样式丢失

先检查浏览器网络面板里第一条失败的 CSS 请求，再对照部署路径。本站把 `vipDocSite.getBase(pkg.name)` 的结果传给 VuePress 的 [`base`](https://vuejs.press/zh/reference/config.html#base)。

| 构建方式 | 访问前缀 | 本页的访问路径 |
| --- | --- | --- |
| `pnpm build`，未设置 `NEED_PROXY` | `/` | `/front-end/vuepress/vuepress-tutorial.html` |
| `pnpm build:proxy`，设置 `NEED_PROXY=true` | `/JavaScriptCollection/` | `/JavaScriptCollection/front-end/vuepress/vuepress-tutorial.html` |

本站把以 `/` 开头的文章地址当作站内路由。例如 `[快速开始](/quick-start.html)` 在仓库子路径下会指向 `/JavaScriptCollection/quick-start.html`。`isLinkWithProtocol` 把带协议的地址和 `//` 开头的地址识别为外链，外部站点请写完整网址。

两次构建都写到根目录的 `.vuepress/dist`。如果站点挂在子路径下，浏览器却从域名根路径请求资源，先核对发布的是哪一次产物。不要把部署前缀再写进每篇文章的 `permalink`，否则切回根路径部署时还得逐页修改。
