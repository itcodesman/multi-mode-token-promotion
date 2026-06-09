/**
 * Mock 数据层 —— 模拟后端动态返回的数据契约。
 * 说明：原型阶段用静态 JS 注入 window.MockData（兼容 file:// 直接打开）。
 * 后续接真实后端时，仅需把 loader 改为 fetch 对应 API，schema 保持不变。
 */
(function () {
  // 厂商字典
  const PROVIDERS = {
    anthropic: { name: "Anthropic", short: "ANT" },
    openai: { name: "OpenAI", short: "OAI" },
    google: { name: "Google", short: "GGL" },
    xai: { name: "xAI", short: "xAI" },
    alibaba: { name: "Alibaba", short: "ALI" },
    deepseek: { name: "DeepSeek", short: "DS" },
    meta: { name: "Meta", short: "META" },
    mistral: { name: "Mistral", short: "MST" },
  };

  // 模型列表（用于模型市场卡片 + 详情页）
  const MODELS = [
    {
      id: "claude",
      apiModel: "claude-4-opus",
      name: "Claude 4 Opus",
      provider: "anthropic",
      benchmarkSource: "内部 Benchmark",
      tags: ["Enterprise", "Hot"],
      capabilities: ["推理", "编程", "Agent", "长上下文"],
      regions: ["新加坡", "美国", "香港"],
      strategy: ["企业级", "顶级性能"],
      startPrice: 18.0,
      latency: 820,
      sla: "99.95%",
      slaLevel: "A+",
      blurb: "面向复杂推理与生产级 Agent 的旗舰模型，金融与代码场景表现稳定。",
      radar: { 代码: 96, 推理: 95, 中文: 88, Agent: 94, 速度: 78, 成本: 62 },
      context: "200K",
      versions: [
        { name: "Claude 4 Opus", released: "2025-05", note: "旗舰推理，Agent 能力大幅提升", platform: "2025-05-20", url: "#" },
        { name: "Claude 4 Sonnet", released: "2025-05", note: "性价比均衡，速度更快", platform: "2025-05-20", url: "#" },
        { name: "Claude 4.1 Sonnet", released: "2025-08", note: "长上下文与工具调用稳定性优化", platform: "2025-08-12", url: "#" },
        { name: "Claude Code", released: "2025-06", note: "面向代码库的专用编程模型", platform: "2025-06-30", url: "#" },
      ],
    },
    {
      id: "gpt",
      apiModel: "gpt-5",
      name: "GPT-5",
      provider: "openai",
      benchmarkSource: "内部 Benchmark",
      tags: ["Hot"],
      capabilities: ["推理", "编程", "多模态", "Agent"],
      regions: ["美国", "新加坡"],
      strategy: ["顶级性能", "企业级"],
      startPrice: 16.5,
      latency: 760,
      sla: "99.9%",
      slaLevel: "A+",
      blurb: "通用能力全面，多模态与函数调用生态成熟，开发者首选。",
      radar: { 代码: 93, 推理: 94, 中文: 86, Agent: 92, 速度: 82, 成本: 60 },
      context: "256K",
      versions: [
        { name: "GPT-5", released: "2025-08", note: "统一推理 + 多模态旗舰", platform: "2025-08-15", url: "#" },
        { name: "GPT-5 mini", released: "2025-08", note: "低成本高吞吐", platform: "2025-08-15", url: "#" },
        { name: "GPT-4.1", released: "2025-04", note: "长上下文与指令遵循增强", platform: "2025-04-20", url: "#" },
      ],
    },
    {
      id: "gemini",
      apiModel: "gemini-2.5-pro",
      name: "Gemini 2.5 Pro",
      provider: "google",
      benchmarkSource: "内部 Benchmark",
      tags: ["New"],
      capabilities: ["多模态", "长上下文", "推理"],
      regions: ["美国", "新加坡"],
      strategy: ["性价比", "顶级性能"],
      startPrice: 10.0,
      latency: 690,
      sla: "99.9%",
      slaLevel: "A",
      blurb: "超长上下文与原生多模态见长，适合文档/音视频理解。",
      radar: { 代码: 88, 推理: 90, 中文: 85, Agent: 86, 速度: 85, 成本: 72 },
      context: "1M",
      versions: [
        { name: "Gemini 2.5 Pro", released: "2025-06", note: "1M 上下文，多模态推理", platform: "2025-06-18", url: "#" },
        { name: "Gemini 2.5 Flash", released: "2025-06", note: "低延迟、低成本", platform: "2025-06-18", url: "#" },
      ],
    },
    {
      id: "grok",
      apiModel: "grok-4",
      name: "Grok 4",
      provider: "xai",
      benchmarkSource: "内部 Benchmark",
      tags: ["New"],
      capabilities: ["推理", "Agent", "多模态"],
      regions: ["美国"],
      strategy: ["顶级性能"],
      startPrice: 15.0,
      latency: 900,
      sla: "99.5%",
      slaLevel: "A",
      blurb: "实时信息与推理结合，适合资讯类与搜索增强场景。",
      radar: { 代码: 89, 推理: 91, 中文: 80, Agent: 88, 速度: 76, 成本: 58 },
      context: "256K",
      versions: [{ name: "Grok 4", released: "2025-07", note: "推理 + 实时检索", platform: "2025-07-25", url: "#" }],
    },
    {
      id: "qwen",
      apiModel: "qwen3-max",
      name: "Qwen3 Max",
      provider: "alibaba",
      benchmarkSource: "内部 Benchmark + LMSYS",
      tags: ["Hot"],
      capabilities: ["中文", "编程", "长上下文", "Embedding", "Rerank"],
      regions: ["中国大陆", "新加坡"],
      strategy: ["性价比", "最低成本"],
      startPrice: 4.0,
      latency: 540,
      sla: "99.9%",
      slaLevel: "A",
      blurb: "中文与批量并发场景的高性价比之选，内容生产首选。",
      radar: { 代码: 87, 推理: 86, 中文: 95, Agent: 82, 速度: 88, 成本: 90 },
      context: "256K",
      versions: [
        { name: "Qwen3 Max", released: "2025-09", note: "旗舰，中文与编程增强", platform: "2025-09-10", url: "#" },
        { name: "Qwen3 Plus", released: "2025-09", note: "均衡型", platform: "2025-09-10", url: "#" },
      ],
    },
    {
      id: "deepseek",
      apiModel: "deepseek-v3.2",
      name: "DeepSeek V3.2",
      provider: "deepseek",
      benchmarkSource: "内部 Benchmark",
      tags: ["Hot", "New"],
      capabilities: ["推理", "编程", "长上下文"],
      regions: ["中国大陆", "新加坡"],
      strategy: ["最低成本", "性价比"],
      startPrice: 2.0,
      latency: 600,
      sla: "99.9%",
      slaLevel: "A",
      blurb: "极致性价比的推理与编程模型，适合大规模成本敏感场景。",
      radar: { 代码: 92, 推理: 92, 中文: 90, Agent: 85, 速度: 84, 成本: 96 },
      context: "128K",
      versions: [
        { name: "DeepSeek V3.2", released: "2025-09", note: "推理与长文优化", platform: "2025-09-29", url: "#" },
        { name: "DeepSeek R1", released: "2025-01", note: "强推理链路", platform: "2025-01-20", url: "#" },
      ],
    },
    {
      id: "llama",
      apiModel: "llama-4-maverick",
      name: "Llama 4 Maverick",
      provider: "meta",
      benchmarkSource: "内部 Benchmark",
      tags: ["Enterprise"],
      capabilities: ["编程", "长上下文", "多模态"],
      regions: ["美国", "中国大陆"],
      strategy: ["性价比", "企业级"],
      startPrice: 3.5,
      latency: 650,
      sla: "99.5%",
      slaLevel: "A",
      blurb: "开源旗舰，支持私有化与微调，数据不出域。",
      radar: { 代码: 85, 推理: 84, 中文: 78, Agent: 80, 速度: 86, 成本: 88 },
      context: "1M",
      versions: [{ name: "Llama 4 Maverick", released: "2025-04", note: "MoE 开源旗舰", platform: "2025-04-10", url: "#" }],
    },
    {
      id: "mistral",
      apiModel: "mistral-large-3",
      name: "Mistral Large 3",
      provider: "mistral",
      benchmarkSource: "内部 Benchmark",
      tags: ["Enterprise"],
      capabilities: ["编程", "Agent", "推理"],
      regions: ["美国", "新加坡"],
      strategy: ["企业级", "性价比"],
      startPrice: 6.0,
      latency: 700,
      sla: "99.5%",
      slaLevel: "A",
      blurb: "欧洲合规友好，函数调用与工具链稳定。",
      radar: { 代码: 86, 推理: 85, 中文: 72, Agent: 87, 速度: 83, 成本: 80 },
      context: "256K",
      versions: [{ name: "Mistral Large 3", released: "2025-07", note: "Agent 与工具增强", platform: "2025-07-15", url: "#" }],
    },
  ];

  // 渠道对比（详情页）—— 按模型动态生成，claude/gpt 保留精细数据
  function buildChannels(model) {
    const p = model.startPrice;
    const ctx = model.context;
    return [
      { source: "官方直连", priceIn: +(p * 0.85).toFixed(1), priceOut: +(p * 4.2).toFixed(1), rpm: "4K", tpm: "400K", context: ctx, stability: 99, sla: model.sla, scene: "生产首选", recommended: false },
      { source: "渠道 A", priceIn: +(p * 0.7).toFixed(1), priceOut: +(p * 3.2).toFixed(1), rpm: "2K", tpm: "200K", context: ctx, stability: 95, sla: "99.5%", scene: "成本优化", recommended: false },
      { source: "渠道 B", priceIn: +(p * 0.75).toFixed(1), priceOut: +(p * 3.5).toFixed(1), rpm: "3K", tpm: "300K", context: ctx, stability: 96, sla: "99.5%", scene: "均衡", recommended: false },
      { source: "智能路由", priceIn: +(p * 0.65).toFixed(1), priceOut: +(p * 3).toFixed(1), rpm: "8K", tpm: "800K", context: ctx, stability: 99, sla: "99.95%", scene: "推荐", recommended: true },
    ];
  }

  const CHANNELS = Object.fromEntries(MODELS.map((m) => [m.id, buildChannels(m)]));
  // 精细覆盖（与运营定价表一致）
  CHANNELS.claude = [
    { source: "官方直连", priceIn: 15, priceOut: 75, rpm: "4K", tpm: "400K", context: "200K", stability: 99, sla: "99.9%", scene: "生产首选", recommended: false },
    { source: "渠道 A", priceIn: 12, priceOut: 60, rpm: "2K", tpm: "200K", context: "200K", stability: 95, sla: "99.5%", scene: "成本优化", recommended: false },
    { source: "渠道 B", priceIn: 13, priceOut: 65, rpm: "3K", tpm: "300K", context: "200K", stability: 96, sla: "99.5%", scene: "均衡", recommended: false },
    { source: "智能路由", priceIn: 11, priceOut: 58, rpm: "8K", tpm: "800K", context: "200K", stability: 99, sla: "99.95%", scene: "推荐", recommended: true },
  ];
  CHANNELS.gpt = [
      { source: "官方直连", priceIn: 10, priceOut: 30, rpm: "5K", tpm: "500K", context: "256K", stability: 99, sla: "99.9%", scene: "生产首选", recommended: false },
      { source: "渠道 A", priceIn: 8, priceOut: 24, rpm: "3K", tpm: "300K", context: "256K", stability: 95, sla: "99.5%", scene: "成本优化", recommended: false },
      { source: "渠道 B", priceIn: 8.5, priceOut: 26, rpm: "4K", tpm: "350K", context: "256K", stability: 96, sla: "99.5%", scene: "均衡", recommended: false },
      { source: "智能路由", priceIn: 7.5, priceOut: 22, rpm: "9K", tpm: "900K", context: "256K", stability: 99, sla: "99.95%", scene: "推荐", recommended: true },
    ];

  // Token 套餐（详情页）
  const PRICING_TIERS = [
    { tier: "个人版", price: "¥0 起", unit: "按量付费", features: ["全模型按量调用", "单 API Key", "社区支持", "基础用量统计"], cta: "立即注册", contact: false },
    { tier: "团队版", price: "¥999", unit: "/ 月起", features: ["子账号 RBAC", "用量与财务对账", "5x9 技术支持", "并发额度提升"], cta: "开始使用", contact: false, highlight: true },
    { tier: "企业版", price: "定制", unit: "联系销售", features: ["专属 SLA 承诺", "IP 白名单 / 审计日志", "7x24 专属支持", "智能路由优先级"], cta: "联系销售获取定制方案", contact: true },
    { tier: "金融版", price: "定制", unit: "联系销售", features: ["金融级合规与脱敏", "混合 / 私有化部署", "可追溯调用审计", "合规专属对接"], cta: "联系销售获取定制方案", contact: true },
  ];

  // API 兼容性矩阵（详情页）
  const API_COMPAT = {
    formats: [
      { name: "OpenAI Compatible", supported: true },
      { name: "Anthropic Native", supported: true },
      { name: "Custom", supported: true },
    ],
    sdks: [
      {
        lang: "Python",
        code: 'from openai import OpenAI\nclient = OpenAI(base_url="https://api.modelhub.com/v1", api_key="YOUR_KEY")\nresp = client.chat.completions.create(\n    model="claude-4-opus",\n    messages=[{"role": "user", "content": "Hello"}],\n)\nprint(resp.choices[0].message.content)',
      },
      {
        lang: "Node.js",
        code: 'import OpenAI from "openai";\nconst client = new OpenAI({ baseURL: "https://api.modelhub.com/v1", apiKey: process.env.MODELHUB_KEY });\nconst resp = await client.chat.completions.create({\n  model: "claude-4-opus",\n  messages: [{ role: "user", content: "Hello" }],\n});\nconsole.log(resp.choices[0].message.content);',
      },
      {
        lang: "Go",
        code: 'client := openai.NewClient(\n    option.WithBaseURL("https://api.modelhub.com/v1"),\n    option.WithAPIKey(os.Getenv("MODELHUB_KEY")),\n)\nresp, _ := client.Chat.Completions.New(ctx, openai.ChatCompletionNewParams{\n    Model: "claude-4-opus",\n})',
      },
      {
        lang: "Java",
        code: 'OpenAIClient client = OpenAIOkHttpClient.builder()\n    .baseUrl("https://api.modelhub.com/v1")\n    .apiKey(System.getenv("MODELHUB_KEY"))\n    .build();\nChatCompletion resp = client.chat().completions().create(\n    ChatCompletionCreateParams.builder()\n        .model("claude-4-opus")\n        .addMessage(ChatCompletionUserMessageParam.builder().content("Hello").build())\n        .build());\nSystem.out.println(resp.choices().get(0).message().content());',
      },
      {
        lang: "Curl",
        code: 'curl https://api.modelhub.com/v1/chat/completions \\\n  -H "Authorization: Bearer $MODELHUB_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{"model":"claude-4-opus","messages":[{"role":"user","content":"Hello"}]}\'',
      },
    ],
  };

  // 企业级能力清单（详情页）
  const ENTERPRISE_FEATURES = [
    { icon: "key", title: "API Key 管理", desc: "多 Key 分组、轮转与吊销" },
    { icon: "users", title: "子账号 RBAC", desc: "细粒度角色与权限控制" },
    { icon: "chart", title: "调用统计", desc: "实时用量、成本与延迟看板" },
    { icon: "wallet", title: "财务对账", desc: "按部门 / 项目出账单" },
    { icon: "shield", title: "审计日志", desc: "全量请求可追溯留存" },
    { icon: "lock", title: "IP 白名单", desc: "网络层访问控制" },
  ];

  // 竞技场 Benchmark 排行
  const BENCHMARKS = {
    编程: [
      { model: "Claude 4 Opus", id: "claude", score: 96, cost: 18 },
      { model: "DeepSeek V3.2", id: "deepseek", score: 92, cost: 2 },
      { model: "GPT-5", id: "gpt", score: 93, cost: 16.5 },
      { model: "Gemini 2.5 Pro", id: "gemini", score: 88, cost: 10 },
      { model: "Qwen3 Max", id: "qwen", score: 87, cost: 4 },
    ],
    中文: [
      { model: "Qwen3 Max", id: "qwen", score: 95, cost: 4 },
      { model: "DeepSeek V3.2", id: "deepseek", score: 90, cost: 2 },
      { model: "Claude 4 Opus", id: "claude", score: 88, cost: 18 },
      { model: "GPT-5", id: "gpt", score: 86, cost: 16.5 },
      { model: "Gemini 2.5 Pro", id: "gemini", score: 85, cost: 10 },
    ],
    长文本: [
      { model: "Gemini 2.5 Pro", id: "gemini", score: 94, cost: 10 },
      { model: "Llama 4 Maverick", id: "llama", score: 90, cost: 3.5 },
      { model: "Claude 4 Opus", id: "claude", score: 89, cost: 18 },
      { model: "GPT-5", id: "gpt", score: 88, cost: 16.5 },
      { model: "DeepSeek V3.2", id: "deepseek", score: 84, cost: 2 },
    ],
    成本效率: [
      { model: "DeepSeek V3.2", id: "deepseek", score: 96, cost: 2 },
      { model: "Qwen3 Max", id: "qwen", score: 90, cost: 4 },
      { model: "Llama 4 Maverick", id: "llama", score: 88, cost: 3.5 },
      { model: "Gemini 2.5 Pro", id: "gemini", score: 72, cost: 10 },
      { model: "Mistral Large 3", id: "mistral", score: 80, cost: 6 },
    ],
  };

  // 解决方案（行业 × 场景双维度）
  const SOLUTIONS = [
    {
      id: "dev",
      category: "开发者",
      industry: "技术团队",
      scenes: ["代码生成", "Agent", "MCP"],
      models: ["Claude", "GPT", "DeepSeek"],
      modelIds: ["claude", "gpt", "deepseek"],
      value: "低延迟、Function Calling 稳定",
      highlights: ["P99 延迟 < 1s", "Function Calling 稳定", "MCP / Agent 工具链就绪"],
      caseStudy: { client: "某 AI 创业公司", role: "技术合伙人", quote: "智能路由把我们的推理成本降低了 38%，稳定性还更好。", tag: "AI 创业" },
      icon: "code",
    },
    {
      id: "content",
      category: "内容生产",
      industry: "媒体营销",
      scenes: ["公众号", "SEO", "短剧", "小说"],
      models: ["Qwen", "GLM", "Llama"],
      modelIds: ["qwen", "llama"],
      value: "中文优、成本低、批量并发",
      highlights: ["中文生成质量领先", "批量并发成本低", "长文本稳定输出"],
      caseStudy: { client: "某出海 SaaS", role: "内容运营负责人", quote: "Qwen 批量生成让我们的 SEO 产能提升了 5 倍。", tag: "出海" },
      icon: "pen",
    },
    {
      id: "video",
      category: "AI 视频",
      industry: "创意制作",
      scenes: ["文生视频", "数字人", "配音"],
      models: ["Kling", "Vidu", "TTS"],
      modelIds: [],
      value: "多模态整合、API 易用",
      highlights: ["文生视频 + 数字人一站式", "TTS 多语种配音", "统一 API 接入"],
      caseStudy: { client: "某短剧工作室", role: "制作总监", quote: "多模态 API 整合后，单集制作周期从 3 天缩短到 1 天。", tag: "创意" },
      icon: "video",
    },
    {
      id: "office",
      category: "企业办公",
      industry: "企业服务",
      scenes: ["知识库", "客服", "会议纪要"],
      models: ["Embedding", "Rerank", "LLM"],
      modelIds: ["claude", "qwen"],
      value: "私有化、数据安全、审计",
      highlights: ["Embedding + Rerank 检索增强", "全量审计日志", "私有化部署可选"],
      caseStudy: { client: "某政企客户", role: "信息化主管", quote: "私有化部署让数据不出域，对接团队非常专业。", tag: "政企" },
      icon: "office",
    },
    {
      id: "finance",
      category: "金融机构",
      industry: "金融",
      scenes: ["投研", "风控", "合规审核"],
      models: ["Claude", "GPT", "本地模型"],
      modelIds: ["claude", "gpt"],
      value: "合规、可追溯、混合部署",
      highlights: ["混合云 + 本地模型", "全链路可追溯", "金融级 SLA 保障"],
      caseStudy: { client: "某头部券商", role: "AI 平台负责人", quote: "混合部署 + 可追溯审计，满足我们最严苛的合规要求。", tag: "金融" },
      icon: "bank",
    },
    {
      id: "private",
      category: "私有化",
      industry: "大型政企",
      scenes: ["专属集群", "混合云"],
      models: ["开源模型微调"],
      modelIds: ["llama", "deepseek"],
      value: "数据不出域、完全掌控",
      highlights: ["专属 GPU 集群", "开源模型微调", "数据不出域"],
      caseStudy: { client: "某省级政务云", role: "云平台负责人", quote: "专属集群部署后，敏感数据全程留在政务内网。", tag: "政企" },
      icon: "server",
    },
  ];

  // 模型市场推荐区（Readme 3.2 A 推荐区顺序）
  const RECOMMENDED_IDS = ["deepseek", "claude", "qwen", "gpt", "gemini", "grok", "llama", "mistral"];

  // 首页热门场景（Readme 2.1 首页 · 热门场景）
  const HOT_SCENARIOS = [
    { id: "dev", title: "开发者", desc: "代码生成 / Agent / MCP", icon: "code" },
    { id: "content", title: "内容生产", desc: "公众号 / SEO / 短剧", icon: "pen" },
    { id: "finance", title: "金融机构", desc: "投研 / 风控 / 合规审核", icon: "bank" },
    { id: "office", title: "企业办公", desc: "知识库 / 客服 / 纪要", icon: "office" },
    { id: "video", title: "AI 视频", desc: "文生视频 / 数字人", icon: "video" },
    { id: "private", title: "私有化", desc: "专属集群 / 混合云", icon: "server" },
  ];

  // 首页核心数据看板
  const STATS = [
    { label: "累计 Token 消耗", raw: 10, unit: "亿+", decimals: 0 },
    { label: "服务企业客户", value: 1000, unit: "+" },
    { label: "API 调用量", value: 5000, unit: "万+" },
    { label: "系统可用性", value: 99.95, unit: "%", decimals: 2 },
  ];

  // 企业服务页量化数据（Readme 3.5，含最高并发峰值）
  const ENTERPRISE_STATS = [
    { label: "SLA 可用性", raw: 99.95, unit: "%", decimals: 2 },
    { label: "累计 Token 消耗", raw: 10, unit: "亿+", decimals: 0 },
    { label: "企业客户", raw: 1000, unit: "+", decimals: 0 },
    { label: "API 调用量", raw: 5000, unit: "万+", decimals: 0 },
    { label: "最高并发峰值", raw: 12, unit: "万 QPS", decimals: 0 },
  ];

  // 差异化优势（Readme 3.1：跨境调度、合规资质、大厂授权、智能路由）
  const ADVANTAGES = [
    { icon: "route", title: "跨境调度", desc: "多区域节点自动择优，平衡延迟、成本与合规要求。" },
    { icon: "shield", title: "合规资质", desc: "ISO / GDPR / PIPL 合规体系与跨境数据传输许可。" },
    { icon: "badge", title: "大厂授权", desc: "主流模型官方 / 授权渠道接入，版本透明可溯。" },
    { icon: "bolt", title: "智能路由", desc: "99.95% SLA 承诺，多渠道自动切换与成本优化。" },
  ];

  // 合规与资质
  const COMPLIANCE = ["ISO 27001", "ISO 9001", "GDPR", "PIPL", "跨境数据传输许可", "等保三级"];

  // 大厂授权书（脱敏版，Readme 3.5）
  const AUTHORIZATION_DOCS = [
    { vendor: "Anthropic", scope: "Claude 系列模型 API 分销授权", status: "有效", note: "授权书编号已脱敏" },
    { vendor: "OpenAI", scope: "GPT 系列模型 API 分销授权", status: "有效", note: "授权书编号已脱敏" },
    { vendor: "Google", scope: "Gemini 系列模型 API 分销授权", status: "有效", note: "授权书编号已脱敏" },
    { vendor: "Alibaba", scope: "Qwen 系列模型 API 分销授权", status: "有效", note: "授权书编号已脱敏" },
  ];

  // 客户 Logo 墙（脱敏占位，Readme 3.5）
  const CLIENT_LOGOS = [
    { name: "某头部券商", tag: "金融" },
    { name: "某省级政务云", tag: "政企" },
    { name: "某 AI 独角兽", tag: "AI 创业" },
    { name: "某出海 SaaS", tag: "出海" },
    { name: "某保险集团", tag: "金融" },
    { name: "某制造龙头", tag: "制造" },
  ];

  // 平台全局配置（工程师 C · 链接/转化常量）
  const PLATFORM = {
    statusPageUrl: "https://status.modelhub.com",
    postmanCollectionUrl: "https://www.postman.com/modelhub/workspace/modelhub-api",
    registerAnchor: "#quickstart",
    supportEmail: "enterprise@modelhub.com",
    salesEmail: "sales@modelhub.com",
  };

  // 客户证言
  const TESTIMONIALS = [
    { name: "某头部券商", role: "AI 平台负责人", quote: "混合部署 + 可追溯审计，满足我们最严苛的合规要求。", tag: "金融" },
    { name: "某 AI 创业公司", role: "技术合伙人", quote: "智能路由把我们的推理成本降低了 38%，稳定性还更好。", tag: "AI 创业" },
    { name: "某政企客户", role: "信息化主管", quote: "私有化部署让数据不出域，对接团队非常专业。", tag: "政企" },
  ];

  window.MockData = {
    PROVIDERS,
    MODELS,
    CHANNELS,
    buildChannels,
    RECOMMENDED_IDS,
    HOT_SCENARIOS,
    PRICING_TIERS,
    API_COMPAT,
    ENTERPRISE_FEATURES,
    BENCHMARKS,
    SOLUTIONS,
    STATS,
    ENTERPRISE_STATS,
    ADVANTAGES,
    COMPLIANCE,
    AUTHORIZATION_DOCS,
    CLIENT_LOGOS,
    TESTIMONIALS,
    PLATFORM,
  };
})();
