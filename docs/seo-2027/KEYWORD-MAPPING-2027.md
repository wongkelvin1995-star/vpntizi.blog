# 100 个关键词与 URL 映射（KEYWORD-MAPPING-2027）

> 更新：2026-12-02。规则：**一个关键词只交给一个主页面**；近义词并入同一页，不为近义词另建内容相近的页面。
> 状态说明：**已承接**＝目标页 title 或 H1 已含该词（登记在 `src/data/keywords.ts`，`npm run check:seo` 会检查）；**正文承接**＝在目标页正文、小标题或 FAQ 里自然出现；**待升级**＝已有页面，按 CONTENT-PLAN 分批改写；**计划新建**＝目前没有合适页面，按 CONTENT-PLAN 新建；**暂缓**＝需求小或风险高，暂不单独做页面。
> 和 V3.0 第 12 节的一处调整：V3.0 指定首页标题为“梯子推荐2027｜…”，所以“梯子推荐 / 2027梯子推荐”由首页承接；`/tizi-tuijian/` 改为承接“梯子怎么选 / 梯子怎么买 / 新手梯子推荐”，避免两页抢同一个词。

## SSS 级（20）
| 关键词 | 搜索意图 | 承接页面 | 状态 |
|---|---|---|---|
| 梯子 | 大词：了解、找梯子 | `/` | 已承接 |
| 梯子推荐 | 找推荐名单 | `/` | 已承接 |
| VPN梯子 | 同“梯子” | `/` | 已承接 |
| VPN梯子推荐 | 找推荐名单 | `/` | 已承接 |
| 梯子2027 | 年度时效 | `/` | 已承接 |
| 2027梯子推荐 | 年度推荐 | `/` | 已承接 |
| 梯子推荐2027 | 年度推荐 | `/` | 已承接 |
| 好用的梯子 | 评价类泛需求 | `/` | 已承接 |
| 梯子排行榜 | 看完整名单 | `/jichang-paihangbang/` | 已承接 |
| 梯子哪个好 | 问句：怎么判断哪个好 | `/nage-tizi-haoyong/` | 已承接（同义问句“哪个梯子好用”） |
| 梯子软件 | 客户端 | `/jiaocheng/` | 已承接 |
| 科学上网梯子 | 工具类型 | `/kexue-shangwang-gongju/` | 已承接（“科学上网工具”） |
| 魔法梯子 | 俗称 | `/kexue-shangwang-gongju/` | 正文承接 |
| 翻墙梯子 | 俗称 | `/kexue-shangwang-gongju/` | 正文承接 |
| 网络梯子 | 俗称 | `/` | 正文承接 |
| 梯子VPN | 同“VPN梯子” | `/` | 已承接 |
| 梯子网站 | 找梯子导航站 | `/` | 正文承接 |
| 梯子下载 | 下载客户端 | `/jiaocheng/` | 正文承接 |
| 稳定梯子 | 少掉线 | `/wending-jichang-tuijian/` | 待升级（第 1 批） |
| 便宜梯子 | 低预算 | `/pianyi-jichang-tuijian/` | 待升级（第 1 批） |

## SS 级（20）
| 关键词 | 搜索意图 | 承接页面 | 状态 |
|---|---|---|---|
| 稳定梯子推荐 | 少掉线 | `/wending-jichang-tuijian/` | 待升级（第 1 批） |
| 便宜梯子推荐 | 低预算 | `/pianyi-jichang-tuijian/` | 待升级（第 1 批） |
| 高速梯子推荐 | 速度、4K | `/gaosu-jichang-tuijian/` | 待升级（第 1 批） |
| 付费梯子推荐 | 买付费服务 | `/tizi-tuijian/` | 待升级（第 2 批，并入购买指南） |
| 免费梯子推荐 | 免费能不能用 | `/mianfei-vpn/` | 已承接（“免费梯子”） |
| 性价比梯子推荐 | 按每GB比较 | `/pianyi-jichang-tuijian/` | 待升级（第 1 批） |
| 梯子购买 | 怎么买 | `/tizi-tuijian/` | 待升级（第 2 批） |
| 梯子订阅 | 订阅是什么、怎么导入 | `/dingyue-daoru-wenti/` | 待升级（第 2 批） |
| 梯子价格 | 多少钱 | 计划新建：梯子多少钱一个月 | 计划新建（新增第 1 批） |
| 梯子套餐 | 套餐对比 | 计划新建：梯子多少钱一个月 | 计划新建（新增第 1 批） |
| 梯子优惠码 | 找优惠码 | `/jichang-paihangbang/` | 正文承接（表格列出 34 家优惠码） |
| 梯子官网 | 找官网入口 | `/jichang-paihangbang/` | 正文承接 |
| 梯子服务商 | 找服务商名单 | `/jichang-paihangbang/` | 正文承接 |
| 梯子月付 | 月付怎么选 | 计划新建：月付和年付哪个划算 | 计划新建（新增第 1 批） |
| 梯子年付 | 年付是否划算 | 计划新建：月付和年付哪个划算 | 计划新建（新增第 1 批） |
| 长期稳定梯子 | 长期用 | `/wending-jichang-tuijian/` | 待升级（第 1 批） |
| 高端梯子 | 专线、独享 | `/zhuanxian-jichang-tuijian/` | 正文承接 |
| 专线梯子 | IEPL / IPLC | `/zhuanxian-jichang-tuijian/` | 待升级（第 2 批） |
| 低价梯子 | 低预算 | `/pianyi-jichang-tuijian/` | 待升级（第 1 批） |
| 不限时梯子 | 不限时流量包 | `/anliang-jifei-jichang/` | 正文承接 |

