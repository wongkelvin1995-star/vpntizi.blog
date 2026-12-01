# 原有 URL 保护报告（URL-PROTECTION）

> 更新：2026-12-02（V3.0 第一批）。规则：已收录的网址一律不改、不删；新增页面只用新网址；改标题、H1 不改网址。

## 结论
- 第一批上线前共 78 个可收录网址，**全部保留、网址未改**；新增 1 个：`/tizi-shice/`（梯子实测专区），现在 79 个。
- 不收录页面：`/404/`、`/search/`（带 noindex，不进 sitemap）。
- 原有跳转保留：`/jichang`、`/jichang/` → 301 → `/jichang-paihangbang/`（`public/_redirects`）。
- 必须保留的文件：`public/b91174d779d0bec000c8abe0d1874301.txt`（IndexNow 密钥文件，内容＝密钥）、`public/robots.txt`、`public/_headers`、`public/_redirects`、`public/favicon.*`、`public/og-default.png`、`public/images/shice/*`。
- `BingSiteAuth.xml`：仓库里**没有**这个文件；站点在 Bing 后台已验证（验证方式未记录，`SITE.bingVerification` 为空）。不要新建或删除验证相关文件，需要时先问站长。
- 第一批改了标题的页面（网址都没变）：`/`（梯子推荐2027｜好用、稳定、便宜的VPN梯子指南）、`/jichang-paihangbang/`（梯子排行榜2027…）、`/jichang-tuijian/`（机场推荐 2027…）。

