# 全员 QA 签收记录

> 对照 [开发计划](../model_hub_宣传站计划_349bd9e6.plan.md) · 2026-06-09 联调测试

## PM / 内容运营

| 项 | 结果 | 备注 |
| :--- | :---: | :--- |
| Readme 4.1 七项内容清单 | ✅ | mock 数据 + api-docs.md 已交付 |
| 7 页关键文案与 CTA | ✅ | 注册 Key → `docs#quickstart`；企业咨询 → `enterprise#contact` |
| 合规免责表述 | ✅ | 页脚 + 企业页 SLA 免责 |
| `[data-track]` 埋点 | ✅ | 控制台 `[track]` 可观测 |

## UI/UX 设计师

| 项 | 结果 | 备注 |
| :--- | :---: | :--- |
| 设计系统 token 落地 | ✅ | styles.css / docs-theme.css |
| 7 页组件样式 | ✅ | 时间轴 / 对比表 / 雷达图 / 文档独立主题 |
| skip-link + focus-visible | ✅ | 全局 |
| 移动端折叠（筛选 / 文档侧栏 / 导航） | ✅ | 模型市场筛选面板已补 `filter-panel-mobile` |

## 前端工程师 A（市场 + 详情）

| 项 | 结果 | 备注 |
| :--- | :---: | :--- |
| 推荐区 8 模型 + 全标签 | ✅ | |
| 多维筛选 OR/AND + URL 同步 | ✅ | `?cap=编程&model=claude` 验证通过 |
| 竞技场跳转卡片高亮 | ✅ | |
| 版本切换 / 时间轴 / 雷达表 | ✅ | |
| 渠道对比 2-3 勾选 + 横向摘要 | ✅ | 智能路由默认勾选 |
| API 矩阵 per-model + 复制 | ✅ | GPT 页 `gpt-5` 代码 |

## 前端工程师 B（首页 + 竞技场 + 解决方案）

| 项 | 结果 | 备注 |
| :--- | :---: | :--- |
| Hero / 数据看板 / 优势 / 场景 / 热门模型 | ✅ | 热门模型 → Model Hub |
| 竞技场 4 类 + 视图切换 + 盲测 | ✅ | |
| 解决方案 6 类 + hash 深链 | ✅ | |
| Schema 注入 | ✅ | WebSite / Arena / Solutions |

## 前端/平台工程师 C（基础设施 + 文档 + 企业页）

| 项 | 结果 | 备注 |
| :--- | :---: | :--- |
| 共享 nav/footer / PLATFORM 常量 | ✅ | 状态页链接统一 |
| 动态计数器 | ✅ | 修复 PageInit 后未触发问题 |
| API 文档 6 章 + 搜索 + 双语 + Postman | ✅ | |
| 企业页 5 项数据 + 表单 + Schema | ✅ | |
| Web Vitals LCP/FCP/CLS | ✅ | dataLayer 上报 |

## 本次修复项

1. **计数器不动画**：`components.js` 在 `PageInit` 后统一 `rescan-reveal`，`animateCounter` 防重复。
2. **注册 CTA 深链**：全站「免费注册获取 Key」→ `docs.html#quickstart`。
3. **详情页导航态**：`data-page="detail"`，导航仍高亮「模型市场」。
4. **移动端筛选动画**：`model-hub` 筛选面板补 `filter-panel-mobile`。
5. **SDK 按钮**：详情页 SDK Tab 补 `type="button"`。