## S 级（20）
| 关键词 | 搜索意图 | 承接页面 | 状态 |
|---|---|---|---|
| 手机梯子 | 手机用 | `/jiaocheng/` | 正文承接 |
| 电脑梯子 | 电脑用 | 计划新建：电脑梯子推荐（Windows / Mac / Linux 合一） | 计划新建（新增第 1 批） |
| 苹果梯子 | iOS | `/shadowrocket-jichang-tuijian/` | 待升级（第 2 批） |
| 安卓梯子 | Android | 计划新建：安卓手机梯子推荐 | 计划新建（新增第 1 批） |
| iPhone梯子 | iOS 怎么用 | `/shadowrocket-jiaocheng/` | 已承接 |
| iOS梯子 | iOS | `/shadowrocket-jichang-tuijian/` | 待升级（第 2 批） |
| Windows梯子 | Windows | 计划新建：电脑梯子推荐 | 计划新建（新增第 1 批） |
| Mac梯子 | macOS | 计划新建：电脑梯子推荐 | 计划新建（新增第 1 批） |
| Linux梯子 | Linux | 计划新建：电脑梯子推荐 | 计划新建（正文一节） |
| Clash梯子 | Clash 订阅 | `/clash-jichang-tuijian/` | 待升级（第 1 批） |
| Clash梯子推荐 | 同上 | `/clash-jichang-tuijian/` | 待升级（第 1 批） |
| 小火箭梯子 | Shadowrocket | `/shadowrocket-jichang-tuijian/` | 待升级（第 2 批） |
| Shadowrocket梯子 | 同上 | `/shadowrocket-jichang-tuijian/` | 待升级（第 2 批） |
| V2Ray梯子 | v2rayN / v2rayNG | `/v2rayn-jichang-tuijian/` | 待升级（第 2 批） |
| Sing-box梯子 | sing-box | `/sing-box-jiaocheng/` | 正文承接 |
| 路由器梯子 | 路由器翻墙 | —— | 暂缓（配置复杂、风险高，先在 `/jiaocheng/` 正文提示） |
| 平板梯子 | iPad / 安卓平板 | `/jiaocheng/` | 正文承接 |
| 苹果手机梯子推荐 | iOS 推荐 | `/shadowrocket-jichang-tuijian/` | 待升级（第 2 批） |
| 安卓手机梯子推荐 | Android 推荐 | 计划新建：安卓手机梯子推荐 | 计划新建（新增第 1 批） |
| 电脑梯子推荐 | 电脑推荐 | 计划新建：电脑梯子推荐 | 计划新建（新增第 1 批） |

