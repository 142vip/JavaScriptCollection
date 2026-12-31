export const DevelopSkillSidebar = [
  {
    text: '软件安装',
    link: '/develop-skill/software-install.html',
  },
  {
    text: '依赖管理',
    link: '/develop-skill/package-manager.html',
  },
  {
    text: 'Monorepo',
    link: '/develop-skill/monorepo.html',
  },
  {
    text: '编译工具',
    icon: 'lucide:hammer',
    // collapsible: true,
    children: [
      {
        text: 'Webpack',
        link: '/develop-skill/build-tools/webpack.html',
      },
      {
        text: 'Vite',
        link: '/develop-skill/build-tools/vite.html',
      },
    ],
  },
  {
    text: '代码管理',
    icon: 'lucide:git-branch',
    children: [
      {
        text: 'Git',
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
        text: 'CI/CD',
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
    icon: 'lucide:brush',
    // collapsible: true,
    children: [
      {
        text: 'ESLint',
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
