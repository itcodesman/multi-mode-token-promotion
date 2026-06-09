# 工程师 C 验收清单（基础设施 + 文档 + 企业页）

> 对照 [Readme.md](../Readme.md) 2.1 / 3.5 / 3.6 / 4.2 / 4.3 节与 [开发计划](../model_hub_宣传站计划_349bd9e6.plan.md) · 前端/平台 C 收口用

## 负责文件

| 模块 | 路径 |
| :--- | :--- |
| 共享组件 / 导航 / 页脚 | `assets/js/components.js` |
| Tailwind 配置 | `assets/js/tailwind-config.js` |
| 全局样式 / 无障碍 | `assets/css/styles.css` |
| API 文档主题 | `assets/css/docs-theme.css` |
| Mock 数据契约 | `data/mock-data.js` |
| 平台常量 | `data/mock-data.js` → `PLATFORM` |
| API 文档 Markdown 源 | `data/api-docs.md` |
| API 文档页 | `pages/docs.html` + `assets/js/docs.js` |
| 企业服务 + 关于我们 | `pages/enterprise.html` + `assets/js/enterprise.js` |
| SEO 结构化数据 | `assets/js/seo.js` |
| 本地预览 | `package.json` → `npm run preview` |

## 全局基础设施（Readme 2.1 / 2.2 / 4.2）

| 项 | 要求 | 状态 |
| :--- | :--- | :---: |
| 三段式导航 | 产品 + 服务 + 信任 | ✅ |
| 页脚合规徽章 | COMPLIANCE 动态渲染 | ✅ |
| SLA 标识 | 页脚 + 导航状态点 | ✅ |
| 状态页链接 | `PLATFORM.statusPageUrl` 统一配置 | ✅ |
| skip-link | 跳到主内容 | ✅ |
| `:focus-visible` | 全局焦点环 | ✅ |
| `prefers-reduced-motion` | 动画降级 + 计数器直出 | ✅ |
| CTA 埋点 | `[data-track]` → `dataLayer` | ✅ |
| Web Vitals | LCP / FCP / CLS → `dataLayer` | ✅ |
| 移动端导航 | 折叠菜单 + Esc 关闭 | ✅ |
| Mock 数据层 | `window.MockData` file:// 兼容 | ✅ |

## 企业服务 & 关于我们（Readme 3.5）

| 项 | 要求 | 状态 |
| :--- | :--- | :---: |
| 5 项量化数据 | SLA / Token / 客户 / 调用 / 最高并发峰值 | ✅ |
| SLA 状态页链接 | 数据区 + 页脚可点击 | ✅ |
| 合规资质 | ISO / GDPR / PIPL 等 | ✅ |
| 大厂授权书脱敏 | 4 家厂商摘要 | ✅ |
| 客户 Logo 墙 | 金融 / 政企 / AI 创业等 | ✅ |
| 客户证言 | 3 条脱敏引言 | ✅ |
| 关于我们 | 公司介绍 + 数据可视化 | ✅ |
| 联系销售表单 | 校验 + aria-live + 埋点 | ✅ |
| 联系方式 | 销售邮箱 mailto | ✅ |
| Schema.org | `injectEnterpriseSchema` | ✅ |

## API 文档（Readme 3.6）

| 项 | 要求 | 状态 |
| :--- | :--- | :---: |
| 6 章节 | 快速开始 / 认证 / 请求响应 / 错误码 / 速率限制 / 计费 | ✅ |
| 独立视觉主题 | `docs-theme.css` 翠绿开发者风 | ✅ |
| 左导航 + 右内容 | 桌面侧栏 / 移动折叠 | ✅ |
| 全文搜索 | 章节过滤 + 无结果提示 | ✅ |
| 搜索快捷键 | Ctrl/Cmd + K | ✅ |
| 键盘导航 | ↑↓ / Home / End | ✅ |
| 语言切换 | 中 / EN + localStorage 记忆 | ✅ |
| 语法高亮 + 复制 | 代码块一键复制 | ✅ |
| Postman 按钮 | `PLATFORM.postmanCollectionUrl` | ✅ |
| 悬浮 CTA | 免费注册 Key + 联系技术支持 | ✅ |
| Schema.org | `injectDocsSchema` | ✅ |
| Markdown 源文件 | `data/api-docs.md` 交付 | ✅ |

## 待生产阶段

- Postman Collection 替换为正式 Run 地址
- 状态页对接真实 uptime 服务
- 咨询表单接入 CRM 后端
- API 文档从 `api-docs.md` 自动构建（当前 JS 与 MD 内容对齐，手动同步）
