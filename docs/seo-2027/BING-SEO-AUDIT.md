# Bing 技术 SEO 检查（BING-SEO-AUDIT）

> 检查日期：2026-12-02（V3.0 第一批，本地构建 + 预览站）。工具：`npm test`（数据校验、建议段落数字核对、构建、`scripts/seo-audit.mjs`、站内搜索测试、全站链接检查）、`npx astro check`、`scripts/mobile-test.mjs`。结果都是本次实际运行得到的。

| 项目 | 结果 | 说明 |
|---|---|---|
| sitemap.xml | ✅ 79 个网址 | `/sitemap.xml` 直接列出全部可收录页面，与 `sitemap-index.xml` 一致，无重复；lastmod 为真实修改日期（本次 51 个页面为 2026-12-02，其余不变） |
| robots.txt | ✅ | 只写 `Sitemap: https://vpntizi.blog/sitemap.xml`，不屏蔽正文页面 |
| BingSiteAuth.xml | ⚠ 仓库中没有 | 站点在 Bing 后台已验证，验证方式未记录（`SITE.bingVerification` 为空）；不新建、不删除，需要时问站长 |
| IndexNow | ✅ | 密钥文件 `public/b91174d779d0bec000c8abe0d1874301.txt`（内容＝密钥）；脚本提交到 `https://www.bing.com/indexnow`；上线后只提交真正变化的网址，不高频重复提交 |
| Canonical | ✅ | seo-audit 逐页检查：每页都有、指向自己；noindex 页（/404/、/search/）除外 |
| Open Graph | ✅ | 80 个页面都有 og:title、og:image（默认图 `og-default.png`） |
| Title / Description | ✅ 0 错误 0 提醒 | 全站 title、description 唯一；description 120–160 字（首页 121 字，梯子实测页 127 字） |
| H1 / H2 / H3 | ✅ | seo-audit 检查每页恰好 1 个 H1；首页、排行榜、机场推荐、梯子实测页的 H1 已按 2027 版更新 |
| BreadcrumbList | ✅ | 除首页外的页面都有面包屑与 BreadcrumbList 结构化数据 |
| Article Schema | ✅ | 27 篇文章都输出 BlogPosting（Article 的子类型），含作者、发布与修改日期 |
| WebSite Schema | ✅ | 首页输出 WebSite（含站内搜索 SearchAction）与 Organization |
| 图片 ALT | ✅ | 全站 `<img>` 都有 alt；实测图 alt 写明品牌、日期、地点与节点数 |
| HTTP 状态 | ✅ | 站内链接 10528 处（含锚点 868 处）全部可打开；站外链接 1287 处（推广链接 631 处）检查通过 |
| 重复页面 | ✅ | title、description 无重复；关键词映射 91 条，一词一页（见 KEYWORD-MAPPING-2027.md） |
| 无效内部链接 | ✅ | 0 个死链、0 个失效锚点 |
| 中文字体 | ✅ | 中文用系统字体，拉丁字母用 Nunito（本地打包，不请求外部字体服务） |
| 移动端 | ✅ 全部通过 | `scripts/mobile-test.mjs`：11 种屏幕（320–1440px）逐页检查横向溢出、点击尺寸、最小字号与触屏交互 |
| 页面加载 | ✅ | 静态 HTML（Astro 构建），无阻塞渲染的大脚本；实测图为 WebP（81 KB，懒加载） |
| 正文可读取 | ✅ | 正文与 FAQ 直接写在 HTML 里，不靠脚本加载；除“深入阅读”外不使用折叠（seo-audit 检查） |
| 导航 | ✅ | 9 个核心栏目 + “更多栏目”，全部指向有效页面；≥1240px 一行显示，以下用菜单按钮 |

## 移动端检查结果
- 2026-12-02 最终构建：**全部通过**。11 种屏幕（安卓 360 到桌面 1440）× 80 个页面逐页检查无横向溢出、点击尺寸与字号达标；触屏交互 357 项（菜单与 13 个导航链接、搜索、推广按钮等）通过。
- 模拟 4G（150ms 延迟、4Mbps、CPU 降速 4 倍）：首页 FCP 980ms、加载完成 1175ms（140KB）；灵动云资料页 FCP 632ms；机场推荐页 FCP 616ms。
- 测试脚本 `scripts/mobile-test.mjs` 的导航清单已同步为新导航（9 个核心栏目 + 更多栏目 4 个）。

## 需要站长处理 / 后续
- Bing 后台：上线后看 IndexNow 页的提交记录、网站地图状态（应显示 79 个网址）、Top Recommendations 是否还有“描述过短”。
- 外部高质量链接仍是 Bing 提示的短板；站长目前决定暂不接外链。
