# 内部链接与关键词权重分配（INTERNAL-LINKING）

> 更新：2026-12-02。全站链接检查（`npm test` 的 links 步骤）：站内链接 10528 处（含锚点 868 处），站外链接 1287 处（其中推广链接 631 处），全部可打开、锚点全部存在。

## 结构
- **首页 → 专题页 → 品牌资料页 / 文章**，专题页之间互相推荐，品牌资料页回链到相关专题。
- 主导航（2026-12-02 起）：首页｜梯子推荐｜梯子排行｜稳定梯子｜便宜梯子｜套餐价格｜客户端｜梯子实测｜使用教程；“更多栏目”：机场推荐、新手知识、全部文章、实用工具。页脚“常用入口”列出以上全部。
  - 梯子推荐 → `/tizi-tuijian/`；梯子排行 → `/jichang-paihangbang/`；稳定梯子 → `/wending-jichang-tuijian/`；便宜梯子 → `/pianyi-jichang-tuijian/`；套餐价格 → `/#ch-plans`（首页套餐比较；新建“梯子多少钱一个月”后改指向它）；客户端 → `/tools/kehuduan-xuanze/`；梯子实测 → `/tizi-shice/`；使用教程 → `/jiaocheng/`。
- 面包屑：除首页外的页面都有，并输出 BreadcrumbList 结构化数据。

## 第一批新增 / 调整的链接
- 首页首屏导语：梯子怎么选 → `/tizi-tuijian/`、稳定梯子推荐 → `/wending-jichang-tuijian/`、便宜梯子推荐 → `/pianyi-jichang-tuijian/`、梯子实测数据 → `/tizi-shice/`（四个锚文本各不相同）。
- 首页“为什么用户优选灵动云”的实测说明 → `/tizi-shice/`。
- 梯子实测专区 → 各实测品牌资料页（`#shice`）、`/jichang-yanchi-wendingxing/`、`/tools/guzhang-paicha/`、`/jichang-paihangbang/`、`/tuiguang-pilu/`。
- 品牌资料页的“本站实测”区块随 `src/data/shice.ts` 自动显示。

## 锚文本规则
- 自然使用“梯子推荐、VPN梯子、稳定梯子、便宜梯子、梯子实测”等词，但同一锚文本不在全站大量重复；优先用描述性短语（如“晚高峰不掉线怎么选”）。
- 不建立以操纵排名为目的的站群互链；不在页脚堆关键词链接。
- 推广链接统一 `rel="sponsored nofollow noopener"`，按钮旁或页面内有推广披露；站内链接不加 nofollow。

## 待做（随内容批次）
- 每篇升级 / 新建文章：至少链接 1 个上级专题页、2–4 个相关文章或工具、相关品牌资料页；在 KEYWORD-MAPPING 里确认锚文本指向的是该词的承接页。
- 新建“梯子多少钱一个月”后，导航“套餐价格”改指向它，并在价格类页面互相链接。