## A+ 级（20）
| 关键词 | 搜索意图 | 承接页面 | 状态 |
|---|---|---|---|
| ChatGPT梯子 | 用 AI | `/chatgpt-jichang-tuijian/` | 正文承接 |
| YouTube梯子 | 看视频 | `/liumeiti-jiesuo-jichang/` | 正文承接 |
| Netflix梯子 | 流媒体解锁 | `/liumeiti-jiesuo-jichang/` | 已承接（“Netflix 机场推荐”） |
| TikTok梯子 | TikTok | `/liumeiti-jiesuo-jichang/` | 正文承接 |
| 游戏梯子 | 低延迟 | `/jichang-yanchi-wendingxing/` | 正文承接 |
| 低延迟梯子 | 延迟 | `/jichang-yanchi-wendingxing/` | 待升级（第 2 批） |
| 大流量梯子 | 流量大 | `/jichang-liuliang-guji/` | 待升级（第 2 批） |
| 高速稳定梯子 | 速度 + 稳定 | `/gaosu-jichang-tuijian/` | 待升级（第 1 批） |
| 便宜稳定梯子 | 低价 + 稳定 | `/pianyi-jichang-tuijian/` | 已承接（“便宜稳定机场”） |
| 长期使用的梯子 | 长期 | `/wending-jichang-tuijian/` | 待升级（第 1 批） |
| 学生梯子推荐 | 学生预算 | 计划新建：学生梯子套餐选择 | 计划新建（新增第 1 批） |
| 新手梯子推荐 | 新手 | `/tizi-tuijian/` | 已承接（“新手买梯子”） |
| 办公梯子 | 远程办公 | `/wending-jichang-tuijian/` | 正文承接 |
| 海外网络梯子 | 访问海外 | `/` | 正文承接 |
| 4K视频梯子 | 4K | `/gaosu-jichang-tuijian/` | 正文承接（标题含“4K”） |
| 流媒体梯子 | 流媒体 | `/liumeiti-jiesuo-jichang/` | 已承接（“流媒体解锁机场”） |
| 多设备梯子 | 多设备 | `/jiaocheng/` | 正文承接 |
| 不限速梯子 | 不限速 | `/gaosu-jichang-tuijian/` | 正文承接 |
| IEPL专线梯子 | IEPL | `/zhuanxian-jichang-tuijian/` | 已承接（“IEPL 机场推荐”） |
| IPLC专线梯子 | IPLC | `/zhuanxian-jichang-tuijian/` | 已承接（“IPLC 机场推荐”） |

## A 级（20）
| 关键词 | 搜索意图 | 承接页面 | 状态 |
|---|---|---|---|
| 梯子是什么 | 入门定义 | 计划新建：梯子是什么 | 计划新建（新增第 1 批） |
| 梯子怎么用 | 使用教程 | `/jiaocheng/` | 正文承接 |
| 梯子怎么选 | 选购 | `/tizi-tuijian/` | 已承接 |
| 梯子怎么买 | 购买步骤 | `/tizi-tuijian/` | 待升级（第 2 批） |
| 梯子多少钱 | 价格 | 计划新建：梯子多少钱一个月 | 计划新建（新增第 1 批） |
| 梯子安全吗 | 安全与法律 | `/yinsi-anquan-falv/` | 已承接（“用梯子安全吗”） |
| 梯子怎么测速 | 测速方法 | `/tizi-shice/` | 已承接（“梯子测速”） |
| 梯子连接不上 | 故障 | 计划新建：梯子连不上、速度慢怎么办 | 计划新建（新增第 2 批） |
| 梯子速度慢 | 故障 | 计划新建：梯子连不上、速度慢怎么办 | 计划新建（新增第 2 批） |
| 梯子节点推荐 | 节点怎么选 | `/jichang-yanchi-wendingxing/` | 已承接（“机场节点怎么选”） |
| 梯子订阅链接 | 订阅 | `/dingyue-daoru-wenti/` | 待升级（第 2 批） |
| 梯子和VPN的区别 | 概念 | `/vpn-jichang-qubie/` | 待升级（第 2 批） |
| 梯子和机场的区别 | 概念 | `/vpn-jichang-qubie/` | 待升级（第 2 批） |
| 免费的梯子安全吗 | 免费风险 | `/mianfei-vpn/` | 正文承接 |
| 付费梯子哪个好 | 评价 | `/nage-tizi-haoyong/` | 正文承接 |
| 什么梯子比较稳定 | 稳定 | `/wending-jichang-tuijian/` | 待升级（第 1 批） |
| 什么梯子比较便宜 | 便宜 | `/pianyi-jichang-tuijian/` | 待升级（第 1 批） |
| 一个月10元的梯子 | 低价具体 | `/pianyi-jichang-tuijian/` | 正文承接（年付小包折合约 ¥6.58–¥8.25/月） |
| 2027最好用的梯子 | 评价 | `/nage-tizi-haoyong/` | 正文承接（“没有绝对最好”） |
| 2027稳定梯子推荐 | 年度稳定 | `/wending-jichang-tuijian/` | 待升级（第 1 批） |

## 维护
- 新建或升级页面后，把 title / H1 真正含有的词登记到 `src/data/keywords.ts`，再跑 `npm test`。
- 不在页面底部堆关键词，不设隐藏关键词；同一锚文本不要在全站大量重复。
