# 工程师 B 验收清单（首页 + 竞技场 + 解决方案）

> 对照 [Readme.md](../Readme.md) 3.1 / 3.3 / 3.4 节与 [开发计划](../model_hub_宣传站计划_349bd9e6.plan.md) · 前端 B 收口用

## 负责文件

| 页面/模块 | 路径 |
| :--- | :--- |
| 首页 | `index.html` |
| 首页逻辑 | `assets/js/home.js` |
| 模型竞技场 | `pages/arena.html` |
| 竞技场图表 | `assets/js/charts.js` |
| 解决方案 | `pages/solutions.html` |
| 解决方案逻辑 | `assets/js/solutions.js` |
| Mock 数据 | `data/mock-data.js`（STATS / ADVANTAGES / HOT_SCENARIOS / BENCHMARKS / SOLUTIONS） |

## 首页（Readme 3.1 / 2.1）

| 项 | 要求 | 状态 |
| :--- | :--- | :---: |
| Hero 主标题 | 企业级 AI 模型统一接入与智能路由平台 | ✅ |
| Hero 副标题 | 全球主流大模型 · 金融级合规 · 99.95% SLA · 智能成本优化 | ✅ |
| 双 CTA | 进入模型市场 / 查看 API 文档 | ✅ |
| 核心数据看板 | 累计 Token / 服务企业 / API 调用 / 系统可用性（动态计数） | ✅ |
| 差异化优势四卡 | 跨境调度 / 合规资质 / 大厂授权 / 智能路由 | ✅ |
| 热门场景 | 6 类场景入口 → 解决方案锚点 | ✅ |
| 热门模型 Top 4-6 | 起步价 + 平均延迟 + SLA，引导至 Model Hub | ✅ |
| Schema.org | `injectWebSiteSchema` | ✅ |

## 模型竞技场（Readme 3.3）

| 项 | 要求 | 状态 |
| :--- | :--- | :---: |
| 4 类 Benchmark | 编程 / 中文 / 长文本 / 成本效率 | ✅ |
| 视图切换 | 绝对性能 ↔ 性价比 | ✅ |
| 动态图表 | Chart.js 横向柱状图 | ✅ |
| 排行榜列表 | 与图表同步排序 | ✅ |
| 立即调用 | 每项跳转 `model-hub.html?model=` | ✅ |
| 图表点击跳转 | 点击柱条跳转 Model Hub | ✅ |
| 盲测入口 | 匿名 A/B 投票交互 | ✅ |
| URL 状态同步 | `?cat=&view=cost` 可分享 | ✅ |
| aria-pressed | 分类 Tab / 视图切换 | ✅ |
| Schema.org | `injectArenaSchema` | ✅ |

## 解决方案（Readme 3.4）

| 项 | 要求 | 状态 |
| :--- | :--- | :---: |
| 左导航 + 右内容 | 桌面侧栏 / 移动横向滚动 | ✅ |
| 6 类方案 | 开发者 / 内容生产 / AI 视频 / 企业办公 / 金融 / 私有化 | ✅ |
| 行业 × 场景 | 导航显示行业，内容区展示细分场景 | ✅ |
| 核心模型推荐 | 可链接模型跳转详情页 | ✅ |
| 关键价值点 | 独立 highlights 列表 | ✅ |
| 脱敏案例 | 每类方案附客户引言 | ✅ |
| 锚点跳转 | 首页 `#id` 深链 + 导航同步 hash | ✅ |
| CTA | 查看推荐模型（带 model 参数）/ 咨询落地方案 | ✅ |
| Schema.org | `injectSolutionsSchema` | ✅ |

## 待生产阶段

- Benchmark 数据接真实内部测试报告 API
- 盲测投票持久化与用户身份去重
- 解决方案案例替换为授权可用素材
