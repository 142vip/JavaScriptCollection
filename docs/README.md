---
home: true
title: 首页
permalink: /
heroAlt: 屈身守分 以待天时
heroText: JavaScriptCollection
tagline: 理论 + 实战笔记，持续更新
actions:
  - text: 快速开刷
    link: /quick-start.md
    type: primary
    icon: 'lucide:zap'
  - text: 公众号文章
    link: https://142vip.cn/extra/wechat
    type: secondary
    icon: /assets/icons/wechat.png
  - text: 工作机会
    link: /job-chance/job-poster-bytedance.md
    type: secondary
    icon: 'lucide:briefcase'
highlights:
  - features:
      - title: SOLO算法
        icon: 'lucide:workflow'
        details: 题目整理、通过的代码与解题思路记录
        link: /solo-algorithm/
      - title: Battle面试官
        icon: 'lucide:mic'
        details: 校招、社招面试题与面经整理，总结常见问题与答题经验
        link: /battle-interview/
      - title: 开发技巧
        icon: 'lucide:terminal'
        details: 汇总软件安装、编译配置、代码管理等日常开发技巧
        link: /develop-skill/
      - title: 前端
        icon: 'lucide:layout-template'
        details: 前端基础知识、常用框架与部署方案整理
        link: /front-end/
      - title: 后端
        icon: 'lucide:server'
        details: 后端基础知识、框架使用与封装，以及项目开发和部署记录
        link: /server-end/
      - title: 微服务架构
        icon: 'lucide:network'
        details: 网关、服务调用、ELK、消息中间件等微服务组件与架构笔记
        link: /microservice/
      - title: 读书整理
        icon: 'lucide:book-open'
        details: 技术书籍与人文社科类读书笔记
        link: /read-books/
      - title: 公众号文章
        icon: /assets/icons/wechat.png
        details: 不定期同步公众号文章
        link: https://142vip.cn/extra/wechat

  - header: 我的开源
    features:
      - title: '@142vip/core-x'
        icon: /assets/icons/core-x.ico
        details: 核心库开源，x代表一切可能性
        link: https://github.com/142vip/core-x
      - title: 408CSFamily
        icon: /assets/icons/408csfamily.png
        details: 计算机408专业课
        link: https://github.com/142vip/408CSFamily
      - title: JavaScriptCollection
        icon: /assets/icons/javascriptcollection.ico
        details: Node.js全栈技能包
        link: https://github.com/142vip/JavaScriptCollection
---

[//]: # '<BiliBili bvid="BV1rd4y1V7tB"  />'
[//]: # '<XiGua id="7195198927220834868" />'

---

### 本地浏览

受平台和网络影响，在线浏览可能出现加载慢或打不开的情况，建议克隆到本地阅读。

> **以下命令默认你已安装 [Git](https://git-scm.com/download)、[npm](https://www.npmjs.com/)、[pnpm](https://www.pnpm.cn/)、[Node.js](http://nodejs.cn)，并了解基本用法。**

```bash:no-line-numbers
# 打开终端，克隆仓库
git clone https://github.com/142vip/JavaScriptCollection.git

# 进入项目目录
cd JavaScriptCollection/

# 如果已经克隆过仓库，先拉取最新代码
git pull

# 查看 Node.js、pnpm 版本
node -v
pnpm -v

# 执行脚本安装依赖
./scripts/ci

# 或者直接安装依赖
pnpm install

# 启动本地开发服务，然后访问 http://localhost:7100
pnpm dev
```

启动后访问：[http://localhost:7100](http://localhost:7100)

### 在线浏览

- 稳定版：<https://code.142vip.cn>

> 主站访问较慢或打不开时，可以使用以下托管地址

- GitHub：<https://142vip.github.io/JavaScriptCollection>
- Netlify：<https://js-collection.netlify.app>
- Vercel：<https://js-collection.vercel.app>

<!-- @include: ../README.md#we-media -->
