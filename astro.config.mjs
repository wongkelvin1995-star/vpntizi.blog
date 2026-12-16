// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// 每个 URL 的真实 lastmod：文章取 frontmatter updated，其余取资料总表日期
const ART = Object.fromEntries(readdirSync('./src/content/articles').map((f) => [f.replace(/\.mdx?$/, ''), (readFileSync('./src/content/articles/' + f, 'utf8').match(/^updated:\s*(\S+)/m) || [])[1]]));
const DATA_DATE = '2026-10-22'; // 资料总表日期不再整体推高所有页面：只有内容真的变了的页面才写进 PAGE_DATES

const SITE = 'https://vpntizi.blog';
// 2026-12-02（V3.0 第一批）：首页、梯子实测、排行榜、推荐页与因品牌顺序调整而变化的页面；上线当天如不是这一天，改 V3_DATE
const V3_DATE = '2026-12-02';
// 2026-12-16（年份 2027）：34 个机场资料页标题 / H1、机场推荐页 FAQ、《翻墙VPN推荐2027》及引用其标题的页面；上线当天如不是这一天，改 Y27_DATE
const Y27_DATE = '2026-12-16';
const Y27_PAGES = new Set(['jichang-tuijian', 'mianfei-vpn', 'wangzhan-ditu', 'wenzhang', 'tizi-shice']);
const V3_PAGES = new Set(["jichang-paihangbang", "jichang-tuijian", "jichang/breezenet", "jichang/dalaoyun", "jichang/edgenova", "jichang/ermaoyun", "jichang/feimaoyun", "jichang/feiv", "jichang/feiwei", "jichang/flashleap", "jichang/guangnianti", "jichang/guangsuyun", "jichang/jilianyun", "jichang/kexinyun", "jichang/kuaili", "jichang/kuajie", "jichang/lingdongyun", "jichang/lingmao", "jichang/liulianyun", "jichang/muguang-jiasu", "jichang/quanqiuyun", "jichang/shandianyun", "jichang/sogoyun", "jichang/sujie", "jichang/tiziyun", "jichang/u1s1", "jichang/wavenet", "jichang/weituyun", "jichang/wuyou", "jichang/xingdaomeng", "jichang/yifanyun", "jichang/yinxingren", "jichang/yunjieyun", "jichang/yuzhouyun", "tizi-shice", "tools/ziliao-hezhe", "wangzhan-ditu", "wenzhang", "zhishi"]);
// 不随资料总表更新的独立页面：写明各自的修改日期
/** @type {Record<string, string>} */
const PAGE_DATES = {"yinsi-shuoming": "2026-10-31", "guanyu": "2026-10-31", "jichang-paihangbang": "2026-10-31", "jichang-tuijian": "2026-10-31", "jichang/breezenet": "2026-10-31", "jichang/dalaoyun": "2026-10-31", "jichang/edgenova": "2026-10-31", "jichang/ermaoyun": "2026-10-31", "jichang/feimaoyun": "2026-10-31", "jichang/feiv": "2026-10-31", "jichang/feiwei": "2026-10-31", "jichang/flashleap": "2026-10-31", "jichang/guangnianti": "2026-10-31", "jichang/guangsuyun": "2026-10-31", "jichang/huanqiuyun": "2026-10-31", "jichang/jilianyun": "2026-10-31", "jichang/kexinyun": "2026-10-31", "jichang/kuaili": "2026-10-31", "jichang/kuajie": "2026-10-31", "jichang/lingdongyun": "2026-10-31", "jichang/lingmao": "2026-10-31", "jichang/liulianyun": "2026-10-31", "jichang/muguang-jiasu": "2026-10-31", "jichang/quanqiuyun": "2026-10-31", "jichang/shandianyun": "2026-10-31", "jichang/shenxingyun": "2026-10-31", "jichang/sogoyun": "2026-10-31", "jichang/sujie": "2026-10-31", "jichang/tiziyun": "2026-10-31", "jichang/u1s1": "2026-10-31", "jichang/wavenet": "2026-10-31", "jichang/weituyun": "2026-10-31", "jichang/wuyou": "2026-10-31", "jichang/xingdaomeng": "2026-10-31", "jichang/yifanyun": "2026-10-31", "jichang/yinxingren": "2026-10-31", "jichang/yunjieyun": "2026-10-31", "jichang/yuzhouyun": "2026-10-31", "tools/meigb-jiage": "2026-10-31", "tools/ziliao-hezhe": "2026-10-31", "tuiguang-pilu": "2026-10-31", "wangzhan-ditu": "2026-10-31", "wenzhang": "2026-10-31", "zhishi": "2026-10-31"};
// 页面模板与站点文字最近一次修改的日期（资料页简介、推荐顺序等）；与资料总表日期取较新者
const TEMPLATE_DATE = '2026-10-23';
// 全站 meta description 重写的日期（Bing 提示描述过短）：所有页面的 HTML 都因此改变，lastmod 取各页自己的日期与此日期中较新者。上线当天改成实际上线日期。
const META_DATE = '2026-11-08';
// 34 个机场资料页新增“怎么选套餐：本站建议”的日期（只影响 /jichang/*）；上线当天改成实际上线日期
const NOTES_DATE = '2026-11-08';
/** @param {string} a @param {string} b */
const newer = (a, b) => (a > b ? a : b);

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  output: 'static',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/search/'),
      changefreq: 'weekly',
      serialize(item) {
        const slug = item.url.replace(SITE, '').replace(/^\/|\/$/g, '');
        const base0 = slug === '' ? V3_DATE : ART[slug] || PAGE_DATES[slug] || newer(DATA_DATE, TEMPLATE_DATE);
        const base = V3_PAGES.has(slug) ? newer(base0, V3_DATE) : base0;
        const base1 = slug === '' || slug.startsWith('jichang/') || Y27_PAGES.has(slug) ? newer(base, Y27_DATE) : base;
        const withNotes = slug.startsWith('jichang/') ? newer(base1, NOTES_DATE) : base1;
        item.lastmod = new Date(newer(withNotes, META_DATE)).toISOString();
        if (item.url === SITE + '/') item.priority = 1.0;
        else if (/\/(jichang-tuijian|jichang-paihangbang)\/$/.test(item.url)) item.priority = 0.9;
        else item.priority = 0.7;
        return item;
      },
    }),
  ],
});
