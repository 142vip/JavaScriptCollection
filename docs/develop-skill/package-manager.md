---
title: 依赖管理
permalink: /develop-skill/package-manager.html
---

# 依赖管理

Node.js 生态里常用 `npm`、`pnpm`、`Yarn` 三种包管理器，它们都读写项目根目录的 `package.json`，区别在于依赖的存储方式、安装速度和 workspace 支持。新项目一般优先选 `pnpm`。

## npm

`npm` 随 Node.js 一起安装，不需要单独装。

### 常用命令

```bash
npm init                 # 生成 package.json（npm init -y 跳过询问）
npm install              # 安装 package.json 里的全部依赖
npm install <pkg>        # 安装到 dependencies
npm install -D <pkg>     # 安装到 devDependencies
npm install -g <pkg>     # 全局安装
npm install <pkg>@1.2.3  # 安装指定版本
npm uninstall <pkg>      # 卸载
npm update <pkg>         # 更新
npm ls                   # 查看已安装依赖
npm run <script>         # 执行 scripts 中定义的脚本
npm exec <pkg>           # 临时执行某个包的命令，等价于 npx <pkg>
```

### 切换镜像源

国内访问官方源较慢，可以换用 npmmirror（原淘宝镜像）：

```bash
npm config set registry https://registry.npmmirror.com
npm config get registry      # 查看当前源
npm config delete registry   # 恢复官方源 https://registry.npmjs.org
```

也可以只在当前项目生效：新建 `.npmrc` 写入 `registry=https://registry.npmmirror.com`。

### 登录与发布

```bash
npm login                        # 登录，npm whoami 查看当前用户
npm publish                      # 发布当前包
npm publish --access public      # 作用域包（@scope/name）默认私有，需要显式公开
npm unpublish <pkg>@<version>    # 撤销指定版本，需在发布后 72 小时内且无其他包依赖
```

`npm access` 用来管理已发布包的访问级别：

```bash
npm access public [<package>]       # 设为公开
npm access restricted [<package>]   # 设为私有
npm access ls-packages [<user>]     # 查看用户或团队可访问的包
npm access ls-collaborators [<package>]
```

要点：

- 无作用域的包发布后始终公开；作用域包默认私有，只有付费账号才能发布私有包。
- 子命令不传包名时，作用于当前目录的包。
- `--registry=<地址>` 可以临时指定发布到哪个仓库。

## pnpm

pnpm 用内容寻址的全局存储加硬链接组织 `node_modules`，同一版本依赖在磁盘上只存一份，安装更快、更省空间，并且对 `node_modules` 的“幽灵依赖”问题控制更严格。

### 安装与升级

```bash
npm install -g pnpm@latest     # 通过 npm 安装
brew install pnpm              # macOS Homebrew
scoop install nodejs-lts pnpm  # Windows Scoop
corepack enable pnpm           # 已安装 Corepack 时启用 pnpm
pnpm self-update               # 升级 pnpm 自身
```

### 与 npm 命令对照

| 操作 | npm | pnpm |
|------|-----|------|
| 按锁文件安装 | `npm ci` | `pnpm install --frozen-lockfile` |
| 查看直接依赖 | `npm ls --depth=0` | `pnpm list --depth=0` |
| 安装指定版本 | `npm install <pkg>@1.2.3` | `pnpm add <pkg>@1.2.3` |
| 安装全部依赖 | `npm install` | `pnpm install` |
| 添加生产依赖 | `npm install <pkg>` | `pnpm add <pkg>` |
| 添加开发依赖 | `npm install -D <pkg>` | `pnpm add -D <pkg>` |
| 全局安装 | `npm install -g <pkg>` | `pnpm add -g <pkg>` |
| 卸载 | `npm uninstall <pkg>` | `pnpm remove <pkg>` |
| 更新 | `npm update <pkg>` | `pnpm update <pkg>` |
| 运行脚本 | `npm run <script>` | `pnpm <script>` |
| 执行包命令 | `npx <pkg>` | `pnpm exec <pkg>` 或 `pnpm dlx <pkg>` |

### pnpm add 常用参数

```bash
pnpm add <pkg>              # 写入 dependencies
pnpm add -D <pkg>           # 写入 devDependencies
pnpm add -O <pkg>           # 写入 optionalDependencies
pnpm add -g <pkg>           # 全局安装
pnpm add <pkg>@next         # 安装 next 标签的版本
pnpm add <pkg>@3.0.0        # 安装指定版本
pnpm add <pkg> --filter <workspace-pkg>  # 给指定子包安装
```

参数别名：`-P`（`--save-prod`）、`-D`（`--save-dev`）、`-O`（`--save-optional`）、`-g`（`--global`）。

### 安全限制：依赖脚本

pnpm 10 起，依赖包的生命周期脚本（`preinstall`、`postinstall` 等）默认不会执行，需要在 `pnpm-workspace.yaml` 的 `onlyBuiltDependencies` 中列出的包才允许运行，也可以用 `pnpm approve-builds` 交互确认。这能挡住通过安装脚本执行的供应链攻击。

### workspace

`pnpm-workspace.yaml` 声明哪些目录是子包，例如将应用和公共模块分别放进两个目录：

```yaml
packages:
  - 'code/**'
```

常用命令：

```bash
pnpm install                          # 安装所有子包依赖
pnpm add <pkg> --filter <子包名>       # 只给某个子包装依赖
pnpm --filter <子包名> run build       # 只跑某个子包的脚本
pnpm -r run build                     # 递归执行所有子包的 build
```

子包之间互相引用时写 `"pkg-a": "workspace:*"`，pnpm 会自动软链到本地目录。

### .npmrc 常用配置

```ini
registry=https://registry.npmmirror.com
engine-strict=true          # 严格校验 package.json 的 engines
shamefully-hoist=true       # 把依赖提升到 node_modules 根目录，兼容不识别 pnpm 结构的工具
node-linker=hoisted         # 可选，关闭符号链接改用平铺结构
```

## package.json 字段

```json
{
  "name": "my-app",
  "version": "1.0.0",
  "private": true,
  "packageManager": "pnpm@9.15.0",
  "engines": {
    "node": ">=18.0.0"
  },
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  },
  "dependencies": {},
  "devDependencies": {},
  "peerDependencies": {},
  "optionalDependencies": {}
}
```

- `private: true`：禁止误发布到 npm。
- `packageManager`：锁定包管理器和版本，配合 Corepack 使用。
- `engines`：声明 Node.js 等运行环境版本要求，配合 `engine-strict=true` 才会阻断安装。
- 版本号遵循 SemVer：`^1.2.3` 允许升级到 `1.x` 的最新版本，`~1.2.3` 只允许 `1.2.x`，不带符号则精确锁定。

## 参考资料

- pnpm 官方文档：<https://pnpm.io/zh/>
- npm 官方文档：<https://docs.npmjs.com/>
- npmmirror 镜像站：<https://npmmirror.com/>
