# 工程师 A 验收清单（模型市场 + 模型详情）

> 对照 [Readme.md](../Readme.md) 3.2 节与 [开发计划](../model_hub_宣传站计划_349bd9e6.plan.md) · 前端 A 收口用

## 负责文件

| 页面/模块 | 路径 |
| :--- | :--- |
| 模型市场 | `pages/model-hub.html` |
| 市场筛选逻辑 | `assets/js/filters.js` |
| 模型详情 | `pages/model-detail.html` |
| 详情交互 | `assets/js/detail.js` |
| Mock 数据 | `data/mock-data.js`（MODELS / CHANNELS / API_COMPAT / PRICING_TIERS） |

## 模型市场（Readme 3.2 A）

| 项 | 要求 | 状态 |
| :--- | :--- | :---: |
| 推荐区 8 模型 | DeepSeek / Claude / Qwen / GPT / Gemini / Grok / Llama / Mistral | ✅ |
| 推荐条全标签 | Hot / New / Enterprise 等标签完整展示 | ✅ |
| 能力筛选 | 推理 / 编程 / Agent / 长上下文 / 多模态 / Embedding / Rerank | ✅ |
| 同维度 OR | 能力组内多选为 OR，跨维度 AND | ✅ |
| 厂商筛选 | OpenAI / Anthropic / Google / xAI / Alibaba 等 | ✅ |
| 部署区域筛选 | 中国大陆 / 新加坡 / 香港 / 美国 | ✅ |
| 卡片部署区域 | 展示区域标签（关联合规与延迟） | ✅ |
| 价格策略筛选 | 最低成本 / 性价比 / 企业级 / 顶级性能 | ✅ |
| 卡片字段 | 模型名、厂商、能力标签、起步价、平均延迟、SLA 等级 | ✅ |
| 搜索 | 模型名 / 厂商 / 能力关键词 | ✅ |
| 筛选 URL 同步 | 可分享带筛选参数的链接 | ✅ |
| 竞技场跳转高亮 | `?model=` 参数卡片高亮并滚动 | ✅ |
| 移动端筛选折叠 | `filterToggle` + `aria-expanded` | ✅ |

## 模型详情（Readme 3.2 B）

| 项 | 要求 | 状态 |
| :--- | :--- | :---: |
| 版本选择器 | 多版本切换 | ✅ |
| 版本 ↔ 头部联动 | 切换版本更新标题 / 面包屑 | ✅ |
| 版本时间轴 | 发布时间、能力摘要、官方公告、平台上线时间 | ✅ |
| 雷达图 + 表格 | 六维评分，表格位于雷达图下方 | ✅ |
| 数据来源标注 | 内部 Benchmark / LMSYS 等 per-model | ✅ |
| 渠道对比表 | 官方 / 渠道 A / 渠道 B / 智能路由 | ✅ |
| 勾选 2-3 高亮 | 行高亮 + 满 3 提示 | ✅ |
| 横向对比摘要 | 勾选 ≥2 时展示对比卡片 | ✅ |
| 智能路由默认勾选 | 推荐渠道预选中 | ✅ |
| API 格式矩阵 | OpenAI / Anthropic / Custom | ✅ |
| SDK 代码 | Python / Node / Go / Java / Curl，按模型 `apiModel` | ✅ |
| 一键复制 | 复制按钮 + 埋点 | ✅ |
| 企业能力清单 | 6 项 Icon + 说明 | ✅ |
| Token 套餐 | 个人 / 团队 / 企业 / 金融版，联系销售 CTA | ✅ |
| SEO Schema | `injectModelSchema` 注入 | ✅ |

## 待生产阶段

- 替换 `mock-data.js` 为真实 API（Readme 4.2）
- 渠道价格 / SLA 实时更新
- 版本雷达分 per-version 差异化（当前为模型级）
