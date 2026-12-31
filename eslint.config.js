import { defineVipEslintConfig } from '@142vip/eslint-config'

/**
 * Markdown 内嵌代码块放宽规则：
 * 文档中的示例多为教学演示（ES5/ES6 写法对照、语法反例、旧版 API 用法等），
 * 部分示例本身无法作为独立脚本运行，逐条按业务代码标准改写会破坏示例原意。
 * 此处仅针对虚拟代码块文件放宽，不影响 .js / .ts 源码的校验。
 */
const markdownCodeBlockRules = {
  'accessor-pairs': 'off',
  'antfu/top-level-function': 'off',
  'block-scoped-var': 'off',
  'constructor-super': 'off',
  'import/no-mutable-exports': 'off',
  'new-cap': 'off',
  'no-compare-neg-zero': 'off',
  'no-cond-assign': 'off',
  'no-const-assign': 'off',
  'no-empty': 'off',
  'no-empty-pattern': 'off',
  'no-extra-bind': 'off',
  'no-extend-native': 'off',
  'no-new': 'off',
  'no-new-func': 'off',
  'no-proto': 'off',
  'no-redeclare': 'off',
  'no-restricted-globals': 'off',
  'no-restricted-properties': 'off',
  'no-self-compare': 'off',
  'no-sequences': 'off',
  'no-sparse-arrays': 'off',
  'no-unsafe-negation': 'off',
  'no-unexpected-multiline': 'off',
  'no-use-before-define': 'off',
  'no-var': 'off',
  'node/handle-callback-err': 'off',
  'node/no-exports-assign': 'off',
  'prefer-arrow-callback': 'off',
  'prefer-const': 'off',
  'prefer-promise-reject-errors': 'off',
  'prefer-rest-params': 'off',
  'prefer-spread': 'off',
  'regexp/strict': 'off',
  'style/no-mixed-operators': 'off',
  'style/template-tag-spacing': 'off',
  'symbol-description': 'off',
  'ts/no-unsafe-function-type': 'off',
  'unicorn/error-message': 'off',
  'unicorn/no-new-array': 'off',
  'unicorn/prefer-includes': 'off',
  'unicorn/prefer-node-protocol': 'off',
  'unicorn/prefer-number-properties': 'off',
  'use-isnan': 'off',
  'vars-on-top': 'off',
}

export default defineVipEslintConfig({
  ignores: [
    '**/CHANGELOG.md',
    '**/changelog.md',
  ],
  rules: {},
}, {
  // 教学示例用 log 展示运行结果；站点配置和组件仍按默认规则检查。
  name: 'jsc/examples',
  files: ['code/**/*.{js,ts}'],
  rules: {
    'no-console': ['error', { allow: ['log', 'warn', 'error'] }],
  },
}, {
  name: 'vip/markdown/code-blocks',
  files: ['**/*.md/**'],
  rules: markdownCodeBlockRules,
}, {
  // sequelize 示例片段被文档 @[code] 直接引入，不是可运行脚本，允许顶层 await
  name: 'vip/sequelize/apis-demo',
  files: ['code/orm/sequelize/apis-demo/**/*.js'],
  rules: {
    'antfu/no-top-level-await': 'off',
  },
})
