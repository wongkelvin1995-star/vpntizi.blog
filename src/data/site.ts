export const SITE = {
  name: 'VPN梯子指南',
  shortName: 'VPN梯子指南',
  url: 'https://vpntizi.blog',
  domain: 'vpntizi.blog',
  locale: 'zh-CN',
  description:
    'VPN梯子指南是面向中文新手的机场与 VPN 梯子知识站：34 家机场套餐价格与线路资料、Clash / Shadowrocket / v2rayN 教程、流量与每GB价格计算工具，资料注明整理或核实日期。',
  telegram: 'https://t.me/+cKCtour4mqM1NTA9',
  /** 公开联系邮箱（关于本站、隐私说明、页脚） */
  email: 'wongkelvin1995@gmail.com',
  /** 顶部 GitHub 图标的链接。留空时图标显示为“即将开放”，不可点击 */
  github: 'https://github.com/wongkelvin1995-star/vpntizi.blog',
  /** 顶部 GitHub 图标点击后打开的页面（GitHub 上的新手专题文章）；结构化数据 sameAs 仍用上面的仓库地址 */
  githubIcon: 'https://github.com/wongkelvin1995-star/vpntizi.blog/issues/1',
  /** 推荐展示的诚实说明，所有推荐位共用 */
  disclosure:
    '本站推荐顺序为编辑重点推荐展示顺序，含推广合作（AFF）链接，不是经过独立测速验证的性能排行榜。价格、节点和解锁情况以官网实时信息为准；每家资料都注明整理或核实日期，说法不一致处会写明。',
  /** 推广按钮统一属性 */
  affRel: 'sponsored nofollow noopener',
  /** Bing Webmaster Tools 的 msvalidate.01 验证码（只填 content 值）。留空则不输出。 */
  bingVerification: '',
  /** Google Search Console 验证码（可选） */
  googleVerification: '',
};

/** 主导航（2026-12-02 按 V3.0 调整为 9 个核心栏目） */
export const NAV = [
  { href: '/', label: '首页' },
  { href: '/tizi-tuijian/', label: '梯子推荐' },
  { href: '/jichang-paihangbang/', label: '梯子排行' },
  { href: '/wending-jichang-tuijian/', label: '稳定梯子' },
  { href: '/pianyi-jichang-tuijian/', label: '便宜梯子' },
  { href: '/#ch-plans', label: '套餐价格' },
  { href: '/tools/kehuduan-xuanze/', label: '客户端' },
  { href: '/tizi-shice/', label: '梯子实测' },
  { href: '/jiaocheng/', label: '使用教程' },
];

/** 二级导航：原有栏目，收在“更多栏目”里，页脚也会列出 */
/** 本站最近一次更新（上线）日期：首页、梯子排行、机场推荐、梯子实测页显示的“页面更新”都取这里；上线当天如不是这一天，改这一行 */
export const SITE_UPDATED = '2026-12-02';
/** 2026-12-02 → 2026年12月2日 */
export const fmtCN = (d: string) => d.replace(/^(\d{4})-0?(\d{1,2})-0?(\d{1,2})$/, '$1年$2月$3日');

export const NAV_MORE = [
  { href: '/jichang-tuijian/', label: '机场推荐' },
  { href: '/zhishi/', label: '新手知识' },
  { href: '/wenzhang/', label: '全部文章' },
  { href: '/tools/', label: '实用工具' },
];

export const FOOTER_LINKS = [
  { href: '/guanyu/', label: '关于本站' },
  { href: '/tuiguang-pilu/', label: '推广披露与推荐方法' },
  { href: '/mianze-shengming/', label: '免责声明' },
  { href: '/yinsi-shuoming/', label: '隐私说明' },
  { href: '/tools/ziliao-hezhe/', label: '资料核验与更新记录' },
  { href: '/wangzhan-ditu/', label: '网站地图' },
];
