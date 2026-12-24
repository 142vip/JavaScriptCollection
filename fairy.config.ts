import { defineFairyConfig } from '@142vip/fairy-cli'

/**
 * 本仓工程化差异（基座是 `@142vip/fairy-cli`）。
 *
 * `pnpm i` 会跑该包的 postinstall：发布物已含 `dist`，不再编译，并写入 git hooks。
 * 根 `package.json` 不再写 lifecycle `postinstall`。`pnpm-workspace.yaml` 里须允许 `@142vip/fairy-cli` 的 install 脚本，否则这条链不会跑。
 *
 * 默认已含 `commitmsg` / `preinstall`，以及 `fa run` 的 `clean` / `clean:cache` / `clean:dist` / `clean:hooks` / `sync`。
 * 本仓关闭 `precommit`（`false` 覆盖默认的 `npx fa lint --fix`）。检查代码直接跑 `npx fa lint` / `npx fa lint --fix`。
 * `hooks` 同名键整段覆盖。`fa run` 以根 `package.json` 的 `scripts` 为准，同名时不会用到这里。
 *
 * `commit.quiet` 让 `pnpm check:commit`（`npx fa commit`）只校验 commit-msg，不进入交互。
 * `release` 对应 `pnpm release`（`fa release --vip`，filter 与 check-branch 写在这里）。
 *  `--check-release` 只留在 `check:release`，避免 `fa release` 变成只做预检。
 */
export default defineFairyConfig({
  hooks: {
    /** 不安装 git pre-commit；提交说明仍由默认 commit-msg 校验 */
    precommit: false,
  },
  commit: {
    quiet: true,
  },
  release: {
    vip: true,
    checkBranch: [
      'next',
      'main',
    ],
  },
})
