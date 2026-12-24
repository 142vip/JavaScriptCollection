export const DevelopSkillSidebar = [
  {
    text: '软件安装',
    link: '/develop-skill/software-install.html',
  },
  {
    text: 'npm&pnpm&yarn',
    link: '/develop-skill/package-manager.html',
  },
  {
    text: 'monorepo',
    link: '/develop-skill/monorepo.html',
  },
  {
    text: '编译工具',
    // collapsible: true,
    prefix: 'build-tools',
    children: [
      {
        text: 'webpack',
        link: '/develop-skill/build-tools/webpack.html',
      },
      {
        text: 'vite',
        link: '/develop-skill/build-tools/vite.html',
      },
    ],
  },
  {
    text: '代码管理',
    prefix: 'code-manager',
    children: [
      {
        text: 'GIT',
        link: '/develop-skill/code-manager/git.html',
      },
      {
        text: '托管平台',
        link: '/develop-skill/code-manager/code-platform.html',
      },
      {
        text: '流水线',
        link: '/develop-skill/code-manager/github-actions.html',
      },
      {
        text: 'CI & CD',
        link: '/develop-skill/code-manager/ci-cd.html',
      },
      {
        text: 'Jenkins',
        link: '/develop-skill/code-manager/jenkins.html',
      },
    ],
  },
  {
    text: '代码风格',
    // collapsible: true,
    prefix: 'code-style',
    children: [
      {
        text: 'Eslint',
        link: '/develop-skill/code-style/eslint.html',
      },
      {
        text: 'Prettier',
        link: '/develop-skill/code-style/prettier.html',
      },
      {
        text: '工程化规范',
        link: '/develop-skill/code-style/engineering-lint.html',
      },
    ],
  },

]