## 全部可收录网址（来自 dist/sitemap.xml）
| 网址 | lastmod | 本次 |
|---|---|---|
| / | 2026-12-02 | 内容有变化 |
| /anliang-jifei-jichang/ | 2026-12-02 | 内容有变化 |
| /chatgpt-jichang-tuijian/ | 2026-12-02 | 内容有变化 |
| /clash-jichang-tuijian/ | 2026-12-02 | 内容有变化 |
| /clash-verge-jiaocheng/ | 2026-11-08 | 未变 |
| /clashparty-jiaocheng/ | 2026-11-08 | 未变 |
| /dingyue-daoru-wenti/ | 2026-11-08 | 未变 |
| /gaosu-jichang-tuijian/ | 2026-12-02 | 内容有变化 |
| /guanyu/ | 2026-11-08 | 未变 |
| /hiddify-karing-jiaocheng/ | 2026-11-08 | 未变 |
| /iepl-iplc-qubie/ | 2026-11-08 | 未变 |
| /jiaocheng/ | 2026-11-08 | 未变 |
| /jichang-liuliang-guji/ | 2026-11-08 | 未变 |
| /jichang-paihangbang/ | 2026-12-02 | 内容有变化 |
| /jichang-tuijian/ | 2026-12-02 | 内容有变化 |
| /jichang-yanchi-wendingxing/ | 2026-11-08 | 未变 |
| /jichang/breezenet/ | 2026-12-02 | 内容有变化 |
| /jichang/dalaoyun/ | 2026-12-02 | 内容有变化 |
| /jichang/edgenova/ | 2026-12-02 | 内容有变化 |
| /jichang/ermaoyun/ | 2026-12-02 | 内容有变化 |
| /jichang/feimaoyun/ | 2026-12-02 | 内容有变化 |
| /jichang/feiv/ | 2026-12-02 | 内容有变化 |
| /jichang/feiwei/ | 2026-12-02 | 内容有变化 |
| /jichang/flashleap/ | 2026-12-02 | 内容有变化 |
| /jichang/guangnianti/ | 2026-12-02 | 内容有变化 |
| /jichang/guangsuyun/ | 2026-12-02 | 内容有变化 |
| /jichang/huanqiuyun/ | 2026-11-08 | 未变 |
| /jichang/jilianyun/ | 2026-12-02 | 内容有变化 |
| /jichang/kexinyun/ | 2026-12-02 | 内容有变化 |
| /jichang/kuaili/ | 2026-12-02 | 内容有变化 |
| /jichang/kuajie/ | 2026-12-02 | 内容有变化 |
| /jichang/lingdongyun/ | 2026-12-02 | 内容有变化 |
| /jichang/lingmao/ | 2026-12-02 | 内容有变化 |
| /jichang/liulianyun/ | 2026-12-02 | 内容有变化 |
| /jichang/muguang-jiasu/ | 2026-12-02 | 内容有变化 |
| /jichang/quanqiuyun/ | 2026-12-02 | 内容有变化 |
| /jichang/shandianyun/ | 2026-12-02 | 内容有变化 |
| /jichang/shenxingyun/ | 2026-11-08 | 未变 |
| /jichang/sogoyun/ | 2026-12-02 | 内容有变化 |
| /jichang/sujie/ | 2026-12-02 | 内容有变化 |
| /jichang/tiziyun/ | 2026-12-02 | 内容有变化 |
| /jichang/u1s1/ | 2026-12-02 | 内容有变化 |
| /jichang/wavenet/ | 2026-12-02 | 内容有变化 |
| /jichang/weituyun/ | 2026-12-02 | 内容有变化 |
| /jichang/wuyou/ | 2026-12-02 | 内容有变化 |
| /jichang/xingdaomeng/ | 2026-12-02 | 内容有变化 |
| /jichang/yifanyun/ | 2026-12-02 | 内容有变化 |
| /jichang/yinxingren/ | 2026-12-02 | 内容有变化 |
| /jichang/yunjieyun/ | 2026-12-02 | 内容有变化 |
| /jichang/yuzhouyun/ | 2026-12-02 | 内容有变化 |
| /kexue-shangwang-gongju/ | 2026-11-08 | 未变 |
| /liumeiti-jiesuo-jichang/ | 2026-12-02 | 内容有变化 |
| /mianfei-vpn/ | 2026-11-08 | 未变 |
| /mianze-shengming/ | 2026-11-08 | 未变 |
| /nage-tizi-haoyong/ | 2026-12-02 | 内容有变化 |
| /pianyi-jichang-tuijian/ | 2026-12-02 | 内容有变化 |
| /shadowrocket-jiaocheng/ | 2026-11-08 | 未变 |
| /shadowrocket-jichang-tuijian/ | 2026-12-02 | 内容有变化 |
| /sing-box-jiaocheng/ | 2026-11-08 | 未变 |
| /tizi-shice/ | 2026-12-02 | 新增 |
| /tizi-tuijian/ | 2026-12-02 | 内容有变化 |
| /tools/ | 2026-11-08 | 未变 |
| /tools/guzhang-paicha/ | 2026-11-08 | 未变 |
| /tools/kehuduan-xuanze/ | 2026-11-08 | 未变 |
| /tools/liuliang-gusuan/ | 2026-11-08 | 未变 |
| /tools/meigb-jiage/ | 2026-11-08 | 未变 |
| /tools/ziliao-hezhe/ | 2026-12-02 | 内容有变化 |
| /tuiguang-pilu/ | 2026-11-08 | 未变 |
| /v2rayn-jichang-tuijian/ | 2026-12-02 | 内容有变化 |
| /v2rayn-v2rayng-jiaocheng/ | 2026-11-08 | 未变 |
| /vpn-jichang-qubie/ | 2026-11-08 | 未变 |
| /vpn-tuijian/ | 2026-11-08 | 未变 |
| /wangzhan-ditu/ | 2026-12-02 | 内容有变化 |
| /wending-jichang-tuijian/ | 2026-11-08 | 未变 |
| /wenzhang/ | 2026-12-02 | 内容有变化 |
| /yinsi-anquan-falv/ | 2026-11-08 | 未变 |
| /yinsi-shuoming/ | 2026-11-08 | 未变 |
| /zhishi/ | 2026-12-02 | 内容有变化 |
| /zhuanxian-jichang-tuijian/ | 2026-12-02 | 内容有变化 |
