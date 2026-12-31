import { vipDocSite, VipPackageJSON } from '@142vip/utils'

interface PackageMeta {
  description: string
  authorInfo: {
    homePage: string
  }
}

export const pkg = VipPackageJSON.getPackageJSON<PackageMeta>()

/** 站点标题 */
export const siteTitle = 'JavaScriptCollection'

/** 站点描述（与 package.json 保持一致） */
export const siteDescription = pkg.description

/** 站点域名（无尾部斜杠） */
export const siteOrigin = pkg.authorInfo.homePage.replace(/\/$/, '')

/**
 * 站点 base 路径
 * - `NEED_PROXY=true` 时为 `/{pkg.name}/`
 * - 否则为 `/`
 */
export const siteBase = vipDocSite.getBase(pkg.name)

/** 本地开发端口 */
export const siteDevPort = 7100

// 浅色与深色背景使用不同亮度的站点标志。
export const siteLogo = '/logo.png'
export const siteLogoDark = '/logo-dark.png'

/** 分享图始终指向主站，镜像站的部署前缀只用于站内资源 */
export const siteLogoUrl = new URL(siteLogo, siteOrigin).href
