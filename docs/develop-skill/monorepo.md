---
title: Monorepo
permalink: /develop-skill/monorepo.html
---

# Monorepo

一个仓库里同时维护文档应用和组件库，改一个按钮就能在同一次评审里看到文档示例的变化。但把两个目录放到一起并不会自动建立依赖。下面让 `pnpm` 负责工作区和依赖关系，再让 `TurboRepo` 根据这层关系安排构建顺序。

## pnpm

假设根目录下有两个包：`apps/docs/package.json` 的 `name` 是 `@demo/docs`，`packages/ui/package.json` 的 `name` 是 `@demo/ui`。两者都已定义自己的 `build` 脚本。先在根目录用 `pnpm-workspace.yaml` 声明成员：

```yaml
packages:
  - 'apps/*'
  - 'packages/*'
```

再把下面的依赖写入 **`apps/docs/package.json`**，而不是根目录。这样即使只看应用的清单，也知道它需要组件库。

```json
{
  "dependencies": {
    "@demo/ui": "workspace:*"
  }
}
```

[`workspace:*`](https://pnpm.io/workspaces) 要求解析到工作区内的包。如果把库的 `name` 写成了 `@demo/components`，即使目录依然叫 `ui`，安装也会失败，不会悄悄下载同名的远端包。

```bash
pnpm install
pnpm --filter @demo/docs list --depth 0
```

第二条命令应列出 `@demo/ui` 指向本地 `packages/ui` 的链接。若列表里没有它，先检查工作区的目录匹配规则，再核对包名和依赖所在的清单。

### 省略号放在哪边？

| [过滤条件](https://pnpm.io/filtering) | 选中范围 | 适合的场景 |
| --- | --- | --- |
| `pnpm --filter "@demo/docs" run build` | 只选文档应用 | 组件库已有可用产物 |
| `pnpm --filter "@demo/docs..." run build` | 应用及其工作区依赖 | 从干净目录开始构建应用 |
| `pnpm --filter "...@demo/ui" run build` | 组件库及依赖它的工作区成员 | 评估修改组件库会影响哪些应用 |

后两条在这个双包例子里都选中两个包。再加一个也依赖 `@demo/ui` 的 `@demo/admin`，只有第三条会把管理端一起选中。

## TurboRepo

`turbo` 支持在 `pnpm`、`Yarn` 和 `npm` 上使用，目前支持以下平台：

- macOS darwin 64-bit (Intel), ARM 64-bit (Apple Silicon)
- Linux 64-bit, ARM 64-bit
- Windows 64-bit, ARM 64-bit

### 安装

在已有工作区的根 `package.json` 中写明实际使用的 `packageManager`（例如 `pnpm@9.15.0`），并把 Turbo 作为根目录的开发依赖安装。下面使用 Turborepo 2 的 `tasks` 配置。

```bash
pnpm add -Dw turbo@2
```

假设两个包的 `build` 都把文件写到各自的 `dist` 目录，在根目录创建 `turbo.json`：

```json
{
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**"]
    }
  }
}
```

`^build` 表示当前包开始构建前，先构建它所依赖的包。这里得到的是 `@demo/ui#build` 在前、`@demo/docs#build` 在后。Turbo 调用的是各个包已有的脚本，不会替包生成编译命令。

### 先核对顺序，再验证缓存

```bash
pnpm exec turbo run build --filter=@demo/docs --dry=json
pnpm exec turbo run build --filter=@demo/docs
```

第一条[只打印任务计划](https://turborepo.dev/docs/reference/run)，不会编译。找到 `@demo/docs#build`，检查其 `dependencies` 是否列出了 `@demo/ui#build`。如果没有，先回到应用的依赖声明检查，而不是手工调整目录顺序。

第二条真正运行任务。在输入不变、缓存可用的情况下再执行一次，应看到缓存命中。`outputs` 的路径相对各包目录；如果文档应用实际写入 `.vuepress/dist`，就必须把这个目录纳入它的输出规则。否则即使命中缓存、回放了上次的成功日志，也不能从缓存恢复缺失的站点文件。

## 参考资料

- [在已有仓库接入 Turborepo](https://turborepo.dev/docs/getting-started/add-to-existing-repository)
- [任务依赖与构建顺序](https://turborepo.dev/docs/crafting-your-repository/configuring-tasks)
- [缓存的输入和输出](https://turborepo.dev/docs/crafting-your-repository/caching)
