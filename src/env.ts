
/**
 * 构建目标开关。
 *
 * `import.meta.env.TARGET` 只在这里读取一次，由 vite.config.ts 的 `define`
 * 在编译期替换为字面量，因此下列开关都是可被 tree-shaking 的常量。
 * 其它模块请勿再直接读取 `import.meta.env.TARGET` / `import.meta.env.SSR`。
 */
const TARGET = import.meta.env.TARGET

/** `server`：SSR 构建，运行于 Node/Deno/Bun，配套 HTTP 服务。 */
export const isServer = TARGET === 'server'
/** `client`：WebUI 的浏览器端 bundle，由 `server` 注水。 */
export const isClient = TARGET === 'client'
/** `pages`：纯静态页面，没有配套服务端。 */
export const isPages = TARGET === 'pages'
/** `dsh`：DeepSeek 插件（Node 库）。 */
export const isDsh = TARGET === 'dsh'
/** `koishi`：Koishi 机器人插件（Node 库）。 */
export const isKoishi = TARGET === 'koishi'

/** 运行在浏览器中（`client` 或 `pages`）。 */
export const isBrowser = isClient || isPages
/** Node 插件（`dsh` 或 `koishi`），宿主不保证提供原生 `Temporal`。 */
export const isPlugin = isDsh || isKoishi
/** 与 HTTP 服务端配套（`server` 或 `client`），可使用服务端接口。 */
export const hasServer = isServer || isClient
/** 可解析 HTML：浏览器 bundle 不打包 cheerio。 */
export const hasCheerio = !isBrowser
/** 配置可持久化到本地缓存（`server` 的 FsCache 或 `pages` 的 WebCache）。 */
export const canPersist = isServer || isPages
